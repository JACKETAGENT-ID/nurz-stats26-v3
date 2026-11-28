# ASEAN Statistics Hub

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/nurz-stats26-v3/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/nurz-stats26-v3/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site comparing the ten nations of ASEAN — population, GDP,
GDP per capita, life expectancy, literacy, internet use, unemployment and the
Human Development Index — with real figures, each carrying its source and year.

## What it does

- **Home** — ASEAN totals, population and GDP bar charts for all ten nations, and a card for every country.
- **Country pages** — one page per nation, reached by clicking its card: key statistics table with its ASEAN rank on every indicator, share-of-ASEAN donuts for population and GDP, a population chart with the country highlighted, and one-click comparisons.
- **Compare tool** — pick any two countries; a side-by-side table marks the stronger value on each indicator, plus a GDP-per-capita chart for the whole region.
- **Rankings** — every indicator ranked 1–10 across all ten nations.
- **Sources & methods** — the source and year of every indicator, and how the figures are rounded and ranked.

## Data

World Bank World Development Indicators and IMF World Economic Outlook, 2024
(literacy and internet use: latest available year, 2022–2024). Figures are
rounded for display; ranks are computed from unrounded values. Full details on
the site's Sources page.

## Run it

Serve `app/` with any static server and open `index.html`, for example:

```
node serve.ts   # from the kit's starter, or: npx serve app
```

No build step, no network requests — every file the site loads is under `app/`.
