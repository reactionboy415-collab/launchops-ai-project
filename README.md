# LaunchOps AI — Autonomous SEO, GEO & AEO Audit Engine

<p align="center">
  <strong>Architect, audit, and deploy AI-search-ready websites in seconds.</strong><br/>
  Multi-agent visibility auditing for Googlebot, Bingbot, ChatGPT, Claude, and Perplexity.
</p>

<p align="center">
  <a href="https://launchops-ai-dusky.vercel.app/">Live App</a> •
  <a href="https://chiragrathi.is-a.dev">Creator Portfolio</a> •
  <a href="mailto:developer9301@gmail.com">Contact</a>
</p>

> **Showcase Repository Notice:** This public repository provides the clean multi-agent architecture showcase and mock API adapters for the **Zyrelyx Global AI Hackathon (2026)**. The live production deployment runs proprietary upstream crawler adapters, signed cookie/IP rate limiting, in-flight request deduplication, concurrency semaphore queues, and server-side Gemini 3 Flash integration.

---

## Multi-Agent Architecture

```text
User URL Input
     │
     ▼
[1] Crawler & Forensic Agent
    └── Audits Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot,
        PerplexityBot, Applebot, HTTPS, H1, schema & XML sitemaps
     │
     ▼
[2] Strategist & Builder Agent
    └── Generates tailored robots.txt, llms.txt, sitemap.xml,
        Organization JSON-LD schema & OpenGraph <head> tags
     │
     ▼
[3] QA Verifier Agent
    └── Validates XML/JSON syntax and falls back to deterministic
        builders when upstream parsing fails
     │
     ▼
[4] Context-Aware AI Consultant
    └── Interactive Q&A grounded in the live audit report
```

---

## Key Features

- **No-Login SaaS UX:** 8 free audits/day per user with browser-local `localStorage` scan history.
- **Ready-to-Deploy Fix Kit:** One-click copy & download for `robots.txt`, `llms.txt`, `sitemap.xml`, `schema.json`, and `<head>` meta tags.
- **Live Agent Trace:** Displays per-agent latency (`ms`), status indicators, and self-correction logs.
- **Dual-Theme Editorial UI:** Obsidian Dark ↔ Editorial Light theme toggle, fully mobile-responsive.
- **Production Hardening (Live):** Signed `HttpOnly` quota cookies, IP burst limits, concurrency queue, in-flight request deduplication, and strict CSP/HSTS headers.

---

## Repository Structure

```text
launchops-ai/
├── README.md
├── .env.example
├── package.json
├── vercel.json
├── api/
│   ├── analyze.js      # Mocked multi-agent orchestrator
│   ├── chat.js         # Mocked AI consultant endpoint
│   └── health.js       # Health check endpoint
└── public/
    ├── index.html      # Production dual-theme dashboard UI
    ├── robots.txt
    ├── sitemap.xml
    └── llms.txt
```

---

## Local Setup (Showcase Mode)

```bash
git clone [https://github.com/reactionboy415-collab/launchops-ai.git](https://github.com/reactionboy415-collab/launchops-ai.git)
cd launchops-ai
cp .env.example .env
npm install -g vercel
vercel dev
```

Open `http://localhost:3000` in your browser.

---

## API Overview

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/health` | `GET` | Service status check |
| `/api/analyze` | `GET` | Returns remaining daily scan quota |
| `/api/analyze` | `POST` | Runs the multi-agent audit (`{ "url": "example.com" }`) |
| `/api/chat` | `POST` | Context-aware AI consultant (`{ "question": "...", "auditContext": {} }`) |

---

## Built By

**Chirag Rathi**  
- Portfolio: [chiragrathi.is-a.dev](https://chiragrathi.is-a.dev)  
- GitHub: [@reactionboy415-collab](https://github.com/reactionboy415-collab)  
- Email: [developer9301@gmail.com](mailto:developer9301@gmail.com)
