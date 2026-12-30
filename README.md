# Grow Paintball

Website for Grow Paintball. Current stage: site shell built; content comes next.

- [Product requirements](docs/PRD.md)
- [Build plan](docs/BUILD_PLAN.md)
- [Search and AI plan](docs/SEO.md)
- [Design guide](docs/DESIGN.md) and [logo](docs/LOGO.md)
- [Component reference](design/reference.html): open it in a browser after cloning

## Setup

Requires Node 22.23.4 or later.

```sh
npm install
npm run dev      # local site at /growpaintball/
npm run build    # type check, then build into dist/
npm run tokens   # design/tokens.json -> src/styles/tokens.css
npm run art      # approved art -> src/assets/art/
npm run merch    # redraw the shop mockups, phone icon and share picture from the logo
```

## Art

The look is a paintball world made of cut paper.

- [Art bible](art-pipeline/art-bible.md): style rules, colors and acceptance checklist.
- [Approved style board](art-pipeline/assets/board_art_direction/concept.png)
- [Asset list](art-pipeline/manifest.json): every asset, its prompt and its approval status.

Only approved images are committed.

## Generating images

Images are made with Gemini through the `game-asset-pipeline` Claude skill, which lives outside this repo.
Put `GEMINI_API_KEY=` in a `.env` file at the repo root (ignored by git).
