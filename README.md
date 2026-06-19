<div align="center">

<img src="assets/img/logo.svg" width="90" alt="HEXMIND" />

# HEXMIND

### Turn the watch into the play.

**A 0€-media growth engine that converts Arcane's 100M+ audience into durably active League of Legends players — by intercepting new fans and loss-streak churn with AI coaching, community mentors, and a viral referral loop.**

`Growth Engineering Sprint` · `Vertical: Gaming & Esport` · `0€ Media Budget`

[**▶ Live Hub**](#-run--deploy) · [**▦ Pitch Deck**](deck.html) · [**📁 Deliverables**](#-deliverables-index)

</div>

---

## 🎯 The Problem

> *« Comment, sans budget média, transformer la notoriété massive générée par Arcane en une base de joueurs durablement actifs, en mobilisant la communauté et l'intelligence artificielle pour réparer l'activation et la rétention de League of Legends ? »*

Arcane manufactured one of the largest attention spikes in gaming history — #1 on Netflix in 60+ countries, 100M+ viewers. Yet League of Legends' monthly base **fell ~12.5% in 2024.** Riot converted cultural notoriety into *views*, not into *durably active players.*

The funnel leaks at two points:
- **Activation** — curious Arcane viewers hit a brutal onboarding cliff and bounce in week one.
- **Retention** — existing players tilt on loss-streaks and churn (a public, detectable signal).

**HEXMIND is the interception layer Riot never built.**

## ⚡ The Hack (in one line)

Scrape where post-Arcane attention pools (r/arcane, Discord, Twitch co-streams) and detect loss-streaks via the **public Riot API** → enrich every lead with an **LLM** (churn score + persona + a hyper-personalized hook) → trigger **automated, consented, personalized reach** (Discord bot / email / Reddit) → convert with an **AI mentor + a human community mentor** → close the loop with a **viral referral engine** (K-factor).

> *"Saw you went 0-5 as Jinx this week — here's your tilt-rescue plan."*

## ✅ The 4 Pillars (brief framework — all validated)

| # | Pillar | HEXMIND implementation |
|---|--------|------------------------|
| 1 | **Sourcing & Scraping** | Riot API + Tracker.gg loss-streak detection · Apify/PhantomBuster on Reddit/Discord/Twitch · rotating residential proxies |
| 2 | **Incentive (Lead Magnet)** | *"Which Arcane Champion Is Your Main?"* — a 60-sec AI gameplay audit (interactive on the site) |
| 3 | **The Machine (Workflow)** | A single Make/n8n scenario: scrape → LLM enrich → route → referral/mentor loop |
| 4 | **Fake-Door Test (MVP)** | This landing page with a live waitlist capture, measuring real conversion intent |

## 📁 Deliverables Index

Everything lives in one premium **all-in-one site** — *plus* standalone markdown docs for the repo.

### On the site (`index.html`)
| Brief requirement | Section |
|---|---|
| Persona, Market, Business, Benchmark, Logo + Name | `#personas` · `#marche` · `#benchmark` |
| Reverse Engineering du Marché | `#reverse` (3-layer opportunity map) |
| Architecture Technique | `#architecture` (4-layer flow + stack + scaling) |
| Live Demo | `#demo` (working quiz · Make-run simulator · AIDA/PAS copy) |
| Plan d'Expérimentation & KPIs | `#kpis` (funnel · unit economics · ICE backlog) |
| Q&A Resilience (deliverability, anti-scraping, RGPD, GEO) | `#qa` |
| The Hack / Ingenuity + Risks & Roadmap | `#hack` · `#qa` |

### Pitch deck (`deck.html`)
Keyboard/swipe-navigable 7-slide deck matching the 5-minute pitch structure, with built-in **speaker notes** (press `N`).

### Markdown docs (`/docs`)
`01-context-problem` · `02-personas` · `03-market-business` · `04-benchmark` · `05-reverse-engineering` · `06-architecture` · `07-lead-magnet` · `08-copywriting-aida-pas` · `09-make-scenario` · `10-hack-mechanics` · `11-kpis-experimentation` · `12-qa-defense` · `13-risks-roadmap` · `14-pitch-script`

## 📊 Headline numbers

| Metric | Value |
|---|---|
| Target conversion | **>15%** (16% modeled) |
| Effective CAC (post-referral) | **~1.88€** |
| LTV / activated user | **~28.60€** |
| LTV : CAC | **15.2 : 1** |
| Payback | **< 1 month** |
| Media budget | **0€** |

*All figures are defensible estimates calibrated to public benchmarks — to be validated in the first 30-day cohort.*

## 🛠 Tech Stack (the site)

Hand-crafted, **zero-build static site** — instant Vercel deploy, no dependency risk.
- **HTML + custom CSS design system** — authentic League/Arcane palette (near-black, Piltover gold `#C8AA6E`, Hextech cyan `#0AC8FF`)
- **Vanilla JS** — scroll-reveal, animated counters, tabs, a working quiz engine, a Make-run simulator
- **Fonts** — Cinzel (Piltover prestige) · Space Grotesk (display) · Inter · JetBrains Mono
- **GEO-ready** — semantic HTML + JSON-LD structured data (we practice the GEO play we pitch)

## 🚀 Run & Deploy

**Local:**
```bash
# any static server works
python3 -m http.server 8799
# → open http://localhost:8799
```

**Vercel (recommended):**
```bash
# already configured via vercel.json (static, clean URLs)
vercel            # preview
vercel --prod     # production
```
Or import the GitHub repo at [vercel.com/new](https://vercel.com/new) — zero configuration needed.

## 📂 Repo structure

```
.
├── index.html          # the all-in-one hub (all deliverables)
├── deck.html           # the 5-minute pitch deck
├── assets/
│   ├── css/            # style.css (design system) · deck.css
│   ├── js/             # data.js · render.js · main.js · deck.js
│   └── img/            # logo.svg (Hextech mark)
├── docs/               # 14 standalone markdown deliverables
├── reference/          # the original case-study brief
├── vercel.json         # static deploy config
└── README.md
```

## ⚖️ Ethics & Compliance

Aggressive on attention, **conservative on consent**: public/opt-in data only, official-API-first, value-before-ask, one-click opt-out on every channel, GDPR-defensible (legitimate interest → explicit consent), and full Riot/Discord/Reddit ToS compliance. Built to be Riot's **partner**, not its parasite.

---

<div align="center">

**Arcane created the moment. HEXMIND is how Riot keeps the players it brought home.**

*Epitech — Master · Growth Engineering Sprint · 2026*
*Not affiliated with Riot Games or Netflix. Arcane & League of Legends are trademarks of Riot Games, Inc.*

</div>
