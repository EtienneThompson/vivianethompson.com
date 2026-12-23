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

## Extra mortgage payment analysis

Question #12 has a "Try it with your numbers" button that opens an interactive
calculator at `/extra-mortgage-payment/`. It is a second Vite page:

- [`extra-mortgage-payment/index.html`](extra-mortgage-payment/index.html): the page markup
- [`src/extra-payment/calculator.ts`](src/extra-payment/calculator.ts): the math and charts
- [`src/extra-payment/main.tsx`](src/extra-payment/main.tsx): loads the font and styles,
  and renders the shared header and footer

The mortgage math reproduces the "Extra Payment" spreadsheet: five scenarios from
no extra payment up to the maximum, a schedule that starts today and steps 30.42
days a month, and a final month that counts a full payment. The investing chart
compares investing the extra against paying off early and then investing, at a
steady return compounded monthly.

## RMD calculator

Question #1 has a "Calculate my RMD" button that opens the RMD calculator at
`/rmd-calculator/`, a third Vite page built from the calculator delivered as
`rmd-calculator.zip`:

- [`rmd-calculator/index.html`](rmd-calculator/index.html): the page, with the
  calculator's markup as delivered
- [`src/rmd/calculator.js`](src/rmd/calculator.js): the calculator's script, unchanged
  (IRS Publication 590-B Tables I, II and III are built in)
- [`src/rmd/rmd.css`](src/rmd/rmd.css): restyles it with the site tokens
- [`src/rmd/main.tsx`](src/rmd/main.tsx): loads the styles and script, and renders the
  shared header and footer
- [`public/rmd-calculator/table-ii.pdf`](public/rmd-calculator/table-ii.pdf): the Joint
  Life table the page links to

To update the calculator from a new delivery, copy its markup into the page and
its `<script>` into `calculator.js`.

To link a question to a page like these, give it an `action` in
[`src/content.tsx`](src/content.tsx).

## Deploying

Run `npm run build` and upload the contents of `dist/` to the web host (including
the `extra-mortgage-payment/` and `rmd-calculator/` folders). `dist/`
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
