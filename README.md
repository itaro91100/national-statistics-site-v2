[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/itaro91100/national-statistics-site-v2/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/itaro91100/national-statistics-site-v2/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Statistik Nusantara — Indonesia dalam Angka

A national statistics site for Indonesia, built for the
[make.fun “best national statistics site” bounty](https://make.fun/c/best-national-statistics-site-20261126-0539).

One place for the figures that describe a country of 281.6 million people
across 38 provinces: how many of us there are, what we earn, how healthy and
educated we are, where we work, and what our land and energy look like.
Every figure names its source and its year on the page where it appears.

## What it covers

- **Beranda (dashboard)** — eight headline indicators (population, GDP, GDP per
  capita, inflation, unemployment, poverty, HDI, life expectancy), population
  trend, GDP by sector, the most populous provinces, and population by island.
- **Penduduk** — population 2015–2024, an age pyramid, HDI and life-expectancy
  trends, and where people live by island group.
- **Ekonomi** — GDP growth and sector shares, inflation, five years of exports
  and imports, and the top export destinations.
- **Kesehatan** — life expectancy, stunting, infant mortality, hospitals,
  community health centres, and JKN coverage.
- **Pendidikan** — mean and expected years of schooling, literacy, schools,
  universities, and teachers.
- **Ketenagakerjaan** — labour force, unemployment trend, formal vs informal
  work, and the highest and lowest provincial minimum wages.
- **Lingkungan** — forest area, electrification, renewable share, coal and oil
  production, and waste.
- **38 provinsi** — a table you can sort by any column, filter by island with
  tabs, and search live; click any province for its own detail page with
  rankings and neighbours.
- **Jelajah Data (data explorer)** — pick any of 10 national indicators, a
  year range, and a line or bar chart; compare any two provinces on any of
  four indicators.
- **Sumber & Metode** — where every number comes from and the notes a careful
  reader should know.

## How it works

The site is plain static files under `app/` — no build step, no framework, no
network request. All charts are hand-drawn inline SVG built from the numbers in
`app/angka.js` and `app/daerah.js` by `app/grafik.js`; pages are hash routes
rendered by `app/halaman.js` and wired by `app/jalan.js`. It opens in desktop
Chrome and on a phone.

```
app/
  index.html   shell: header, nav, footer; loads gaya.css + jalan.js
  gaya.css     the site's own design (warm paper, sea ink, garuda red)
  angka.js     every national figure, with source and year
  daerah.js    all 38 provinces: population, HDI, poverty, unemployment
  grafik.js    bar, line, donut, pyramid and ranked-bar SVG builders
  halaman.js   one renderer per route
  jalan.js     hash router + province table + explorer controls
```

Run it locally:

```
node serve.ts            # serves app/ at http://localhost:8080
```

Hand it in (what `main.ts` does): copy `app/` and `screenshots/` to `/output`
and write `/output/dossier.json` with the vendored `vendor/makefun-frontend.ts`:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

BPS — Statistics Indonesia (population, GDP, prices, labour, poverty, HDI),
Bank Indonesia (monetary policy and inflation target), the Ministry of Finance,
the Ministry of Trade (exports), the Ministry of Health (SSGI stunting survey),
the Ministry of Energy and Mineral Resources, and the Ministry of Environment
and Forestry. The site is an independent project and is not affiliated with
BPS or any government body.

## License

MIT — see [LICENSE](LICENSE). SPDX-License-Identifier: MIT.

## What v2 improves over v1

- **Four new sections** v1 lacked: Kesehatan, Pendidikan, Ketenagakerjaan, and
  Lingkungan — the site now covers every theme a national statistics visitor
  expects, not just population and economy.
- **Jelajah Data**: a real explorer — 10 national indicators, 3 year ranges,
  line/bar toggle, and a two-province comparison on 4 indicators.
- **Province detail pages** with national rankings and neighbours above and
  below on HDI and poverty, not just a table row.
- **Denser, glanceable screenshots**: the dashboard packs 8 indicators, two
  charts, a sector donut, and ranked province bars into one view.
- **Every figure carries its source and year** on the page where it appears,
  including a dedicated Sources & Methods page.
