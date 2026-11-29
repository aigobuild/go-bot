# Go Bot — App Builder Canvas

An interactive React canvas showing a five-bot pipeline that takes a brief and ships an app. Drag the cards, type into each bot's task area, and run the flow or a build to watch the pipeline animate.

**Live app:** https://aigobuild.github.io/go-bot/

![Go Bot canvas](screenshot.png)

## What it does

- **Bot 1 · Bot Manager** — takes the brief, researches, upgrades the prompt, dispatches to the swarm.
- **Bot 2 · Planner** — sets the directive and locks the architecture.
- **Bot 3 · Design** — designs the interface.
- **Bot 4 · Build + QA** — builds and tests.
- **Bot 5 · Skills** — applies domain skills.
- **App Finish** — live app preview with build status and progress.

Every card is draggable, has its own textarea, and is color-coded by role. The top strip explains the flow step by step.

## Build locally

Prerequisites: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:5173/go-bot/ (the Vite base path matches the GitHub Pages repo path).

Production build:

```bash
npm run build
npm run preview
```

## Deploy

GitHub Pages deploys automatically on every push to `main` via `.github/workflows/deploy.yml`. In the repo, set **Settings → Pages → Source = GitHub Actions**.

## Built with

React 18, Vite, and lucide-react. No backend.
