# Technical Architecture — The Growth Machine

## The four layers

### Layer 1 — Sourcing / Scraping

**Purpose:** Detect intent signals where post-Arcane attention and at-risk LoL players actually live: loss-streak players via Riot's public API, Arcane viewers on Reddit/Discord/Twitch. Capture raw leads + behavioral context, ToS-safe.

**Tools:** Riot Games API, Tracker.gg, Reddit API (PRAW), Apify, PhantomBuster, Bright Data residential proxies

Two intent funnels run in parallel. RETENTION funnel: Riot Match-V5 + League-V4 endpoints poll public match histories of opted-in/public summoners to compute loss-streaks (>=3 consecutive losses), KDA collapse and session length spikes = tilt/churn signal. ACTIVATION funnel: Apify/PRAW actors watch r/arcane + r/leagueoflegends for 'how do I start LoL', 'is it too late', 'Jinx main' threads, plus Twitch Arcane co-stream chat and public Discord servers. All scrapers route through rotating residential proxies with per-endpoint token-bucket rate limiting (Riot: ~50 req/s for match endpoints, 300 req/s app cap, region-sharded). Respect robots.txt + platform ToS: public data only, no auth-walled scraping, honor opt-out. Raw JSON lands in a staging store with source + timestamp + a consent flag.

### Layer 2 — AI Enrichment

**Purpose:** Turn raw signals into a ranked, deduped, message-ready lead. The LLM scores risk + affinity and writes the personalized hook so routing is plug-and-play.

**Tools:** Claude (Opus / Haiku tiered), Vector dedupe store, Make/n8n data nodes

Each lead is enriched with 4 scores: (a) Churn-risk 0-100 from match telemetry (loss-streak depth, MMR trajectory, days-since-last-win), (b) Tilt-detection from recency + variance + chat sentiment, (c) Arcane-affinity from content engagement (champion mentions Jinx/Vi/Ekko, co-stream presence, subreddit activity), (d) Persona class (New-from-Arcane / Returning-lapsed / Active-tilting / Hardcore-mentor-candidate). Claude Haiku does cheap bulk scoring + dedupe (entity-resolution across Riot ID / Discord / Reddit handle via embeddings); Claude Opus writes the 1-2 line hyper-personalized hook ('saw you went 0-5 as Jinx this week — here's a 3-game tilt-rescue plan'). Output is a single clean lead object with score, persona, channel preference and ready-to-send copy. Hard guardrails: no PII beyond public handles, no medical/abusive framing, profanity + sensitivity filter on generated copy.

### Layer 3 — Orchestration

**Purpose:** The spine. A single Make/n8n scenario wires sourcing -> enrichment -> routing with webhooks, retries, idempotency and a kill-switch. Keeps the machine lean, observable, and not a gas factory.

**Tools:** Make (primary), n8n (self-hosted fallback), Webhooks, Postgres/Supabase state store

Make is the visual spine for fast iteration; n8n self-hosted is the fallback for high-volume/cost-sensitive runs and proxy-heavy jobs. Event-driven: scrapers fire webhooks on new leads, an enrichment queue (rate-limited to protect LLM + Riot budgets) processes batches, a router module dispatches by persona + channel. Built-in idempotency keys prevent double-DMing, exponential-backoff retries on API/rate-limit errors, a global pause/kill-switch, and a Slack/Discord ops alert on failure or anomaly (e.g. send-rate spike). State (lead status, consent, last-touch) lives in Supabase so the flow is stateless and restartable.

### Layer 4 — Routing & Activation + Viral Loop

**Purpose:** Deliver the hook on the right channel, convert to product activation, then turn each activated user into a referrer/mentor — the compounding growth engine.

**Tools:** Discord bot, Instantly, Lemlist, HubSpot, Reddit (manual-assist)

Channel routing by persona: tilting/active players -> Discord bot DM (warmest, native to gaming, opt-in server members only); lapsed players with email -> Instantly/Lemlist cold sequences with full deliverability hygiene (warmup, SPF/DKIM/DMARC, domain rotation, <50/day/inbox, spintax). New-from-Arcane Reddit users -> human-assisted reply templates (Reddit ToS forbids automated DMs, so AI drafts, human sends). HubSpot is the CRM of record: every touch, score and reply logged; replies + 'show me my plan' clicks become MQLs handed to the activation flow. VIRAL LOOP: each activated player gets a referral code + is matched to a human community mentor; mentors earn Hextech-themed status/rewards per mentee retained, mentees who refer unlock perks — a double-sided loop that recycles activated users back into Layer 4 as new sourcing nodes, driving CAC toward ~0.


## Data flow (nodes & edges)

- `riot` → `actors` — match telemetry
- `tracker` → `actors` — perf stats
- `reddit` → `actors` — intent threads
- `discord_scrape` → `actors` — chat signals
- `twitch` → `actors` — co-stream chat
- `actors` → `staging` — raw JSON via proxies
- `staging` → `spine` — new-lead webhook
- `spine` → `score` — enqueue (rate-limited)
- `score` → `dedupe` — scored lead
- `dedupe` → `hook` — unique lead
- `hook` → `lead_obj` — + personalized copy
- `lead_obj` → `spine` — ready lead
- `spine` → `state` — persist status
- `spine` → `router` — dispatch
- `router` → `discord_bot` — tilting/active
- `router` → `email` — lapsed + email
- `router` → `reddit_out` — Arcane newcomer
- `discord_bot` → `hubspot` — log touch/reply
- `email` → `hubspot` — log touch/reply
- `reddit_out` → `hubspot` — log touch/reply
- `hubspot` → `activation` — MQL -> activate
- `activation` → `loop` — activated user
- `loop` → `staging` — referral = new lead (CAC~0)

## The stack (lean by design)

| Tool | Role | Why | Cost |
|---|---|---|---|
| Riot Games API (Match-V5 / League-V4) | Primary retention signal source — loss-streak / tilt detection | Official, free, public match data. The only legitimate way to detect at-risk players in real time. Region-sharded ~50 req/s match endpoint, 300 req/s app cap — plenty at our scale. | Free (production key, approval required) |
| Tracker.gg | Performance enrichment + win-rate trends | Pre-aggregated stats reduce our own Riot call volume and add trend context for sharper churn scores. | Free tier / ~$0-30/mo API |
| Apify + PhantomBuster | Scraper actors for Reddit / Discord / Twitch / web | Battle-tested, maintained actors = no custom scraper rot. Pay-per-run keeps it lean vs building/maintaining our own fleet. | ~$49-99/mo combined |
| Bright Data residential proxies | Rotating residential IPs + rate-limit/ToS handling | Avoids IP bans, distributes load, ethical public-data-only scraping. Pay-as-you-go bandwidth. | ~$50-150/mo usage-based |
| Claude (Opus + Haiku tiered) | LLM scoring, dedupe, persona classification, hook copywriting | Haiku for cheap bulk scoring/dedupe, Opus only for the high-value personalized hook = best cost/quality split. Strong instruction-following + safety for ethical copy guardrails. | ~$80-250/mo at volume (tiered) |
| Make (primary) + n8n self-hosted (fallback) | Orchestration spine — webhooks, queue, retries, kill-switch | Make = fast visual iteration for the pitch/MVP; n8n self-hosted absorbs high-volume runs at near-zero marginal cost. One spine, no gas factory. | Make ~$10-29/mo; n8n self-host ~$10/mo VPS |
| Supabase (Postgres) | Lead state store + consent/opt-out ledger | Makes the pipeline stateless/restartable and idempotent; consent ledger keeps us ethical + auditable. | Free tier -> ~$25/mo |
| Discord bot | Primary activation channel (DMs to opt-in members) | Native to gamers, highest trust + open rates, free. Where tilting players already are. | Free (hosting ~$0-10/mo) |
| Instantly / Lemlist | Email activation with deliverability | Warmup, domain rotation, SPF/DKIM/DMARC, sending caps = inbox not spam. Critical for the lapsed-player segment. | ~$37-97/mo |
| HubSpot CRM | System of record + MQL routing + attribution | Free tier handles contacts/touches/automation; gives the board clean funnel + conversion reporting. | Free -> scales with seats |

## Scalability & anti-fragility

- Region-sharded Riot polling: run independent token buckets per region (EUW/NA/KR...) so we stay under the ~50 req/s match-endpoint + 300 req/s app caps while scaling linearly with more regions, not more risk.
- Tiered LLM cost control: Haiku does 95% of volume (scoring/dedupe), Opus only writes hooks for leads above a churn/affinity threshold — keeps enrichment cost sub-linear as lead volume grows.
- Make -> n8n migration path: prototype on Make for speed, shift high-volume scenarios to self-hosted n8n when op-counts get expensive. Marginal cost collapses at scale.
- Idempotency + state store: every lead has a dedupe key + status in Supabase, so retries, restarts and partial failures never double-message a user (protects reputation + ToS).
- Anti-fragile deliverability: rotating sending domains, warmup, per-inbox caps and a bounce-rate circuit-breaker that auto-pauses a domain before it gets blacklisted.
- ToS / ethics circuit-breakers: public-data-only, honored opt-out ledger, no auth-walled scraping, human-in-the-loop on Reddit (no automated DMs). Global kill-switch + send-rate anomaly alerts in the orchestrator.
- Proxy + scraper resilience: managed Apify/PhantomBuster actors + rotating residential proxies mean platform DOM/API changes are absorbed upstream, not in our code — less maintenance, fewer outages.
- Viral loop = negative-feedback CAC: as the referral/mentor loop feeds activated users back into sourcing, paid/scraped acquisition share shrinks over time, so unit economics improve as we scale rather than degrade.
- Observability: every layer emits to HubSpot + a Slack/Discord ops channel — funnel conversion, send health, API error rates visible in real time so we tune toward the >15% conversion benchmark.


---
*HEXMIND — Growth Engineering Sprint · Generated deliverable. Not affiliated with Riot Games or Netflix.*
