# polarzero.xyz

Personal site and engineering record for Antton Lepretre (polarzero).

## Stack

- Astro 6 (pure static output)
- Self-hosted Geist & Geist Mono WOFF2 fonts (zero external requests)
- Pure monochrome following `prefers-color-scheme` (`#f7f8f5` light / `#090909` dark)
- Static `/pdf` resume (`pdfkit`) generated from `src/data/profile.ts`
- `.github/workflows/update-github-stats.yml` refreshes `src/data/github-stats.json` twice daily (LCU stars + contributor ranks)

## Commands

```sh
bun install
bun run dev
bun run build
bun run preview
bun run lint
bun run format
```
