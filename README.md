# AI Crypto Dashboard

One tabbed workspace for AI agents, crypto trading, DeFi, market data and text-to-3D. Open source, in plain JavaScript with no framework.

**[Live demo](https://ai-crypto-dashboard.nirholas.workers.dev)** · [Full version on three.ws](https://three.ws/hub) · [How it works](docs/hub.md)

[![The Home view: a rail of domains, a prompt box and a wall of 3D models](docs/screenshot.png)](https://ai-crypto-dashboard.nirholas.workers.dev)

This repo is the front end of the [three.ws Hub](https://three.ws/hub). The tools it opens and their APIs run on three.ws and are not in this repo.

## Features

- **Tabs:** keep up to 12 tools open, pin the ones you use most, and share a link that opens a tool in its tab.
- **Search:** press `Ctrl K` (`Cmd K` on a Mac) to search every tool and page.
- **Assistant:** ask questions in a chat pane beside your work.
- **3D models:** open nine models made on three.ws, or reuse their prompts to make your own.
- **Light code:** plain JavaScript and CSS, with no runtime dependencies.

The tools are grouped into nine domains:

| Domain | What you can do |
| --- | --- |
| 3D | Generate, capture, rig and animate 3D models and avatars |
| Agents | Build an agent, give it a body and skills, then chat, hire and team up |
| Trade | Launch a coin on Solana, use the trading terminal and automate strategies |
| Markets | Follow live prices, screeners, news and on-chain signals |
| DeFi | Check yields, protocol data, staking and chain health |
| Wallet | See your portfolio, credits and payments |
| Play | Walk through worlds, enter arenas and climb leaderboards |
| Explore | Search three.ws, see trending work and take the guided tour |
| Build | Find docs, tutorials, APIs, SDKs and MCP tools |

## Quick start

You need Node 22.12 or newer.

```bash
git clone https://github.com/nirholas/ai-crypto-dashboard.git
cd ai-crypto-dashboard
npm install
npm run dev
```

Then open <http://localhost:5180>.

> [!IMPORTANT]
> The local version uses the live three.ws site. Anything you do in a tab, such as generating a model or making a trade, happens for real.

## Local and hosted versions

three.ws only lets its own domain frame its pages, so a hosted copy shows less than a local one. Search, tabs, pins and the wall of models work in both.

| | Local (`npm run dev`) | Hosted (`npm run build`) |
| --- | --- | --- |
| Tools | The real pages, through a local proxy | A card that links to the tool |
| 3D models on Home | The full model page | An interactive 3D viewer |
| Assistant | Can open tools in tabs | The embedded three.ws assistant |

## Deploy

`npm run build` writes a static site to `dist/`. It works at the root of a domain or in a subfolder, such as on GitHub Pages. Run `npm run preview` to check it first.

The live demo runs on Cloudflare, with its settings in [`wrangler.jsonc`](wrangler.jsonc):

```bash
npm run build
npx wrangler deploy
```

## Development

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local version |
| `npm test` | Runs the tests |
| `npm run build` | Builds the static site |
| `npm run sync` | Fetches the latest menu and page index from three.ws |

The first three also sync when the saved copy is more than 12 hours old.

| Path | What it holds |
| --- | --- |
| [`index.html`](index.html), [`src/hub/`](src/hub) | The workspace: layout, tabs, search, domains and the wall of models |
| [`src/desktop/`](src/desktop) | Icons and the assistant pane |
| [`src/styles/`](src/styles), [`src/fonts/`](src/fonts) | Design tokens and fonts |
| [`docs/hub.md`](docs/hub.md) | How the Hub works, including keyboard shortcuts |
| [`docs/design-notes.md`](docs/design-notes.md) | The research and rules behind the design |

## License

[Apache 2.0](LICENSE). The fonts in [`src/fonts/`](src/fonts) (Inter, Space Grotesk and JetBrains Mono) use the SIL Open Font License, with license files beside them.
