# 9:14 — The First Hour

A phone-first, bilingual (EN/FR) incident-response app for NGO training.

**Two games, no questionnaire, no account, no backend:**

| Game | Format | Screen |
|---|---|---|
| **#1 — The Malicious Attachment** | First-hour triage. Five decision points, 30 seconds each, a live Trust & Safety meter (beneficiary privacy, grant money, systems online). Each decision is a **mini point-and-click scene** — a desk with the infected laptop, a ransom screen, the office phone and calendar, paper log slips, a corkboard — where the room clicks the object that matches its choice. Decision tree and debrief. | Presenter mode on the projector, player mode by QR code. |
| **#2 — The Compromised Treasurer Email** | Hands-on workshop. A simulated admin desk gives the facts (mailbox, M365 sign-in alert, bank, phone, sticky note). The three tasks are written **on paper**: log row (A), escalation contacts (B), donor holding statement (C). | Presenter mode on the projector, player mode by QR code. |

**Game #2 has no form on purpose.** The log sheet is handwritten on the printed
worksheet, so the app only presents the evidence, checks the contact selection and
reveals the model answers. Nothing is typed, nothing is stored.

## Direct URLs for QR codes

| Screen | URL |
|---|---|
| Game #1 — player | `/#/game1` |
| Game #1 — presenter | `/#/presenter/game1` |
| Game #2 — player | `/#/game2` |
| Game #2 — presenter | `/#/presenter/game2` |
| All links with copy buttons | `/#/demo` |

Legacy links still open the matching game: `/#/phishing` and `/#/presenter/phishing`
open Game #1, `/#/laptop`, `/#/presenter/laptop` and `/#/log` open Game #2. Regenerate
the QR codes on the slides with the new URLs.

## Local preview

```bash
cd public
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on a VPS with a subdomain

1. Point a DNS record (A/AAAA) for your subdomain to the VPS.
2. Open ports 80 and 443.
3. Set the domain and start:

```bash
GAME_DOMAIN=game.yourdomain.org docker compose up -d --build
```

Caddy obtains and renews the HTTPS certificate automatically.

### If you already have Traefik, Nginx or another reverse proxy

Remove the `caddy` service from `docker-compose.yml`, expose the game on localhost:

```yaml
  game:
    build: .
    restart: unless-stopped
    ports:
      - "127.0.0.1:8080:80"
```

Then proxy `https://game.yourdomain.org` to `http://127.0.0.1:8080`.

### QR code

```bash
qrencode -o qr.png "https://game.yourdomain.org/#/presenter/game1"
```

## Structure

```text
public/
  index.html      entry point
  styles.css      mobile-first styles, desk, meters, print
  content.js      all EN/FR content (both games)
  app.js          routing, timer, meters, desk and task logic
Dockerfile        static Nginx image
nginx.conf        static server config
docker-compose.yml
Caddyfile
```

## Edit the content

- **Translations, scenarios, options and model answers:** `public/content.js`
  (`en` and `fr` objects share the same keys).
- **Logic:** `public/app.js` — Game #1 scores `points` and applies `impact` to the
  three meters; Game #2 lists `contacts` with `need: "yes" | "later" | "no"`.
- **Look:** `public/styles.css`.

Game #1 lives in `g1`: `stages[]` (5 × `frame` + `options[]`), `debrief`. Each
stage has a `frame` (`kind`, `title`, `sub`, `body`); `kind` selects the mini
**point-and-click scene** (`mail`, `ransom`, `phone`, `log`, `board`). Each option
carries `icon`, `short` and `where`, and the four options (ids `a`–`d`) are pinned
to a spot in the scene by `hot(stage, id, x, y)` in `app.js`. `label` stays the full
sentence used in feedback and in the debrief.
Game #2 lives in `g2`: `mail`, `signin`, `bank`, `phone`, `sticky`, `wall`, `badges`,
`subs`, `tasks.a/b/c`, `contacts[]`, `debrief`.

## Data

No account, no database, no analytics, no personal data. The game state lives in
the browser (`localStorage` only for the chosen language).
