# Contributing

## Code

- Comments are rare and one line long. Write them only when the code cannot say it.
- Docstrings are one line and say what the function does.
- No em dashes anywhere: code, comments, copy or docs.
- Pull repeated logic into a helper in `src/lib`, but only when it makes the calling code easier to read.
- Content (services, projects, partners, FAQs) lives in `src/content` as typed data. Components render it and
  hold no copy of their own beyond headings.
- Styling uses the tokens in `src/app/globals.css`. Do not add raw hex values or Tailwind's default palette
  (`zinc`, `slate`, `indigo` and so on) in components. See [DESIGN.md](DESIGN.md).

## Pull requests

- One phase or one concern per pull request. Branch from `main`.
- CI runs lint, type checks, a production build and screenshots of every route at desktop and mobile width.
  Download the `screenshots` artifact from the run to review the pages.
- The site is one page. Add a new section to `src/app/page.tsx` with an `id`, and add it to `site.nav` if it
  should be in the menu. Add any new route to the list in `scripts/screenshots.mjs`.
