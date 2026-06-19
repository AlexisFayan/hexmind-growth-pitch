# Make / n8n Scenario — Live Run

**Trigger:** Make scheduler — every 30 min ("Watch / Run scenario on schedule") + a parallel Riot loss-streak watcher every 5 min. Primary entry is a polling trigger that batches new attention signals from three sources (r/arcane + r/leagueoflegends posts/comments, Discord server messages via bot webhook, Twitch Arcane co-stream chat). The Riot branch is event-driven: it polls Tracker.gg / Riot Match-v5 for summoners we already track and fires only when a loss-streak threshold (>=4 losses in last 24h OR negative KDA trend) is detected, so we don't reach people unsolicited at random — we react to a public signal.

## Modules

| Step | App | Action | Mapping |
|---|---|---|---|
| 1 | Make > Scheduler (Trigger) | Run scenario every 30 min (acquisition branch) / 5 min (retention branch) | no input; emits {run_id, ts} |
| 2a | Apify > Run Actor (acquisition scrape) | Run 'reddit-scraper' actor on r/arcane + r/leagueoflegends, last 30 min, keywords: ['never played','should I try','too hard','quit','uninstall','tilt','0-','lost streak'] | input.subreddits=[arcane,leagueoflegends]; input.maxItems=200; input.proxy=RESIDENTIAL |
| 2b | Discord Bot > Watch Messages (webhook) | Receive flagged messages from HEXMIND community + partner Arcane Discords matching the same keyword regex | webhook payload -> {message_id, user_id, username, content, guild, channel} |
| 2c | Apify > Run Actor (retention scrape) | Run 'riot-tracker' actor: for each tracked summoner pull Match-v5 last 5 games via Riot API + Tracker.gg public profile | input.puuids=[...tracked]; input.region=EUW1/NA1; input.queue=420(ranked solo) |
| 3 | Make > Router | Split flow: ACTIVATION lane (Reddit/Discord newcomer signals) vs RETENTION lane (Riot loss-streak signals) | route on source + intent flag |
| 4 | Make > Iterator + Data Store (dedupe/consent) | Iterate leads; check Data Store for already-contacted author_id (suppression list) + opt-out list; drop duplicates and anyone seen <30 days | key = sha256(source + author_id) |
| 5 | Make > Filter (loss-streak gate) | RETENTION lane only: continue only if losses_last24h >= 4 OR (avg_kda dropping AND lp_delta < -40) | condition on last5 aggregation |
| 6 | Anthropic Claude (Opus) > Create a Completion | Enrich + classify each lead: detect intent (newcomer vs tilting), champion/role, sentiment, and generate ONE hyper-personalized message in brand voice; return strict JSON | system=HEXMIND voice + guardrails; user=raw lead text/stats; response_format=JSON {segment, persona, champion, sentiment, score_0_100, channel, subject, message} |
| 7 | Make > Filter (quality gate) | Forward only lead_score >= 70 and message passes safety/no-spam check (no @everyone, no false claims, respects platform ToS) | filter score + regex safety |
| 8 | Make > Router (channel dispatch) | Route to channel chosen by Claude: Discord DM / Email / Reddit reply | switch on enriched.channel |
| 9a | Discord Bot > Send DM | Send personalized tilt-rescue / welcome DM with referral+mentor CTA link (UTM tagged) | to=user_id; content=enriched.message + tracked_link |
| 9b | Instantly / Lemlist > Add Lead to Campaign | Push email lead into warmed sequence (used when email captured via opt-in form) | email, first_name, custom.message, custom.champion |
| 9c | Reddit > Create Comment/DM | Post a helpful, non-spammy reply or DM offering the free AI tilt-plan (1 per author, value-first) | parent=post_id; body=enriched.message |
| 10 | HubSpot > Create/Update Contact + Deal | Log lead to CRM with segment, score, channel, message sent, source signal for attribution + nurture | props: segment, lead_score, source, champion, first_touch, run_id |
| 11 | Make > Data Store (write-back) | Write author_id to suppression list with timestamp + outcome; increment run metrics | key=sha256(source+author_id); value={contacted_at, channel, score} |
| 12 | Make > HTTP / Webhook (dashboard) | POST run KPIs (scraped, qualified, sent, reply-rate) to live demo dashboard for the pitch 'Run' | body={run_id, scraped, qualified, sent, est_conv} |

## Error handling & guardrails

- Riot/Apify rate limits: respect Riot dev-key limits (20 req/s, 100 req/2min) and Tracker.gg quotas via Make 'Break' error handler with exponential backoff (retry 3x, 2s/8s/30s) + a 'Sleep' module to spread Match-v5 calls; production app-key limits (e.g. 500 req/10s) negotiated with Riot.
- Rotating residential proxies on all Apify actors to avoid IP bans on Reddit/Twitch/Tracker.gg; auto-rotate per request, max 1 req/author/run.
- Idempotency + dedupe via Make Data Store suppression list (sha256 of source+author_id, 30-day cooldown) so nobody is messaged twice — protects sender reputation and is the core anti-spam control.
- Claude enrichment failures: wrap module in error handler -> 'Resume' with a safe templated fallback message (segment-based) so the run never hard-fails; malformed JSON triggers 1 re-prompt then skip.
- Consent & ethics gate: only react to PUBLIC signals, honor opt-out/blocklist Data Store, no @everyone/mass-DM, value-first copy, GDPR — store only minimal lead data + lawful-basis flag, one-click unsubscribe in every email.
- Channel send failures (Discord DM closed, email bounce, Reddit shadowban): catch -> route lead to fallback channel once, else mark 'unreachable' in CRM, never retry-spam.
- Global circuit breaker: if error rate > 20% in a run, scenario pauses and fires a PushNotification/Slack alert to the growth team instead of blasting.

## One record, end to end

**Raw (scraped)**
```json
{ // RETENTION lane, from Apify riot-tracker actor (Riot Match-v5 + Tracker.gg public)
  "source": "riot_tracker",
  "puuid": "x9Kd...redacted",
  "summoner": "JinxMainBtw",
  "region": "EUW1",
  "last5": [
    {"champion": "Jinx", "win": false, "kda": "2/7/3", "ts": "2026-06-19T14:02Z"},
    {"champion": "Jinx", "win": false, "kda": "1/6/4", "ts": "2026-06-19T13:10Z"},
    {"champion": "Jinx", "win": false, "kda": "3/8/2", "ts": "2026-06-19T12:20Z"},
    {"champion": "Jinx", "win": false, "kda": "0/5/1", "ts": "2026-06-19T11:30Z"},
    {"champion": "Caitlyn", "win": false, "kda": "2/4/6", "ts": "2026-06-19T10:40Z"}
  ],
  "lp_delta_24h": -78,
  "discord_link": "user_id:204…(opted-in community member)"
}
```

**Enriched (Claude Opus)**
```json
{ // after Anthropic Claude (Opus) > Create a Completion, strict JSON
  "segment": "RETENTION_tilt",
  "persona": "Arcane-driven Jinx main, hard-stuck loss streak, churn risk HIGH",
  "champion": "Jinx",
  "role": "ADC",
  "sentiment": "frustrated / tilting",
  "lead_score": 88,
  "channel": "discord_dm",
  "subject": null,
  "message": "Hey JinxMainBtw — saw you went 0-5 on Jinx this session (that 0/5/1 game stings, we've all been there). That's not a skill cliff, it's tilt + a positioning pattern. I built you a 3-game Tilt-Rescue plan: 1 reset ritual, 2 Jinx spacing fixes, and a community mentor (Diamond Jinx OTP) who'll vod-review 1 game free. Want me to drop the plan? 🔷",
  "cta_link": "https://hexmind.gg/r/tilt?u=JinxMainBtw&utm_source=discord&utm_campaign=tilt_rescue&run_id=...",
  "referral_hook": "bring a duo, both get a free week of HEXMIND Pro"
}
```

**Sent (routed + logged)**
```json
{ // after Discord Bot > Send DM (step 9a) + HubSpot log (step 10)
  "channel": "discord_dm",
  "to_user_id": "204…",
  "delivered": true,
  "discord_message_id": "118402…",
  "sent_at": "2026-06-19T14:06Z",
  "crm": {"contact_id": "hs_99213", "segment": "RETENTION_tilt", "lead_score": 88, "first_touch": "discord_dm"},
  "suppression_written": true,
  "predicted_outcome": {"reply_prob": 0.31, "activation_prob": 0.18}
}
```


---
*HEXMIND — Growth Engineering Sprint · Generated deliverable. Not affiliated with Riot Games or Netflix.*
