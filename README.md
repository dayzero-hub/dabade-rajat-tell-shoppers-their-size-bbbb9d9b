# Myntra · Fit advisor (DZ0 simulation)

This repository was made for you from the DZ0 template. It is a starting point, not the answer.

## What is here

| Path | What it is for |
|---|---|
| `data/myntra-sample-size-charts.csv` | The Myntra Sample Size Charts. Some rows are in inches, some are broken, on purpose (ticket 1). |
| `data/myntra-sample-returns.csv` | The Myntra Sample Returns — 60 returns to tie back to the chart rows (ticket 1). |
| `lib/data.ts` | Reads the CSVs. Your code goes in `lib/charts.ts` and `lib/fit.ts`: `sizesFor` and `sizeFor` (ticket 1). |
| `tests/` | An example test so `npm test` runs. Your tests go beside it (ticket 1). |
| `docs/` | `docs/chart-rules.md` goes here (ticket 1). |
| `app/api/fit/route.ts` | The fit route: a free OpenRouter model calling `sizeFor` (ticket 2). A stub for now. |
| `app/page.tsx` | The product page with the fit advisor. Build it from the Figma design (ticket 3). |
| `.github/workflows/ci.yml` | Runs `npm ci`, `npm test` and `npm run build` on every pull request. |
| `.env.example` | The one setting you need: `OPENROUTER_API_KEY`. |

## Run it

1. `npm install`
2. Get a free key at [openrouter.ai/keys](https://openrouter.ai/keys). Copy `.env.example` to `.env.local` and paste the key there. Never commit `.env.local`.
3. `npm run dev` and open http://localhost:3000.

The model is OpenRouter's free router, `openrouter/free`, called through the Vercel AI SDK (`ai` + `@openrouter/ai-sdk-provider`). It costs nothing; free models have a daily limit, so your app should say so plainly when a call is refused.

## Put it live

Deploy free on [Vercel](https://vercel.com): import this repository, add `OPENROUTER_API_KEY` under Environment Variables, and deploy. The `….vercel.app` link is what you submit on the last ticket.

## Test it

`npm test` runs the tests with Vitest. CI runs the same tests on every pull request, with no key.

## How work is reviewed

One branch and one pull request per ticket, with `Closes #N` in the pull request body (`Closes #1`, `Closes #2`, `Closes #3`). Your pull request is reviewed automatically, and an approved one is merged for you. The last ticket is not a pull request: you submit the live link.
