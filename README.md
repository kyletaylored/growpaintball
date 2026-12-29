# Grow Paintball

Website for Grow Paintball. Current stage: art direction. The PRD is not written yet.

## Art

The look is a paintball world made of cut paper.

- [Art bible](art-pipeline/art-bible.md): style rules, colors and acceptance checklist.
- [Approved style board](art-pipeline/assets/board_art_direction/concept.png)
- [Asset list](art-pipeline/manifest.json): every asset, its prompt and its approval status.

Only approved images are committed.

## Generating images

Images are made with Gemini through the `game-asset-pipeline` Claude skill, which lives outside this repo.
Put `GEMINI_API_KEY=` in a `.env` file at the repo root (ignored by git).
