# AI Crypto Dashboard

Open-source AI crypto dashboard: AI agents, trading, DeFi, markets and text-to-3D tools in one tabbed workspace.

This is the front end of the [three.ws Hub](https://three.ws/hub) as a standalone demo. The tools and their APIs run on three.ws and are not in this repo.

**[Live demo](https://ai-crypto-dashboard.nirholas.workers.dev)** · [The real Hub](https://three.ws/hub)

![The Hub's Home view: a domain rail, a prompt box and a wall of 3D models](docs/screenshot.png)

- Nine domains on a rail, each with its tools grouped by what you want to do
- Tabs with pins, recents, deep links and keyboard control
- One search over every tool and page (`Ctrl K`)
- A wall of 3D models made on three.ws, each one open to view in 3D
- A docked assistant
- Plain JavaScript and CSS, with no UI framework and no runtime dependencies

## Run it

Needs Node 22.12 or newer.

```bash
git clone https://github.com/nirholas/ai-crypto-dashboard.git
cd ai-crypto-dashboard
npm install
npm run dev
```

Open http://localhost:5180.

## Two ways to run it

three.ws only lets its pages be framed by its own domain, so what a tab shows depends on where the Hub runs.

| | Local: `npm run dev` | Hosted: `npm run build` |
| --- | --- | --- |
| Tools | The real pages, through a local proxy to three.ws | A card with a link to the tool |
| 3D models on Home | The full model page | The interactive 3D viewer |
| Assistant | The Hub's own chat pane, which can open tools in tabs | The embeddable three.ws assistant |
| Search, tabs, pins, model wall | Yes | Yes |

The local proxy talks to the live site. Anything you do in a tab, such as generating a model, really happens on three.ws.

`npm run build` writes a static site to `dist/`. Its paths are relative, so it works at a domain root or in a subfolder such as GitHub Pages. Check it with `npm run preview`. The live demo runs on Cloudflare: `npm run build`, then `npx wrangler deploy` with the settings in `wrangler.jsonc`.

## What is in here

| Path | What it is |
| --- | --- |
| `index.html`, `src/hub/` | The Hub: layout, tabs, search, domains, model wall |
| `src/hub/source.js` | Decides what a tab shows in each mode |
| `src/desktop/` | Icons and the assistant pane, shared with the three.ws web desktop |
| `src/styles/`, `src/fonts/` | The three.ws design tokens and fonts |
| `scripts/sync.mjs` | Fetches the menu and page index from three.ws |
| `docs/hub.md` | How the Hub works |
| `docs/design-notes.md` | The research and rules behind the design |

`npm run dev`, `npm run build` and `npm test` fetch the menu and page index when the saved copy is over 12 hours old. `npm run sync` fetches them now.

## Tests

```bash
npm test
```

## License

[Apache 2.0](LICENSE). The fonts in `src/fonts/` (Inter, Space Grotesk, JetBrains Mono) are under the SIL Open Font License; their license files are beside them.
