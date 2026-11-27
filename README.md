# Friday Ledger — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Scynun/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Scynun/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday and Cyber Monday deal finder: 21 real deals, each with its product, store, store link, sale price, usual price, discount and the time its price was checked — plus an honest verdict on every deal (NEW LOW, REAL DEAL, ROUTINE or TRAP). Search and filters by category, store and discount all work; the site runs as plain static files with zero network requests, on desktop and on a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or just open `app/index.html` directly. Deals live in `app/data.js`; every price was read on 27 Nov 2026 in a deals source that names the store, or on the store's own product page. Prices move fast on Black Friday — always check the price at the store before you buy.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
