# Portfolio

Marketing and portfolio site for the web-design + AI-automation business.

## Agent skills

### Issue tracker

Issues and PRDs live as GitHub issues, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: `CONTEXT.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Gotchas

- Theme is switched via `[data-theme]` on `<html>`, not `prefers-color-scheme` — Tailwind's `dark:` variant is remapped in `globals.css` accordingly. `ThemeToggle` is state-free by design (CSS-only icon swap) to dodge `react-hooks/set-state-in-effect`.
- `next dev` re-appends the `<!-- BEGIN:nextjs-agent-rules -->` block to this file. Commit it with your work rather than stripping it — it just regenerates.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
