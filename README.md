# australia-negative-gearing-cli

![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js >=18](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)
![Dependencies: 0](https://img.shields.io/badge/dependencies-0-informational.svg)
![Network: Offline](https://img.shields.io/badge/network-offline%20local-black.svg)

Zero-dependency Node.js (ESM) CLI modeling Australian investment property negative gearing cashflow (interest-only loan, management fees, holding costs, Div 40/43 non-cash depreciation, Stage 3 bracket + `2%` Medicare Levy) plus an illustrative 5-year exit with the `50%` CGT discount. All Australian currency outputs strictly use `AUD `. Illustrative modeling only — not formal tax or financial advice.

- **Interactive Browser Tool (`$0.00 USD`):** [Australia Negative Gearing & 50% CGT Discount Calculator (AUD)](https://tools.universomaoai.com/tools/australia-negative-gearing-calc/)

## Quickstart

```bash
git clone https://github.com/maicolortz/australia-negative-gearing-cli.git
cd australia-negative-gearing-cli
node --test

# Run synthetic AUD 850,000 investment property scenario
node bin/cli.mjs --demo

# JSON report output
node bin/cli.mjs --demo --json

# Evaluate a custom local property fixture
node bin/cli.mjs --in examples/property.json
```

## Worked Output (`node bin/cli.mjs --demo`)

| Line Item | Amount (`AUD`) | Notes |
| :--- | ---: | :--- |
| Purchase price / Loan | `AUD 850,000` / `AUD 680,000` | `80%` LVR @ `6.35%` p.a. IO |
| Gross annual rent | `AUD 39,520` | `AUD 760`/wk (`4.65%` gross yield) |
| Cash expenses | `AUD 51,544` | Interest `AUD 43,180`, mgmt `AUD 2,964`, holding `AUD 5,400` |
| Pre-tax annual cashflow | `-AUD 12,024` | Negatively geared before tax |
| Tax offset (`39%` incl. Medicare) | `+AUD 8,394` | Includes `AUD 9,500` Div 40/43 depreciation |
| Post-tax annual cashflow | `-AUD 3,630` | `-AUD 70`/wk after tax offset |
| 5-yr value / Est. CGT (`50%` disc.) | `AUD 1,110,916` / `AUD 50,094` | `5.5%` p.a. growth · 5-yr net wealth change `AUD 164,901` |

## Browser Tool & Offline Pack (Explicit USD)

| Edition | Pricing (One-Time USD) | Included Capabilities |
| :--- | :--- | :--- |
| **MIT Open-Source CLI (`this repo`)** | `$0.00 USD` | Offline cashflow, depreciation, and 5-yr 50% CGT model (`AUD`) |
| **Local Browser Tool** | `$0.00 USD` | Interactive negative gearing and CGT exit estimator |
| **Australia Property Offline Pack** | `$39.00 USD` | Standalone offline HTML calculator, depreciation worksheet, and CGT checklist |

- Open the browser tool or review the Offline Pack: [https://tools.universomaoai.com/tools/australia-negative-gearing-calc/](https://tools.universomaoai.com/tools/australia-negative-gearing-calc/)

## License

MIT License. See [LICENSE](./LICENSE).
