# 5-Minute Pitch Script

**Opening hook:** Arcane gave Riot the biggest cultural moment in gaming history: 100 million Netflix viewers, number one in 60-plus countries. And League of Legends lost players that same year. We built HEXMIND to fix that paradox -- with zero euros of media spend.

**Total:** ~300s

## Slide 0 — HEXMIND -- Turn Arcane's hype into active players (20s)

**Talking points**
- Logo reveal: HEX (Hextech) + MIND (AI) on a near-black Piltover-gold backdrop
- One-line promise: an AI mentor + community-mentorship growth layer for League of Legends
- 0 euro media budget, vertical = Gaming & Esport
- The paradox we attack: massive Arcane notoriety, leaking LoL retention

**Speaker notes**

Bonjour. I'm pitching HEXMIND. The name says the thesis: HEX from Hextech, the Arcane lore, plus MIND, the AI. We are a growth machine that converts the massive notoriety Arcane generated into a base of durably active League of Legends players -- and we do it with zero media budget. The whole engine runs on scraping, AI enrichment, and community. Let me show you why this is a real business, not a school toy.

**Visual:** Cold open: dark cinematic frame, Hextech-cyan particle logo animation resolving to the HEXMIND wordmark, tagline fades in below in Piltover gold.

## Slide 1 — Persona, Market & Business Model (45s)

**Talking points**
- Persona A 'The Arcane Curious': watched the show, never played or bounced off LoL's brutal onboarding
- Persona B 'The Tilted Veteran': on a loss-streak, churn-risk, one bad week from quitting
- Market: ~131M LoL MAU (2025, down from 152M peak 2022); Arcane S2 23.9M Netflix views, S1 100M+, #1 in 60+ countries
- Model: freemium AI coach, ~7.99 euro/mo premium (benchmark: Mobalytics Plus 7.99 dollars/mo); B2B2C upside with Riot/creators
- Benchmark target: >15% conversion on intercepted leads

**Speaker notes**

Two personas. Persona A, the Arcane Curious: they watched Jinx and Vi, they felt the world, but League's onboarding is brutal so they never started or rage-quit in week one. Persona B, the Tilted Veteran: they already play, they're on a loss-streak, and they are statistically one bad night from churning. The market is huge and, crucially, leaking: League sits around 131 million monthly players in 2025, down from a 152 million peak in 2022. Meanwhile Arcane Season 2 pulled 23.9 million Netflix views and was number one in over 60 countries, with Season 1 north of 100 million viewers cumulatively. That gap -- record attention, declining retention -- is our entire opportunity. Business model is freemium: a free AI coach, premium around 7.99 euros a month, which is exactly where Mobalytics Plus prices at 7.99 dollars, so it's defensible. Upside is B2B2C: Riot and creators pay us to reactivate cohorts. Our north-star benchmark from the brief: beat 15% conversion on every lead we intercept.

**Visual:** Split screen: left, two persona cards with avatars and pain quotes; right, a market funnel showing 100M Arcane viewers narrowing to 131M LoL MAU with a red 'leak' arrow, and a pricing chip vs Mobalytics.

## Slide 2 — Reverse Engineering du Marche (55s)

**Talking points**
- Where does post-Arcane attention actually hide? r/arcane, r/leagueoflegends, Arcane Discords, Twitch co-streams
- Where does churn signal live? Riot public API + Tracker.gg -- loss-streaks, rank decay, drop in games-played are public
- Insight: the buying intent is a behavior, not a form-fill -- a 0-5 week IS the signal
- Competitors (Mobalytics, Blitz, Op.gg) wait for you to come to them; we go to the moment of pain
- The unfair advantage: intercept the emotional spike (hype OR tilt) before the player decides to quit

**Speaker notes**

Let's reverse-engineer the market. Question one: where does Arcane attention go after the credits roll? It pools in predictable places -- r/arcane and r/leagueoflegends, Arcane-themed Discords, Twitch co-streams of the show. That's free, scrapable demand. Question two, and this is the sharp one: where does the churn signal live? It's public. Riot's API and Tracker.gg expose match history, rank, and play frequency. A loss-streak is a public fact. A player who went 0-5 as Jinx this week and stopped queuing -- that is a buying signal screaming into the void. The whole incumbent category, Mobalytics, Blitz, Op.gg, is passive: they build a dashboard and wait for you to show up. We invert it. We detect the emotional spike -- the Arcane hype on one side, the tilt on the other -- and we intervene at the exact moment of decision, before the player uninstalls. That's the hack, and it's fully ethical: public data, opt-in outreach, real human help.

**Visual:** A 'heist board' aesthetic: data sources (Reddit, Discord, Twitch, Riot API, Tracker.gg) pinned with cyan string connecting to a glowing central node labeled 'INTENT = BEHAVIOR'; incumbents shown grayed-out in a 'passive' column.

## Slide 3 — Architecture Technique (70s)

**Talking points**
- CAPTURE: Apify/PhantomBuster scrape Reddit/Discord + Riot API & Tracker.gg poll for loss-streaks, behind rotating residential proxies
- ENRICH: Make/n8n pipes each lead to an LLM (Claude/Opus) -> persona tag, tilt score, hyper-personalized message
- ROUTE: webhook to CRM (HubSpot) then channel-pick -> Discord bot DM / email (Instantly/Lemlist) / Reddit reply
- LOOP: AI coach delivers tilt-rescue plan -> matches a human community mentor -> referral code -> viral K-factor
- Lean by design: no usine a gaz -- managed scrapers + Make + one LLM + a Discord bot, scalable from day one

**Speaker notes**

Here's the machine, four layers. Layer one, Capture: Apify and PhantomBuster scrape the Arcane communities, while a scheduled job hits the Riot API and Tracker.gg to flag loss-streaks and rank decay -- all behind rotating residential proxies so we stay clean and uninterrupted. Layer two, Enrich: Make or n8n pipes every lead into an LLM, Claude Opus, which tags the persona, scores the tilt, and writes one genuinely personalized message -- not a template. Think 'saw you went 0-5 as Jinx this week, here's your three-game tilt-rescue plan.' Layer three, Route: a webhook drops the lead into HubSpot and picks the right channel -- a Discord bot DM, an email via Instantly or Lemlist, or a Reddit reply. Layer four, the Loop: the AI coach delivers the rescue plan, then matches the player to a human community mentor, and every saved player gets a referral code. Mentors recruit players, players become mentors -- that's our viral K-factor at zero cost. And critically: this is lean. Managed scrapers, Make, one LLM, a Discord bot. No usine a gaz. It scales without an ops army.

**Visual:** Animated left-to-right pipeline diagram with four labeled stages (Capture / Enrich / Route / Loop), each stage lighting up in Hextech cyan as a single 'lead token' flows through it and exits as a glowing referral loop curving back to the start.

## Slide 4 — Live Demo (60s)

**Talking points**
- Show the landing page: Arcane-palette, one promise, one CTA -- the lead magnet
- Lead magnet: 'Free AI Tilt-Rescue Plan' -- enter your summoner name, get a personalized 3-game fix
- Trigger a live Make run: pull match data -> Opus enrichment -> dynamic copy generated on screen
- Show the output DM: hyper-personalized, references the actual 0-5 streak and champion
- Land the point: from public signal to personalized rescue in under 60 seconds, hands-off

**Speaker notes**

Now the live demo -- this is real, not slides. First, the landing page: dark, cinematic, Arcane palette, one promise, one button. The lead magnet is the hook: 'Get your free AI Tilt-Rescue Plan' -- you type your summoner name, nothing else. Watch -- I'll trigger the Make scenario live. It pulls the real match history, sends it to Opus, and... here, the dynamic copy is being written in real time. Look at the output: it names the actual champion, the actual 0-5 streak, and gives a concrete three-game plan. That message just went out as a Discord DM, fully automated. So in under sixty seconds we went from a public behavioral signal to a personalized human-grade rescue -- with no one touching it. That is the conversion engine.

**Visual:** Screen-capture demo embedded: landing page, then a live Make.com scenario firing (nodes turning green in sequence), ending on the generated personalized DM card with the player's real champion and streak highlighted in gold.

## Slide 5 — Plan d'Experimentation & KPIs (35s)

**Talking points**
- Phase 1 (wks 1-2): 1k scraped leads, A/B the LLM copy angle (tilt vs hype) -- target >15% reply/conversion
- North-star KPIs: lead->activation rate, D7/D30 retention lift, referral K-factor, cost-per-activation (~0 euro media)
- Guardrails: opt-in, rate-limited outreach, public data only -- ethical by design, ban-safe
- Scale gate: hold >15% conversion + K-factor >1, then open new cohorts and pitch Riot/creators
- Every experiment is logged in the CRM -> learn, kill, double-down

**Speaker notes**

How we prove it. Phase one, weeks one and two: a thousand scraped leads, and we A/B the LLM angle -- tilt-rescue versus Arcane-hype -- targeting the brief's bar of over 15% conversion. The KPIs that matter: lead-to-activation rate, the retention lift at D7 and D30, the referral K-factor, and cost-per-activation, which is near zero because there's no media spend. Guardrails are non-negotiable: opt-in, rate-limited, public data only -- ethical and ban-safe, that's the whole point. Our scale gate is simple: hold conversion above 15% and K-factor above 1, and then we open new cohorts and take this to Riot and to creators. Every experiment is logged, so we learn fast, kill what's dead, and double down on what converts.

**Visual:** Dashboard mockup: a 2-week experiment timeline, an A/B test panel (tilt vs hype) with a 15% conversion threshold line, and four KPI tiles (Activation, D30 Retention, K-factor, Cost/Activation) glowing cyan.

## Slide 6 — Close & The Ask (15s)

**Talking points**
- Recap: capture the hype, intercept the tilt, automate the rescue, loop the referral
- 0 euro media, ethical, lean, and built to scale today
- The ask: green-light the Phase-1 pilot on 1k leads to prove >15% conversion
- Vision: HEXMIND becomes Riot's retention layer for the Arcane era and beyond

**Speaker notes**

To close: HEXMIND captures the Arcane hype, intercepts the tilt, automates a genuinely personalized rescue, and loops it into a viral referral engine -- zero media, fully ethical, lean enough to run today. The ask is one thing: green-light the Phase-1 pilot, a thousand leads, and let the 15% conversion number speak. Arcane created the moment. HEXMIND is how Riot finally keeps the players it brought home. Merci.

**Visual:** Final frame: HEXMIND logo centered, the four-word loop 'CAPTURE - INTERCEPT - RESCUE - LOOP' orbiting it, and a single gold CTA button 'Launch the Phase-1 Pilot' against near-black.


**Closing line:** Arcane created the moment. HEXMIND is how Riot finally keeps the players it brought home. Merci.


---
*HEXMIND — Growth Engineering Sprint · Generated deliverable. Not affiliated with Riot Games or Netflix.*
