# Edge Notes

Allan's corner of the internet, in seven channels: **Tech** (research and builds), **Health** (blogs on training, food and recovery), **Music** (guitar), **Lens** (photography and video), **Books** (psychology reads and reviews), **Lifestyle** (Nairobi, routines, places) and **Signals** (emerging issues). Written in Nairobi.

It's a Next.js site with its own Postgres. It runs in two places:

| Environment | Where | Updated | Use it for |
| --- | --- | --- | --- |
| **Review** | Vercel (`*.vercel.app`) | Every push and every pull request gets its own link | Checking changes on your phone before and after merging. Database: Neon Postgres via Vercel Storage; migrations run on every Vercel build (`vercel-build`) |
| **Production** | Your VPS, port 8080, with monitoring | Every push to `main`, only after all tests pass | The real site, with its database and Grafana |

## What's in it

| Page | What it does |
| --- | --- |
| `/` | Home: the six-channel network, a rotating channel tuner (station cards loop, the ON AIR channel changes every 4 seconds and shows its card and latest posts), Ask box, latest from everywhere, now practising, Lens gallery strip, photo grid, signals, Lab |
| `/tech` `/health` `/music` `/lens` `/books` `/lifestyle` `/signals` | One page per section, each with its own feature (Tech hub, health blogs, now practising + songbook + a reader vote on the next song, photo and video gallery with lightbox, photo essays + My Nairobi, signals scorecard) and a subscribe box for that channel only |
| `/notes` | Everything: all posts, filtered by section or topic; series drawn as matatu routes |
| `/notes/<slug>` | A post: English/Kiswahili switch, save for offline, reader margin notes, packet trace with the reader's own ping |
| `/ask` | Ask the Notes: answers quoted only from the posts, every passage cited |
| `/lab` | Place the Task (weekly game with a leaderboard), Break the Network, Watch it learn |
| `/work` | Papers in plain words, and the demos |
| `/now` | Now, Uses and Shelf |
| `/ussd` | A phone simulator that runs the real USSD menu |
| `/fail-log` | Experiments that didn't work |
| `/rss.xml` | RSS feed |

## Writing a post

Add a markdown file to `content/posts/`, commit and push. That's it.

```markdown
---
title: "My post title"
dek: "One line that sells it."
section: music        # tech | health | music | lens | books | lifestyle | signals
date: 2026-11-20
topics: [Guitar]
series: kubernetes-from-zero   # optional: puts it on a matatu route
part: 2                        # optional: which stop on the route
featured: true                 # optional: top of /notes
draft: true                    # optional: hidden until you remove this line
---

Write here. ==Double equals== highlights a line.
```

For a Kiswahili version, add `my-post.sw.md` next to it with its own `title`, `dek` and body. The post then gets an EN/SW switch.

Everything that isn't a post lives in `lib/site.ts`: photos and films (`LENS`), the book shelf and reviews (`BOOKS`), the song on your stand, chords and recording (`MUSIC`), photo essays, places and your day (`LIFESTYLE`), signals with their stance and verdict (`SIGNALS`), plus Now, Uses, Shelf, papers, fail log, series and the USSD code. All of it is dummy content for now; swap it for your own over time.

**Photos:** put the file in `public/photos/` and set `src: "/photos/name.jpg"` on the photo in `LENS`. **Videos:** upload to YouTube and paste the video id into `youtube`; it plays right on the page. Commit, push, and both environments update.


### Where posts live

Every post lives under its channel, and only there:

| `section:` in the post | Address |
|---|---|
| `tech` | `/tech/<file-name>` |
| `health` | `/health/<file-name>` |
| `music` | `/music/<file-name>` |
| `lens` | `/lens/<file-name>` |
| `books` | `/books/<file-name>` |
| `lifestyle` | `/lifestyle/<file-name>` |
| `signals` | `/signals/<file-name>` |

- The file name is the address: `content/posts/how-to-squat-what-i-took-away.md` with `section: health` becomes `/health/how-to-squat-what-i-took-away`. Use lowercase words joined by hyphens.
- A post can't appear under the wrong channel: `/tech/<a-health-post>` is a 404.
- `section:` is required. If it's missing or misspelt, the build fails and tells you which file to fix, so nothing gets published in the wrong place.
- Old `/notes/<file-name>` links still work: they redirect permanently (308) to the channel address.
- `/notes` stays as the "everything" page across all seven channels.

## Running it on your computer

```bash
npm install
npm run dev            # http://localhost:3000, works without a database
```

To use the database locally, start Postgres with Docker, then point the site at it:

```bash
docker run -d --name edge-db -e POSTGRES_PASSWORD=dev -e POSTGRES_USER=edge -e POSTGRES_DB=edge_notes -p 5432:5432 pgvector/pgvector:pg16
set DATABASE_URL=postgres://edge:dev@localhost:5432/edge_notes      # Windows (cmd)
npm run migrate
npm run dev
```

## The pipeline

```
push / pull request
   │
   ├─ Vercel ─────────────── builds a review link (every branch and PR)
   │
   └─ GitHub Actions: CI and deploy
        ├─ quality     type-check + production build
        ├─ api-tests   real Postgres, migrations ×2, Postman suite, metrics auth, every page returns 200
        ├─ docker      builds the production image, validates docker-compose (with monitoring)
        └─ deploy      main only, after all three pass:
                       SSH to the VPS → pull → rebuild → health-check
                       unhealthy? automatic rollback to the previous version
                       then a smoke test from outside
```

A second workflow, **Uptime check**, runs every 15 minutes from GitHub's servers. If the site fails twice in a row it opens a "🔴 Site down" issue, which the GitHub app on your phone notifies you about, and closes it with the outage length when the site is back.

## Going live on the VPS (one time)

1. **On the VPS**, as root:

   ```bash
   curl -fsSL https://raw.githubusercontent.com/kiche-allan/edge-notes/main/scripts/vps-setup.sh | sudo bash
   ```

   It installs Docker if needed and starts the site on **port 8080** (Piwigo keeps 80/443), Postgres, and the monitoring stack with Grafana on **port 3001**. It prints the site address, the Grafana password and four values for GitHub. Already ran it before? Run it again; it keeps your data and adds the monitoring settings.

2. **On GitHub**: Repo › Settings › Secrets and variables › Actions. Add `VPS_HOST`, `VPS_USER`, `VPS_PORT` and `VPS_SSH_KEY` exactly as printed.

3. Push anything to `main`, or open Actions › CI and deploy › Run workflow.

## Monitoring (SRE)

Runs on the VPS next to the site, switched on by `COMPOSE_PROFILES=monitoring` in `.env`.

| Piece | What it watches |
| --- | --- |
| **Grafana** `http://<VPS-IP>:3001` | The "Edge Notes · Overview" dashboard: up/down, 30-day availability, error budget, response time per page, subscribers per channel, posts per section, Ask answered vs not, CPU, memory, disk, containers, Postgres |
| **Prometheus** | Scrapes everything every 30s, keeps 30 days. Only reachable from the VPS itself (`127.0.0.1:9090`) |
| **Blackbox probes** | Loads `/api/health`, `/`, `/notes` and `/health` the way a reader would |
| **node-exporter, cAdvisor, postgres-exporter** | The server, each container, the database |
| **`/api/metrics`** | The site's own numbers, protected by `METRICS_TOKEN` |
| **Alertmanager** | Sends alerts to Telegram when they fire and when they resolve |

**Service level objective:** 99.5% of health checks succeed over a month, about 3.6 hours of allowed downtime. The dashboard shows how much of that error budget is left, and the `ErrorBudgetBurn` alert fires if an outage would eat a month's budget in about two days.

**Alerts:** SiteDown, SiteSlow, DatabaseDown, AppMetricsMissing, ErrorBudgetBurn, HighCPU, HighMemory, DiskFillingUp. All live in `monitoring/prometheus/rules.yml`.

### Alerts on your phone (Telegram)

1. In Telegram, message **@BotFather**, send `/newbot`, and copy the token it gives you.
2. Send any message to your new bot, then open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy the number after `"chat":{"id":`.
3. On the VPS, put both in `/opt/edge-notes/.env` as `TELEGRAM_BOT_TOKEN=` and `TELEGRAM_CHAT_ID=`, then run `docker compose up -d`.

### Useful commands on the VPS

```bash
cd /opt/edge-notes
docker compose ps                    # everything running?
docker compose logs -f web           # site logs
docker compose exec db psql -U edge edge_notes                    # the database
docker compose exec db pg_dump -U edge edge_notes > backup.sql    # back it up
grep GRAFANA_ADMIN_PASSWORD .env     # forgot the Grafana password?
```

### Adding a domain later

Point the domain's A record at the VPS, set `SITE_URL=https://yourdomain` in `/opt/edge-notes/.env`, and put a reverse proxy (Caddy or Nginx, whichever Piwigo already uses) in front of port 8080 for HTTPS. Then `docker compose up -d`.

## Database

Postgres 16 with pgvector, in the same Docker Compose project, never exposed to the internet. Tables: `subscribers` (email and SMS, with the channels each reader picked), `margin_notes`, `questions` (everything asked on /ask), `lab_scores`, and `note_chunks` (ready for semantic search). Migrations in `db/migrations/` run automatically on every start.

## USSD for real

`/api/ussd` already speaks the Africa's Talking USSD format. Register a service code with Africa's Talking, set its callback to `https://<your-domain>/api/ussd?key=<USSD_SECRET>`, put the same secret in `.env`, and update `ussdCode` in `lib/site.ts`.

## Testing

- Every push runs type-check, build, the Postman suite against a real Postgres, and a Docker build (see The pipeline).
- `postman/edge-notes.postman_collection.json` covers every API with tests. Import it into Postman and set `baseUrl` to `http://<VPS-IP>:8080`, or run it from the command line: `npx newman run postman/edge-notes.postman_collection.json --env-var baseUrl=http://<VPS-IP>:8080`.
- `sonar-project.properties` is ready for SonarQube.
