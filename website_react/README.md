# vivianethompson.com — React site

A single-page React site (Vite + TypeScript) for "Personal Finance Questions Answered".

This is separate from the original Vue site in [`../website`](../website); the two
codebases are independent.

## Setup

Requires Node 22 (see `.nvmrc`):

```sh
nvm use
npm install
```

## Commands

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Dev server with hot reload at http://localhost:7070 |
| `npm run build`     | Type-checks and builds the production site into `dist/` |
| `npm run preview`   | Serves the built `dist/` folder locally           |
| `npm run typecheck` | Type-checks only                                 |

## Editing content

All of the copy (questions, true stories, fees, contact email) lives in
[`src/content.tsx`](src/content.tsx). Most wording changes only touch that file.

## Deploying

Run `npm run build` and upload the contents of `dist/` to the web host. `dist/`
includes an `.htaccess` that sends any old URL from the previous site (e.g.
`/about`, `/services/...`) to the home page.

## Design notes

- **Concept: the ledger book.** Deep green cloth covers at the front (header
  and hero) and back (contact and footer), ruled white pages between them, and
  tinted bands for the two true stories. The questions and fees use a ledger
  layout: a narrow heading column that stays in view beside a wide content
  column.
- **The standout is the RMD worksheet**: green columnar ledger paper lying on
  the desk, with red-pen corrections, a red line drawn through Vanguard's figure
  (the page's only animation; it is skipped when reduced motion is on), and the
  total double-underlined, as accountants mark one. Use the ledger paper only
  there.
- **Ink colors come from the design doc.** Blue for the first true story, red
  for the RMD story (both darkened slightly for contrast). The gray boxes with
  green borders around the disclaimers use the doc's exact colors.
- **Type: Atkinson Hyperlegible Next**, designed for low-vision readers. Body
  text is 19px. The slashed zero is part of the font: it keeps 0 and O apart.
- **The questions are numbered** because the stories refer to them by number
  ("see question #6"). Keep that reference in sync if the list changes.
