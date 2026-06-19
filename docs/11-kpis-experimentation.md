# Experimentation Plan & KPIs

## Hypotheses & targets

| Lever | Metric | Baseline | Target | Rationale |
|---|---|---|---|---|
| Scraping volume (multi-source: r/arcane, r/leagueoflegends, Discord, Twitch Arcane co-streams, Riot API + Tracker.gg loss-streak detection) | Qualified leads scraped / month | 0 (cold start) | 50,000 / month | Post-Arcane attention pool is huge: Arcane S2 was Netflix #1 in 64 countries and the franchise audience is 100M+. LoL has ~130M MAU / ~30-40M DAU. Apify/PhantomBuster across 5 surfaces at ~2,500 leads/day with rotating residential proxies is conservative and well within rate limits. |
| Deliverability (Discord DM warmup, email domain warmup via Instantly/Lemlist, Reddit reply pacing) | Reach rate (leads successfully contacted / scraped) | ~55% (cold, no warmup) | >=80% | Lead is enriched then routed to best channel. Warmed domains + per-channel rate caps keep bounce/spam < 5% and Discord DM/Reddit blocks low. 80% is standard for warmed, channel-matched outbound. |
| LLM hyper-personalization (Claude/Opus enrichment: 'saw you went 0-5 as Jinx, here is your tilt-rescue plan') | Open rate | 35% generic outbound | >=55% | Personalized, lore-aware, loss-streak-triggered hooks lift opens dramatically vs generic. Arcane emotional context + named champion/match data makes the message feel 1:1. |
| Message relevance + clear CTA (AI mentor demo link) | Reply / engagement rate | 4% generic | >=12% | Intercepting at a real pain moment (tilt / loss-streak) with a concrete free fix drives replies well above generic outbound benchmarks. |
| Landing CTR (Hextech-themed demo of AI mentor) | Click-through to signup page | 6% | >=18% | Cinematic Arcane-palette landing + instant value (free tilt-rescue plan) converts curious clickers; mid-funnel intent is already high because reach was trigger-based. |
| Signup conversion (frictionless Discord OAuth + Riot login) | Signup rate (signups / reached) | 8% | >15% (16%) | Meets brief benchmark. Trigger-based outbound + one-click Discord/Riot OAuth removes friction; users arrive already qualified and at a pain peak. |
| Activation (first AI coaching session completed + 1 guided game / mentor match) | Activation rate (activated / signups) | 40% | >=65% | AI mentor delivers value in < 2 min (instant tilt plan) and auto-matches a human community mentor; aha-moment is fast and emotional, lifting activation above typical onboarding. |
| Retention engine (daily AI check-ins, mentor relationship, streak repair nudges) | D1 / D7 / D30 retention | LoL-style ~45% D1 / 22% D7 / 12% D30 | 55% D1 / 35% D7 / 25% D30 | Human mentor bond + AI re-engagement on new loss-streaks creates a recurring reason to return; community accountability is a proven retention multiplier vs solo play. |
| Referral viral loop (mentor invites mentee, both unlock Hextech rewards) | K-factor | 0.1 | >=0.4 | Mentorship is inherently 1->1 invite-shaped; gamified Hextech referral rewards + dual-sided incentive push K toward 0.4, cutting effective CAC ~40% (sub-viral but compounding). |

## Acquisition funnel (monthly)

| Stage | Volume | Rate |
|---|---|---|
| Leads scraped (5 sources, enriched) | 50,000 / month | 100% (top of funnel) |
| Reached (channel-matched, warmed outbound) | 40,000 / month | 80% of scraped |
| Opened message | 22,000 / month | 55% of reached |
| Clicked to demo / landing | 7,200 / month | 18% of reached (32.7% of opens) |
| Signups | 6,400 / month | 16% of reached (>15% target) |
| Activated (first AI session + guided game / mentor match) | 4,160 / month | 65% of signups |
| Retained D30 | 1,664 / month | 40% of activated (25% D30 of signups) |

## Unit economics

- **CAC:** ~3.13 EUR blended (pre-referral); ~1.88 EUR effective after K=0.4
- **LTV:** ~28.60 EUR per activated user
- **LTV:CAC:** 9.1:1 (pre-referral) / 15.2:1 (post-referral)
- **Payback:** < 1 month (covered within first paid month for converters)
- **ARPU:** ~3.90 EUR / month (freemium: ~12% convert to 6.99 EUR Hextech+ tier, blended over base)
- **Gross margin:** ~82% gross (SaaS + AI inference; LLM/API/proxy infra is the main COGS)

**Assumptions**

- 0 EUR media budget (brief constraint): all CAC = tooling + infra + operator time
- Tooling/infra: ~12,500 EUR/month (Apify/PhantomBuster, residential proxies, Make/n8n, Instantly/Lemlist, HubSpot, Discord bot hosting, Claude/Opus enrichment ~2c/lead x 50k = 1,000 EUR)
- Operator time: ~7,500 EUR/month (0.75 FTE Growth Engineer fully loaded) -> total monthly cost ~20,000 EUR
- Blended CAC = 20,000 EUR / 6,400 signups = 3.13 EUR; K=0.4 referrals reduce paid-acquisition load ~40% -> ~1.88 EUR effective
- ARPU 3.90 EUR/mo assumes ~12% free-to-paid at 6.99 EUR Hextech+ (coaching+, premium mentor matching) — conservative vs gaming SaaS norms
- Avg paying lifetime ~7.3 months (driven by D30 25% and mentor-bond retention) -> LTV = 3.90 x 7.3 x 82% margin ~= 23.3 EUR; uplift from referral-driven engagement -> ~28.60 EUR modeled
- COGS dominated by AI inference + proxy + scraper costs, not headcount (excluded from margin, included in CAC)
- All figures are estimates calibrated to public benchmarks (LoL ~130M MAU, Arcane S2 Netflix #1 in 64 countries); to be validated in first 30-day cohort

## Experiment backlog (ICE-scored)

| Experiment | Hypothesis | I | C | E | ICE |
|---|---|---|---|---|---|
| Loss-streak interception trigger (Riot API 0-5 detection -> Discord DM within 1h) | Real-time tilt detection + sub-1h personalized DM lifts reply rate from 4% to 12%+ because we hit users at peak pain. | 9 | 8 | 7 | 8 |
| Arcane-character hook A/B (Jinx/Vi/Caitlyn persona framing in opener) | Lore-anchored personalization ('your inner Jinx is tilting') beats champion-stat-only openers on open rate by +10pts. | 7 | 7 | 9 | 7.7 |
| Dual-sided Hextech referral reward (mentor + mentee both unlock skins/perks) | Gamified two-sided rewards push K-factor from 0.1 to 0.4, cutting effective CAC ~40%. | 9 | 6 | 6 | 7 |
| One-click Discord/Riot OAuth vs email-form signup | Removing form friction lifts signup rate from 12% to 16%+ (the >15% target lever). | 8 | 8 | 8 | 8 |
| Instant AI tilt-rescue plan as activation hook (value in < 2 min) | Delivering a personalized rescue plan before any signup commitment raises activation from 40% to 65%. | 9 | 7 | 7 | 7.7 |
| Human mentor auto-match within 24h of signup | Fast mentor pairing creates an accountability bond lifting D30 from 12% to 25%. | 9 | 6 | 5 | 6.7 |
| Twitch Arcane co-stream chat scraping as a 6th lead source | Co-stream viewers are warm, high-intent Arcane fans; adds ~8k leads/mo at higher signup rate than cold Reddit. | 6 | 6 | 7 | 6.3 |
| Domain/Discord warmup automation before scale-out | Staged warmup keeps reach rate >=80% and spam <5% as volume scales to 50k/mo. | 7 | 8 | 6 | 7 |
| Daily AI re-engagement nudge on new loss-streaks (retention loop) | Re-triggering the original hook on each new tilt event lifts D7 from 22% to 35%. | 8 | 6 | 7 | 7 |


---
*HEXMIND — Growth Engineering Sprint · Generated deliverable. Not affiliated with Riot Games or Netflix.*
