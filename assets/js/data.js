/* ============================================================
   HEXMIND — content data (from 15-agent research workflow)
   ============================================================ */

const PERSONAS = [
  { emoji: "🎮", name: "Camille « Cam » Moreau", archetype: "The Arcane Convert", age: "22",
    bio: "Binged Arcane twice, can name every Zaun chem-baron — but rage-quit the LoL tutorial in 40 minutes.",
    quote: "I cried watching Jinx. Then I got destroyed in 10 minutes and uninstalled. I WANT to love it — I just have no idea where to start.",
    pain: "Onboarding is brutal: 160+ champions, no real tutorial, instant matchmaking vs smurfs.",
    channels: ["r/arcane", "TikTok #arcane", "Twitch co-streams", "Fan Discords"],
    hook: "AI 'First Blood' onboarding mapped to Arcane lore + a human mentor in her first match. Netflix viewer → played-3-games in <48h." },
  { emoji: "🔥", name: "Lucas « Lethal » Bernard", archetype: "The Tilted Veteran", age: "26",
    bio: "Gold II grinder, 1,400 ranked games, currently 0-6 — one bad teammate from uninstalling for the third time this year.",
    quote: "I went 0-5 as Jinx this week and almost smashed my keyboard. I don't need another 'just play better' video — I need someone to tell me what *I* did wrong.",
    pain: "Loss streaks tank his MMR and his mood — he plays angry and loses more (the tilt death-spiral).",
    channels: ["r/leagueoflegends", "Tracker.gg / op.gg", "Climbing Discords", "Riot match API"],
    hook: "Loss-streak interception: detect the 0-6, DM a hyper-personalized 'Tilt-Rescue Plan' + a mentor match within minutes. Churn moment → retention + referral." },
  { emoji: "⏳", name: "Sophie « Soraka_Main » Lambert", archetype: "The Returning Lapsed Player", age: "31",
    bio: "Played religiously in Season 3 (2013), quit when adult life took over — Arcane just yanked her back into a game she no longer recognizes.",
    quote: "I haven't touched League since 2013. Arcane made me reinstall it last night — and I genuinely don't recognize anything.",
    pain: "Everything changed: items renamed, runes reworked, 50+ new champions, new map. She'd be playing solo.",
    channels: ["r/leagueoflegends", "Nostalgia FB groups", "YouTube recaps", "Email (dormant accounts)"],
    hook: "AI 'Welcome Back, Summoner' catch-up brief personalized to her last patch + champion pool, plus a returning-players mentor squad. Dormant → active." },
  { emoji: "🛡️", name: "Mehdi « Khazix » Haddad", archetype: "The Aspiring Mentor", age: "24",
    bio: "Diamond I jungle main + CS student who already answers newbie questions in Discord for free — and would do it for status & rewards.",
    quote: "I already coach randoms in Discord for free every week. If something matched me with players who need me AND rewarded me? I'd be the top mentor in a month.",
    pain: "His expertise is invisible — he helps for free with zero recognition, reward, or structure.",
    channels: ["High-elo Discords", "r/summonerschool", "Twitch", "Riot API (rank verify)"],
    hook: "The supply-side loop: verify his rank, auto-match him to tilting players, reward him with status + RP + referral payouts per retained mentee. He's the human layer that makes AI stick — and a viral channel." },
];

const BENCHMARK_MATRIX = {
  columns: ["Player","Core Positioning","Pricing","AI Depth","Growth Model","Arcane Activation","Loss-Streak Rescue","Human Mentor","Viral Loop","GEO / AI-Search"],
  rows: [
    ["Mobalytics","Analytics cockpit (GPI)","Free + ~$5-9/mo","Medium (ML stats)","SEO + Overwolf + esports orgs","No","No","No","No","No"],
    ["Blitz.gg","In-game overlay/auto-pilot","Free + ~$4-8/mo","Low (heuristics)","Overlay virality + Overwolf","No","No","No","No","No"],
    ["ProGuides","Human coach + courses (defunct)","Was ~$10-13/mo","None","Content + marketplace (failed)","No","No","Yes (unscaled)","No","No"],
    ["Senpai","Early AI assistant (stalled)","Free / low","Medium (pre-LLM)","PH/YC launch (no engine)","No","No","No","No","No"],
    ["Gamer Sensei","Human coach marketplace (defunct)","~$15-40/hr","None","Marketplace SEO (failed)","No","No","Yes (unscaled)","No","No"],
    ["Tracker.gg","Cross-game stats + API","Free + ~$3-5/mo","None","SEO + public API","No","No","No","No","No"],
    ["op.gg","Default stats/meta giant","Free + Pro","Low-Med (bolt-on)","Dominant legacy SEO + app","No","No","No","No","Weak"],
    ["u.gg","Stats/tier-list rival","Free + ~$2-4/mo","Low (stat models)","SEO + media network","No","No","No","No","No"],
    ["Porofessor","Live-game scouting overlay","Free + Premium","Low (heuristics)","Overwolf + ranked WOM","No","No","No","No","No"],
    ["Discord servers","Grassroots coaching/community","Free / tips","None","Community WOM (unstructured)","No","No","Yes (chaotic)","Partial","No"],
    ["Riot in-client","First-party default surface","Free (game)","Minimal","Owns base, ignores activation/tilt","No","No","No","No","No"],
    ["HEXMIND","Activation + churn-rescue layer","Freemium + premium","High (LLM mentor)","Outbound interception + viral loop","Yes","Yes","Yes","Yes","Yes"],
  ],
};

const BENCHMARK_PLAYERS = [
  { name:"Mobalytics", positioning:"The data-science darling — GPI dashboards, pre/post-game analytics, multi-game.", pricing:"Free + ~$5-9/mo · raised $11.25M Series A", ai:"ML stat aggregation; analytical, not conversational. No outreach.", growth:"SEO + Overwolf + esports org partnerships.", blind:"Passive — waits for you to open the app. Zero acquisition of lapsed/never-players. Ignores the 100M+ Arcane funnel." },
  { name:"Blitz.gg", positioning:"Real-time in-game overlay: builds, runes, timers, the 'auto-pilot' companion.", pricing:"Free + ~$4-8/mo", ai:"Rule-based meta importing. No generative mentor.", growth:"Overlay virality + Overwolf + multi-game cross-sell.", blind:"Solves execution, not motivation or retention. No emotional/tilt layer, no re-engagement." },
  { name:"ProGuides", positioning:"(Defunct ~May 2024) Human-coaching + video-course marketplace.", pricing:"Was ~$12.99/mo Pro", ai:"Minimal — human-coach marketplace.", growth:"Content funnels + coach marketplace take-rate (high CAC).", blind:"Proof that pure-human coaching fails at scale. No automation, no AI leverage, no viral loop." },
  { name:"Senpai (SenpAI.GG)", positioning:"Early 'AI personal gaming assistant', YC-backed pioneer.", pricing:"Freemium / low", ai:"Pre-LLM recommendations + feedback.", growth:"PH/YC launch — no real acquisition engine.", blind:"Good product, no growth engine. Waited for users instead of intercepting them." },
  { name:"Gamer Sensei", positioning:"(Defunct) Premium 1:1 esports coaching marketplace.", pricing:"~$15-40+/hr", ai:"None — pure human marketplace.", growth:"Marketplace SEO + partnerships.", blind:"Second proof the marketplace-only model is dead. Leaves the scalable AI+community lane wide open." },
  { name:"Tracker.gg", positioning:"Cross-game stats tracker with a public API.", pricing:"Free + ~$3-5/mo", ai:"None — pure data surfacing.", growth:"Massive SEO + a public API that powers other tools.", blind:"Read-only data, zero coaching. BUT its API is a goldmine we weaponize for loss-streak detection." },
  { name:"op.gg", positioning:"The category-default stats/meta giant — the reflex Google destination.", pricing:"Free + Pro", ai:"Low-Med, AI bolted onto a stats utility.", growth:"Dominant legacy-SEO moat + desktop app.", blind:"Owns search-intent, not the player relationship. No DMs, no churn-rescue, weak on GEO." },
  { name:"u.gg", positioning:"Clean, fast stats + tier-list, op.gg's main rival.", pricing:"Free + ~$2-4/mo", ai:"Statistical build/tier models.", growth:"SEO + Enthusiast Gaming media network.", blind:"Interchangeable commodity data. No activation, retention, emotional layer, or viral loop." },
  { name:"Porofessor.gg", positioning:"Live-game intelligence overlay — pre-game lobby scouting.", pricing:"Free + Premium", ai:"Heuristic live insights.", growth:"Overwolf + ranked word-of-mouth.", blind:"Tryhard-only; nothing for beginners. Invisible to the post-Arcane casual wave." },
  { name:"Discord coaching servers", positioning:"Fragmented grassroots coaching communities.", pricing:"Free / tips / Patreon", ai:"Essentially none.", growth:"Pure community word-of-mouth — the one place mentorship + virality coexist, but unstructured.", blind:"Massive untapped mentor supply with zero structure, matching, or retention tooling. Our wedge." },
  { name:"Riot in-client (official)", positioning:"Riot's native onboarding/honor/progression surface.", pricing:"Free (the game)", ai:"Minimal in-client coaching.", growth:"Owns the whole base by default.", blind:"Leaves activation & tilt-retention unsolved AND exposes the public API that lets us solve it." },
];

const BENCHMARK_WHITE = [
  { t:"Post-Arcane activation interception", d:"Every competitor is install-and-wait. None capture the 100M+ Arcane audience where attention hides. HEXMIND is the only one going OUT to the newcomer." },
  { t:"Loss-streak churn-rescue", d:"No tool intercepts the tilting player at the moment of pain. Stats tools SHOW the loss; HEXMIND ACTS on it with a personalized rescue." },
  { t:"AI-first + human-mentor hybrid", d:"LLM handles scalable triage at ~0 marginal cost; community mentors handle the emotional 1:1. The two dead marketplaces validate the gap." },
  { t:"Viral referral / mentor loop", d:"Stats utilities have SEO but no K-factor; Discord has virality but no structure. HEXMIND fuses both into a community-powered loop." },
  { t:"GEO / AI-search optimization", d:"The incumbent moat is legacy Google SEO. None are optimized for ChatGPT/Perplexity/AI-Overviews — where newcomers now ask 'how do I start LoL after Arcane?'" },
  { t:"Emotion & identity layer", d:"Competitors are clinical dashboards. HEXMIND wraps coaching in Hextech/Arcane narrative — emotional retention, not stat charts." },
];

const BENCHMARK_POSITIONING = "For the 100M+ Arcane viewers who never played League and the tilting players one loss-streak from quitting, HEXMIND is the only growth layer that goes OUT to find them — intercepting post-Arcane attention and loss-streak churn-risk in real time (Riot API + Tracker.gg) and answering with a hyper-personalized AI mentor backed by a human community-mentor network and a viral referral loop. While incumbents wait passively and two pure-human marketplaces already died, HEXMIND is the activation-and-retention machine Riot itself leaves unbuilt — AI-first, community-powered, Arcane-native, GEO-optimized, at 0€ media.";

const HACK = [
  { t:"Loop 1 — Arcane-Release Attention Arbitrage", d:"Arcane drops create a predictable, time-boxed spike of high-intent-but-unconverted attention. An Apify watcher tracks velocity spikes on r/arcane and Twitch co-stream chats (S2 = 576K concurrent / 1.49M hours in a single day). Claude classifies intent + which Arcane character they fixate on, and routes the warmest to a value-first reply or opt-in funnel. 100% public data, value-first, never cold-DM. The window does the targeting for us — CPA = 0€." },
  { t:"Loop 2 — Loss-Streak Churn-Rescue (the tilt firewall)", d:"Churn is emotional: probability climbs ~20% by day 90, driven by tilt. We use the official Riot API (read-only) + Tracker.gg on OPTED-IN accounts to detect the danger pattern — 0-5 over 48h, rising deaths. That fires a webhook → Claude generates a 'tilt-rescue plan' delivered via Discord bot, auto-matched to a human mentor if critical. Zero gameplay automation — full ToS compliance is the line scrapers cross and we don't." },
  { t:"Loop 3 — The 'Arcane Champion Match' Share-Engine", d:"A 60-second AI quiz maps a user to an Arcane character + matching LoL champion + starter path, output as a beautiful Hextech-styled shareable card pre-formatted for Reddit/Discord/X/TikTok with a referral code baked in. Every share is a branded billboard dropping new users into Loop 1. Pure opt-in, identity-driven — it rides fandom's existing 'am I a Jinx or a Caitlyn' behavior." },
  { t:"Loop 4 — Mentor↔Mentee Referral Loop (K-factor)", d:"Rescued players graduate into mentors. K = i × c (invites × conversion). Mentors earn status/cosmetics + queue priority per retained mentee; mentees get a free premium week per friend. We push K>1 by raising c with the Loop-3 warm share card and raising i with mentor-tier unlocks. Payout gates on day-30 activity — rewards genuine help, not signup farming." },
  { t:"Loop 5 — GEO Content Flywheel", d:"When 100M+ viewers ask ChatGPT/Perplexity 'how do I start League after Arcane', competitors optimize for dying SEO — almost nobody optimizes for Generative Engine Optimization. We mass-produce structured, citable, entity-rich content so HEXMIND becomes the named answer. AI cites us → users arrive pre-sold → they make share cards → fresh content re-feeds the engines. A compounding first-mover moat." },
];

const HACK_EXTRAS = [
  "Timing moat — Arcane release windows are the only 72h when 100M+ people have peak LoL intent and zero on-ramp. We're built to harvest exactly that spike at 0€.",
  "Compliance moat — read-only public Riot API + opt-in only = we operate where ToS-violating scrapers can't. Riot can't shut our channel down.",
  "GEO first-mover moat — incumbents fight for dying SEO; we own AI-answer recommendations, the channel newcomers actually use.",
  "Loop-stacking moat — each save feeds a share feeds a referral feeds GEO content. Four loops compound into one flywheel.",
];

const ARCH_LAYERS = [
  { n:1, name:"Sourcing / Scraping", purpose:"Detect intent where post-Arcane attention and at-risk players live — ToS-safe.",
    tools:["Riot Games API","Tracker.gg","Reddit API (PRAW)","Apify","PhantomBuster","Bright Data proxies"],
    detail:"Two intent funnels run in parallel. RETENTION: Riot Match-V5 + League-V4 poll public match histories to compute loss-streaks (≥3 losses), KDA collapse = tilt signal. ACTIVATION: Apify/PRAW actors watch r/arcane + r/leagueoflegends for 'how do I start LoL' threads, Twitch co-stream chat, public Discords. All routed through rotating residential proxies with per-endpoint token-bucket rate limiting. Public data only, honor opt-out." },
  { n:2, name:"AI Enrichment", purpose:"Turn raw signals into a ranked, deduped, message-ready lead.",
    tools:["Claude Opus + Haiku","Vector dedupe","Make/n8n data nodes"],
    detail:"Each lead gets 4 scores: churn-risk (0-100), tilt-detection, Arcane-affinity, persona class. Claude Haiku does cheap bulk scoring + entity-resolution dedupe across Riot ID / Discord / Reddit handles; Claude Opus writes the 1-2 line hyper-personalized hook. Output: one clean lead object with score, persona, channel preference + ready-to-send copy. Hard guardrails — no PII beyond public handles, profanity + sensitivity filter on generated copy." },
  { n:3, name:"Orchestration", purpose:"The spine — wires sourcing → enrichment → routing with retries, idempotency and a kill-switch.",
    tools:["Make (primary)","n8n (self-hosted fallback)","Webhooks","Supabase state store"],
    detail:"Make is the visual spine for fast iteration; n8n self-hosted is the high-volume fallback. Event-driven: scrapers fire webhooks, a rate-limited enrichment queue processes batches, a router dispatches by persona + channel. Idempotency keys prevent double-DMing, exponential-backoff retries, a global kill-switch, and ops alerts on anomalies. State lives in Supabase so the flow is stateless and restartable." },
  { n:4, name:"Routing & Activation + Viral Loop", purpose:"Deliver the hook, convert to activation, then turn each user into a referrer/mentor.",
    tools:["Discord bot","Instantly","Lemlist","HubSpot","Reddit (human-assist)"],
    detail:"Channel routing by persona: tilting players → Discord bot DM (opt-in members only); lapsed players → Instantly/Lemlist with full deliverability hygiene; Arcane newcomers → human-assisted Reddit replies (ToS-safe). HubSpot is the CRM of record. VIRAL LOOP: each activated player gets a referral code + mentor match; mentors earn rewards per retained mentee — recycling activated users back into sourcing, driving CAC toward ~0." },
];

const ARCH_NODES = [
  { id:"riot", label:"Riot Games API", layer:1, desc:"Polls public match histories for loss-streaks, MMR drops, KDA collapse." },
  { id:"tracker", label:"Tracker.gg", layer:1, desc:"Supplements with aggregated perf stats + win-rate trends." },
  { id:"reddit", label:"Reddit / PRAW", layer:1, desc:"Surfaces Arcane-driven intent + returning-player threads." },
  { id:"discord_s", label:"Discord scraper", layer:1, desc:"Listens to public LoL/Arcane channels for tilt + newbie questions." },
  { id:"twitch", label:"Twitch co-stream watcher", layer:1, desc:"Flags high Arcane-affinity, ripe-to-convert viewers." },
  { id:"actors", label:"Apify / PhantomBuster + proxies", layer:1, desc:"Runs scrapers at scale through rotating residential proxies." },
  { id:"score", label:"LLM scoring (Haiku)", layer:2, desc:"Bulk-scores churn-risk, tilt, affinity, persona — cheap tier." },
  { id:"dedupe", label:"Dedupe / entity resolution", layer:2, desc:"Collapses one person across Riot / Discord / Reddit handles." },
  { id:"hook", label:"Hook copywriter (Opus)", layer:2, desc:"Generates the 1-2 line hyper-personalized message." },
  { id:"spine", label:"Make / n8n spine", layer:3, desc:"Webhook intake, rate-limited queue, retries, kill-switch." },
  { id:"state", label:"Supabase state store", layer:3, desc:"Persists status + consent so the flow is restartable." },
  { id:"router", label:"Persona/channel router", layer:3, desc:"Dispatches each lead to the right activation channel." },
  { id:"discord_b", label:"Discord bot DM", layer:4, desc:"Warmest channel: opt-in DMs with the tilt-rescue hook." },
  { id:"email", label:"Instantly / Lemlist", layer:4, desc:"Sequences to lapsed players with full deliverability." },
  { id:"reddit_o", label:"Reddit (human-assist)", layer:4, desc:"AI-drafted, human-sent replies — ToS-safe." },
  { id:"hubspot", label:"HubSpot CRM", layer:4, desc:"System of record; promotes engaged leads to MQL." },
  { id:"loop", label:"Referral + mentor loop", layer:4, desc:"Recycles activated users back into sourcing — CAC → 0." },
];

const ARCH_STACK = [
  { tool:"Riot Games API", role:"Primary retention signal", why:"Official, free, public match data — the only legit way to detect at-risk players in real time.", cost:"Free (prod key)" },
  { tool:"Tracker.gg", role:"Performance enrichment", why:"Pre-aggregated stats cut our Riot call volume + add trend context.", cost:"$0-30/mo" },
  { tool:"Apify + PhantomBuster", role:"Scraper actors", why:"Battle-tested maintained actors = no scraper rot. Pay-per-run keeps it lean.", cost:"$49-99/mo" },
  { tool:"Bright Data proxies", role:"Rotating residential IPs", why:"Avoids bans, distributes load, ethical public-data-only scraping.", cost:"$50-150/mo" },
  { tool:"Claude (Opus + Haiku)", role:"Scoring, dedupe, copywriting", why:"Haiku for cheap bulk, Opus only for the high-value hook = best cost/quality split.", cost:"$80-250/mo" },
  { tool:"Make + n8n", role:"Orchestration spine", why:"Make for fast iteration; n8n self-hosted absorbs volume at ~0 marginal cost.", cost:"$20-39/mo" },
  { tool:"Supabase", role:"State + consent ledger", why:"Stateless/restartable pipeline; consent ledger keeps us auditable.", cost:"Free → $25/mo" },
  { tool:"Discord bot", role:"Primary activation channel", why:"Native to gamers, highest trust + open rates, free.", cost:"~$0-10/mo" },
  { tool:"Instantly / Lemlist", role:"Email + deliverability", why:"Warmup, domain rotation, SPF/DKIM/DMARC = inbox, not spam.", cost:"$37-97/mo" },
  { tool:"HubSpot CRM", role:"System of record", why:"Free tier handles contacts/automation; clean funnel reporting for the board.", cost:"Free → seats" },
];

const ARCH_SCALING = [
  "Region-sharded Riot polling — independent token buckets per region stay under rate caps while scaling linearly.",
  "Tiered LLM cost — Haiku does 95% of volume, Opus only writes hooks above a threshold. Cost stays sub-linear.",
  "Make → n8n migration path — prototype on Make, shift high-volume scenarios to self-hosted n8n. Marginal cost collapses.",
  "Idempotency + state store — every lead has a dedupe key, so retries never double-message a user.",
  "Anti-fragile deliverability — rotating domains, warmup, per-inbox caps, bounce-rate circuit-breaker.",
  "ToS / ethics circuit-breakers — public-data-only, opt-out ledger, human-in-the-loop on Reddit, global kill-switch.",
  "Proxy + scraper resilience — managed actors absorb platform changes upstream, not in our code.",
  "Viral loop = negative-feedback CAC — referrals feed sourcing, so unit economics improve as we scale.",
];

const COPY_RENDERED = [
  { kind:"rendered", channel:"Discord Tilt-Rescue DM", framework:"PAS · RENDERED", context:"Fired by Riot API loss-streak on a HEXMIND-server member · Jinx · 5 losses · Gold IV · EUW",
    msg:`hey ZaunRunner — quick one, no spam, promise.

[Problem] Pulled your last games on Jinx: 5 losses in a row, 2.1 KDA. We both know that feeling — the queue dodge, the "one more game," the tilt spiral that buries your Gold IV climb.

[Agitate] The more you force games on tilt, the faster your MMR bleeds. Most Gold IV ADC players quit right here. Not because they're bad — because nobody intercepts the spiral.

[Solution] HEXMIND just built you a free Tilt-Rescue plan for Jinx — your 3 highest-leverage fixes from those exact games, plus a real EUW ADC mentor to VOD-review one game. 0€, no Riot login.

Claim it → hexmind.gg/r/zaunrunner-tilt
Reply "stop" and you'll never hear from me again. gl on the rift.` },
  { kind:"rendered", channel:"Email — Arcane-Convert Onboarding", framework:"AIDA · RENDERED", context:"Opt-in Twitch Arcane co-stream signup who never played · Vi · EUW · mentor Marko",
    msg:`Subject: Léa, you watched Vi — now you can play her.

Hi Léa, you loved Vi in Arcane (the bridge fight still lives rent-free, right?). Here's what nobody tells the 100M+ people who finished the show: League is gatekept behind one of the most brutal first hours in gaming.

That's exactly where most Arcane fans bounce — not because LoL is too hard, but because nobody hands you the version made for you. HEXMIND does:
• An AI mentor that teaches you Vi from zero — no jargon, no flame.
• A 7-day "Arcane-to-Rift" path: 15 min/day, real games by day 3.
• A human EUW mentor, Marko, who answers your dumb questions.

Imagine your first win as Vi this weekend — coached the whole way. That's the difference between "watched Arcane once" and "this is my game now."

Your free path → hexmind.gg/arcane/lea` },
  { kind:"template", channel:"Discord DM — template", framework:"PAS · TEMPLATE", context:"Variables filled from public scraped data",
    msg:`hey {{summoner_name}} — quick one, no spam.
[Problem] Pulled your games on {{champion}}: {{loss_streak}} losses, {{kda_recent}} KDA.
[Agitate] The more you force on tilt, the faster your {{rank}} MMR bleeds. Most {{rank}} {{role}} players quit right here.
[Solution] Free Tilt-Rescue plan for {{champion}} + a {{server_region}} mentor. → {{hexmind_invite_link}}
Reply "stop" to opt out.` },
  { kind:"template", channel:"Reddit — value-first", framework:"PAS soft · TEMPLATE", context:"Human-in-the-loop, value-first, ToS-safe — never automated DMs",
    msg:`[Problem, gently] Climbing on {{champion}} as {{rank_or_newbie}} feels impossible when {{post_topic}} keeps happening.
[Solution = value first] One thing that helps: {{specific_tip}}. If you want more, I help run a free thing called HEXMIND — AI breakdown + a human mentor, no login. Totally fine to ignore the plug — the tip stands on its own.` },
];

const FUNNEL = [
  { stage:"Leads scraped (5 sources)", volume:"50,000", rate:"100% top of funnel" },
  { stage:"Reached (channel-matched)", volume:"40,000", rate:"80% of scraped" },
  { stage:"Opened message", volume:"22,000", rate:"55% of reached" },
  { stage:"Clicked to demo / landing", volume:"7,200", rate:"18% of reached" },
  { stage:"Signups", volume:"6,400", rate:"16% — beats >15% target" },
  { stage:"Activated", volume:"4,160", rate:"65% of signups" },
  { stage:"Retained D30", volume:"1,664", rate:"25% D30 of signups" },
];

const ASSUMPTIONS = [
  "0€ media budget (brief constraint) — all CAC = tooling + infra + operator time.",
  "Tooling/infra ~12,500€/mo (scrapers, proxies, Make/n8n, email, HubSpot, Claude ~2¢/lead).",
  "Operator ~7,500€/mo (0.75 FTE Growth Engineer) → total ~20,000€/mo.",
  "Blended CAC = 20,000€ / 6,400 signups = 3.13€; K=0.4 referrals → ~1.88€ effective.",
  "ARPU 3.90€/mo (≈12% free-to-paid at the Hextech tier) — conservative vs gaming SaaS.",
  "Avg paying lifetime ~7.3 months (D30 25% + mentor-bond) → LTV ~28.60€.",
  "~82% gross margin; COGS dominated by AI inference + proxy + scraper costs.",
  "All figures estimates calibrated to public benchmarks — validated in the first 30-day cohort.",
];

const HYPOTHESES = [
  ["Scraping volume (5 sources)","Qualified leads / mo","0 (cold start)","50,000","Post-Arcane pool is huge; ~2,500 leads/day across 5 surfaces is conservative within rate limits."],
  ["Deliverability (warmup)","Reach rate","~55%","≥80%","Warmed domains + per-channel caps keep bounce/spam <5%."],
  ["LLM personalization","Open rate","35%","≥55%","Loss-streak-triggered, lore-aware hooks feel 1:1."],
  ["Message relevance + CTA","Reply / engagement","4%","≥12%","Intercepting at a real pain moment with a free fix beats generic outbound."],
  ["Landing CTR","Click → signup page","6%","≥18%","Cinematic landing + instant value; intent already high."],
  ["Signup conversion","Signups / reached","8%","&gt;15% (16%)","Trigger-based + one-click Discord/Riot OAuth removes friction."],
  ["Activation","Activated / signups","40%","≥65%","AI mentor delivers value in <2 min + auto-matches a human mentor."],
  ["Retention engine","D1 / D7 / D30","45 / 22 / 12%","55 / 35 / 25%","Mentor bond + AI re-engagement on new streaks."],
  ["Referral loop","K-factor","0.1","≥0.4","Dual-sided Hextech rewards cut effective CAC ~40%."],
];

const EXPERIMENTS = [
  ["Loss-streak interception (0-5 → DM <1h)","Real-time tilt detection lifts reply 4%→12%+",9,8,7,8.0],
  ["One-click Discord/Riot OAuth vs form","Removing friction lifts signup 12%→16%+",8,8,8,8.0],
  ["Arcane-character hook A/B","Lore framing beats stat-only opener +10pts open",7,7,9,7.7],
  ["Instant AI tilt-rescue as activation hook","Value in <2 min raises activation 40%→65%",9,7,7,7.7],
  ["Dual-sided Hextech referral reward","Two-sided rewards push K 0.1→0.4",9,6,6,7.0],
  ["Daily AI re-engagement on new streaks","Re-trigger lifts D7 22%→35%",8,6,7,7.0],
  ["Domain/Discord warmup automation","Staged warmup keeps reach ≥80% at scale",7,8,6,7.0],
  ["Human mentor auto-match <24h","Fast pairing lifts D30 12%→25%",9,6,5,6.7],
  ["Twitch co-stream chat as 6th source","Adds ~8k warm leads/mo at higher signup rate",6,6,7,6.3],
];

const QA = [
  { q:"\"Your DMs and cold emails will land in spam — how do you guarantee deliverability?\"",
    a:"We treat deliverability as infrastructure, not luck. EMAIL: dedicated sending domains, full SPF + DKIM + DMARC, RFC 8058 one-click unsubscribe (all mandatory under Google/Yahoo/Microsoft 2025 rules). We warm every mailbox 4-6 weeks (5-10 sends/day → ~30-40 cap), hold spam complaints <0.1-0.3% and bounces <2%. DISCORD: we do NOT mass-cold-DM (ToS violation). HEXMIND is an opt-in bot inside servers users add it to, respecting the 50 req/s limit. The real answer: our primary channel is OWNED + OPT-IN, so deliverability is a reputation game we control." },
  { q:"\"Scraping breaks the moment they detect you — proxies, headless, robots.txt. Defend it.\"",
    a:"Hierarchy, official-first. TIER 1: the official Riot API with production keys + token-bucket limiter, backing off cleanly on 429s. TIER 2: public Reddit/Discord via official APIs, never auth-walled. TIER 3 (last resort): rotating residential proxies for purely public pages where robots.txt + ToS permit, cached aggressively. We are NOT dependent on scraping — if a scraper breaks, the Riot API and opt-in inbound keep the machine running. We optimize for resilience, not for beating someone's bot-detection." },
  { q:"\"This is RGPD/GDPR suicide — you process data without consent.\"",
    a:"Defensible by architecture. (a) LEGAL BASIS: legitimate interest (Art. 6.1.f) with a documented LIA for first contact, converting to explicit opt-in for ongoing marketing. (b) DATA MINIMIZATION: only in-game handle, public stats, a churn score — never sensitive data. (c) TRANSPARENCY: every first message identifies us, states the data source, gives one-click opt-out + Art. 17 erasure within 30 days. For EU residents we default to the stricter consent standard — which is why the model survives a CNIL-style audit. Public data is not free data; that conservatism is our moat." },
  { q:"\"How do you get cited by ChatGPT, Perplexity, Google AI Overviews (GEO)?\"",
    a:"GEO is the new SEO and we engineer for it. (1) Answer-shaped pages with clean H-structure + FAQ schema + quotable stat blocks LLMs lift verbatim. (2) Entity + citation footprint on sources LLMs trust (Reddit, community wikis, earned mentions). (3) Fresh, specific, dated content (post-Arcane activation playbooks) that answers long-tail prompts generic sites can't. (4) llms.txt + clean crawlability. We measure share-of-voice in AI answers — targeting top-3 LLM citation for 20+ seed prompts within 90 days." },
  { q:"\"Be honest — isn't this just spam with extra steps?\"",
    a:"No, and the distinction is structural. Spam is high-volume, untargeted, irrelevant, inescapable. HEXMIND is the inverse: (a) HYPER-RELEVANT — we only reach a player when a real public signal says they need help; the message IS the value. (b) LOW-VOLUME — owned-channel + opt-in, capped sends. (c) PERMISSIONED — clear identity, source, one-click opt-out from message one. (d) USEFUL — a coaching plan + a human mentor, not junk. The proof is the metric: spam converts <1%; our target is >15% because we only talk to people the data says we can help. If a channel's complaint rate ticks up, we kill it. Spammers don't." },
  { q:"\"Riot will sue you — what's your legal and partnership play?\"",
    a:"We're built to be Riot's ally. We use Riot's OWN official API under its developer policy (no reselling raw data), don't decompile the client, don't enable cheating/botting/boosting — the things Riot actually litigates. Third-party tools on the Riot API (Mobalytics, Blitz, op.gg, Tracker) operate openly; we sit in that accepted category. PARTNERSHIP PATH: HEXMIND solves Riot's exact post-Arcane problem — aligned incentive, not theft. Launch compliant on the public API, prove activation/retention lift, then pursue an official Riot partnership. We don't get sued — we get partnered." },
];

const RISKS = [
  { q:"RISK — Platform ToS / account death (Riot + Discord)",
    a:"The existential risk: Riot's terms forbid using Game Info to message other players; Discord bans self-bots + bulk DMs. MITIGATION: invert the trigger. Public-attention scraping (Reddit/Twitch) is used only for TIMING; loss-streak detection fires ONLY after the user OAuth-links their account (explicit consent = compliant + higher intent). On Discord, an official verified bot messages only opted-in members. The 'illegal' version becomes a consent funnel." },
  { q:"RISK — Deliverability collapse",
    a:"Volume at scale tanks reputation. MITIGATION: warm dedicated domains over 3-4 weeks, cap ~30-50/inbox/day, rotate a pool; LLM-personalized first lines so messages read 1:1; monitor bounce <2% / spam <0.1% with an auto-pause guardrail; lead with value so replies are positive; diversify channels so none is a single point of failure." },
  { q:"RISK — Scraping blocks",
    a:"MITIGATION: prefer official APIs (more stable AND more defensible); rotating residential proxies + human-like pacing only for public pages; cache + dedupe to stay under rate limits; apply for a Riot production key early; build channel redundancy so losing one scraper degrades gracefully." },
  { q:"RISK — Churn of the rescue itself",
    a:"If our users bounce, the thesis collapses. MITIGATION: time-to-value <60s (free plan before any ask); human mentor matching creates a social commitment loop (relationship > app); behavioral re-triggers at the NEXT loss-streak; referral loop turns retained users into acquisition. Promise tilt control + a teammate, not guaranteed rank gains." },
  { q:"RISK — Brand / Riot relationship",
    a:"MITIGATION: position as ecosystem-aligned (we reduce churn — Riot's goal); stay within the third-party policy (no pay-to-win, no data resale, clear non-affiliation); open a dev-relations dialogue early; GDPR-compliant storage; end-state is a partnership, so build the relationship from day one." },
];

const ROADMAP = [
  { phase:"Phase 0 → 1", title:"Manual-ish MVP (concierge)", time:"0-8 weeks",
    d:"Validate that an Arcane-timed personalized tilt-rescue converts >15% and mentor matching retains. Hand-pick ~5-10 sources, semi-manual Apify scrape, LLM-enrich in a sheet, founder sends value-first replies into one Discord with a /rescue bot + 5-15 volunteer mentors. Riot data only via opt-in. ~500-1,000 leads, ~75-150 activations." },
  { phase:"Phase 1 → 10", title:"Automation (orchestrate the machine)", time:"2-6 months",
    d:"n8n/Make connects scrapers → Claude enrichment → HubSpot → multi-channel outreach → opt-in Riot OAuth triggers. Add deliverability guardrails, referral automation, mentor-matching. Apply for the Riot production key. ~10-30k leads/mo, ~1.5-4.5k activations, 100-300 mentors." },
  { phase:"Phase 10 → 100", title:"Platform & partnership", time:"6-18 months",
    d:"Ship a real HEXMIND app with the AI mentor as core product, formalize the mentor marketplace + referral economy, pursue Riot third-party status + creator co-marketing. Outreach shifts to inbound/viral (K>1). 100k+ reached/mo, 6-figure user base. Moat = community + consented data + Riot relationship." },
];

const GUARDRAILS = [
  "Consent-first data — aggressive on PUBLIC attention signals, conservative on PRIVATE data. Any Riot loss-streak trigger fires only after the user OAuth-links their own account.",
  "Value before ask + easy exit — every first touch delivers something useful with no signup wall, honest non-affiliation disclaimer, and one-click opt-out on every channel.",
  "Ecosystem-positive — strictly within Riot/Discord/Reddit ToS (official APIs, verified bots, no self-bots), GDPR storage, framed as reducing churn FOR the ecosystem.",
];

/* ---------- Quiz (lead magnet) ---------- */
window.QUIZ_DATA = {
  questions: [
    { q:"Which Arcane moment hit you hardest?", options:[
      {label:"Jinx lighting the fuse — chaos is the only honest language", tag:"jinx"},
      {label:"Vi throwing the first punch to protect the people she loves", tag:"vi"},
      {label:"Caitlyn taking the perfect shot after hours of patience", tag:"caitlyn"},
      {label:"Viktor choosing the glorious evolution over comfort", tag:"viktor"},
      {label:"Ekko rewinding time until he finally gets it right", tag:"ekko"} ] },
    { q:"It's a tense team fight. What's your instinct?", options:[
      {label:"Dive in first and force the chaos", tag:"jinx"},
      {label:"Peel for my team and turn the fight", tag:"vi"},
      {label:"Hang back and delete their carry from range", tag:"caitlyn"},
      {label:"Out-scale them — I just need 10 more minutes", tag:"viktor"},
      {label:"Reposition, bait, and punish their mistake", tag:"ekko"} ] },
    { q:"What actually makes you ragequit?", options:[
      {label:"When the game is too slow and nothing's happening", tag:"jinx"},
      {label:"When my team won't follow my engage", tag:"vi"},
      {label:"When I miss a shot I KNOW I should've hit", tag:"caitlyn"},
      {label:"When I get camped and fall behind early", tag:"viktor"},
      {label:"When I lose a fight I had perfectly planned", tag:"ekko"} ] },
    { q:"Pick your power fantasy:", options:[
      {label:"One-shotting someone from full HP", tag:"jinx"},
      {label:"Being the unkillable frontline wall", tag:"vi"},
      {label:"Never missing, never getting touched", tag:"caitlyn"},
      {label:"Becoming a late-game monster nobody can stop", tag:"viktor"},
      {label:"Outsmarting an opponent mechanically better than me", tag:"ekko"} ] },
    { q:"How much time do you realistically have per session?", options:[
      {label:"One quick game, I'm always busy", tag:"jinx"},
      {label:"A couple games, I want to improve fast", tag:"vi"},
      {label:"I'll grind a full evening if I'm climbing", tag:"viktor"},
      {label:"Whatever it takes to hit my rank goal", tag:"caitlyn"},
      {label:"I play in bursts, mood-dependent", tag:"mel"} ] },
    { q:"Real talk — where are you with League right now?", options:[
      {label:"Never played, but Arcane made me curious", tag:"jinx"},
      {label:"I tried it once and got overwhelmed / bounced off", tag:"ekko"},
      {label:"I play casually but keep losing and tilting", tag:"vi"},
      {label:"I'm grinding ranked and stuck at a wall", tag:"viktor"},
      {label:"I'm a returning player coming back after a break", tag:"mel"} ] },
  ],
  archetypes: [
    { tag:"jinx", emoji:"💥", arcaneCharacter:"Jinx", lolChampion:"Jinx (ADC)",
      playstyle:"High-risk, high-reward burst carry. Thrives on chaos, snowballing and explosive resets. Low patience, maximum impact.",
      recommendation:"Start bot lane with a forgiving range carry; learn one combo, one item path, one rule — never fight without your jungler early.",
      retentionHook:"Daily 'Chaos Streak' challenge + the 'Powder Keg' squad who duo to break loss-streaks together." },
    { tag:"vi", emoji:"🥊", arcaneCharacter:"Vi", lolChampion:"Vi (Jungle)",
      playstyle:"Frontline diver and protector. Engages first, peels for the team, turns fights with raw presence.",
      recommendation:"Begin on a simple bruiser top to learn fundamentals, then graduate to ganking. Drill shotcalling lines.",
      retentionHook:"'Vanguard' mentor role — you graduate fast into mentoring newer players, the strongest retention driver." },
    { tag:"caitlyn", emoji:"🎯", arcaneCharacter:"Caitlyn", lolChampion:"Caitlyn (ADC)",
      playstyle:"Patient, precise, range-dominant. Wins through positioning, vision and punishing mistakes from safety.",
      recommendation:"Ranged ADC with traps rewards patience — learn last-hitting and safe positioning before aggression.",
      retentionHook:"Weekly 'Perfect Shot' accuracy leaderboard inside your mentor circle — measurable improvement keeps you queuing." },
    { tag:"viktor", emoji:"⚙️", arcaneCharacter:"Viktor", lolChampion:"Viktor (Mid)",
      playstyle:"Scaling control mage. Sacrifices early comfort for an unstoppable late game. Values mastery over flash.",
      recommendation:"Pick one scaling mid-laner and learn farming under tower — your fun comes at minute 20, so we coach you through lane.",
      retentionHook:"'Glorious Evolution' progression track — visible mastery levels and a long-arc goal for the patient grinder." },
    { tag:"ekko", emoji:"⏳", arcaneCharacter:"Ekko", lolChampion:"Ekko (Jungle/Mid)",
      playstyle:"Outplay-focused, mechanically expressive, loves the mind-game. Repositions, baits and punishes.",
      recommendation:"Start on a simpler assassin and ramp difficulty as your mechanics prove out.",
      retentionHook:"'Z-Drive' replay-rewind insights after every loss — turning tilt into a learning loop." },
    { tag:"mel", emoji:"🔮", arcaneCharacter:"Mel", lolChampion:"Mel / Lux (Mid)",
      playstyle:"Calculated, reactive control mage. Absorbs pressure, turns enemy aggression against them, plays the macro game.",
      recommendation:"A forgiving control mage suits a thoughtful (re)newcomer — learn wave management and map awareness.",
      retentionHook:"'Council' macro-strategy circle + a 7-day reactivation ladder that rebuilds confidence game by game." },
  ],
};

/* ---------- Make-scenario live run ---------- */
window.RUN_STEPS = [
  `<span class="c">[scheduler]</span> ▸ run #A7F3 started · polling 5 sources…`,
  `<span class="k">Apify › reddit-scraper</span> r/arcane + r/leagueoflegends → <span class="v">212</span> raw signals`,
  `<span class="k">Apify › riot-tracker</span> Match-V5 poll (EUW1) → loss-streak scan…`,
  `<span class="s">⚑ signal</span> <span class="v">JinxMainBtw</span> · Jinx · <span style="color:#ff4655">0-5</span> last 5 · LP <span style="color:#ff4655">-78</span>/24h`,
  `<span class="k">Router</span> → RETENTION lane · dedupe ✓ (not contacted &lt;30d)`,
  `<span class="k">Filter</span> loss-streak gate ≥4 ✓ · churn-risk HIGH`,
  `<span class="k">Claude Opus › enrich</span> persona=Arcane Jinx main · tilt=HIGH · score <span class="v">88</span>`,
  `<span class="k">Claude Opus › copywrite</span> generating hyper-personalized hook…`,
  `<span class="s">✓ message ready</span> "saw you went 0-5 on Jinx this session… here's your 3-game plan 🔷"`,
  `<span class="k">Quality gate</span> score≥70 ✓ · safety ✓ · ToS ✓`,
  `<span class="k">Discord bot › DM</span> → user 204…  <span class="s">delivered</span> · UTM tagged`,
  `<span class="k">HubSpot</span> contact hs_99213 · segment RETENTION_tilt · K-loop armed`,
  `<span class="s">● run complete</span> — 212 scraped · 41 qualified · 38 sent · est. conv <span class="v">16.2%</span>`,
];
