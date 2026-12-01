# Travel360 AI

Explore destinations (Kerala, India and worldwide), plan a day-by-day itinerary, estimate trip budgets and compare sample agency quotes.

**Live demo:** _add your GitHub Pages link here after deploying_

> Development prototype: sample prices and local-only data. No real bookings, payments or live AI.

## Features
- Explore destinations by search, continent and budget
- Countries tab with 249 countries and territories, plus 24 featured destination guides
- Trip planner with editable stay, transport, food and activity costs
- Quote flow: traveller request → agency response → compare
- Dark mode, Malayalam UI for main screens, WhatsApp sharing
- Photo galleries with Wikimedia Commons credits

## Tech
Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies. Data is stored in the browser (localStorage).

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
Pushing to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.
Enable it once under **Settings → Pages → Source: GitHub Actions**.

## Roadmap (DevOps learning goals)
- [ ] Dockerfile (nginx) and `docker run` instructions
- [ ] CI checks (lint, link check) in GitHub Actions
- [ ] Deploy container to a cloud free tier
- [ ] Infrastructure as code with Terraform

Detailed version notes: [docs-v0.9-notes.md](docs-v0.9-notes.md)
