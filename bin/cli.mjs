#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { DEMO_INPUT, calculateNegativeGearing, formatAud } from "../src/index.mjs";

function printHelp() {
  console.log(`australia-negative-gearing-cli — Negative Gearing & 50% CGT Discount estimator (AUD)

Usage:
  node bin/cli.mjs --demo [--json]
  node bin/cli.mjs --price <AUD> --rent <AUD/wk> [--lvr <pct>] [--rate <pct>] [--bracket <pct>] [--json]
  node bin/cli.mjs --in <property.json> [--json]
  node bin/cli.mjs --help

Flags:
  --demo              Run synthetic AUD 850,000 investment property scenario
  --price <n>         Purchase price in AUD
  --rent <n>          Weekly gross rent in AUD
  --lvr <pct>         Loan-to-value ratio percent (default: 80)
  --rate <pct>        Annual interest-only loan rate percent (default: 6.25)
  --bracket <pct>     Stage 3 marginal tax bracket excl. Medicare (default: 37)
  --in <path>         Read JSON property scenario file
  --json              Output structured JSON report
  --help              Show this help message
`);
}

function parseArgs(argv) {
  const args = { demo: false, json: false, help: false, inPath: null, price: null, rent: 680, lvr: 80, rate: 6.25, bracket: 37 };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--demo") args.demo = true;
    else if (token === "--json") args.json = true;
    else if (token === "--help" || token === "-h") args.help = true;
    else if (token === "--in" && argv[i + 1]) args.inPath = argv[++i];
    else if (token === "--price" && argv[i + 1]) args.price = Number(argv[++i]);
    else if (token === "--rent" && argv[i + 1]) args.rent = Number(argv[++i]);
    else if (token === "--lvr" && argv[i + 1]) args.lvr = Number(argv[++i]);
    else if (token === "--rate" && argv[i + 1]) args.rate = Number(argv[++i]);
    else if (token === "--bracket" && argv[i + 1]) args.bracket = Number(argv[++i]);
    else throw new Error(`Unknown flag: ${token}`);
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || (!args.demo && !args.inPath && args.price === null)) {
    printHelp();
    return;
  }

  const input = args.demo
    ? DEMO_INPUT
    : args.inPath
      ? JSON.parse(fs.readFileSync(path.resolve(args.inPath), "utf8"))
      : { price: args.price, rent: args.rent, lvr: args.lvr, rate: args.rate, mgmt: 7.5, holding: 4800, depr: 8500, bracket: args.bracket, growth: 5.0 };

  const r = calculateNegativeGearing(input);
  if (args.json) {
    console.log(JSON.stringify(r, null, 2));
    return;
  }

  console.log("australia-negative-gearing-cli — Cashflow & 5-Yr CGT Report (AUD)");
  console.log("-----------------------------------------------------------------");
  console.log(`Purchase / Loan      : ${formatAud(r.inputs.price)} / ${formatAud(r.loan)} (${r.inputs.lvrPct}% LVR)`);
  console.log(`Gross Annual Rent    : ${r.formatted.annualRent} (gross yield ${r.grossYieldPct}%)`);
  console.log(`Cash Expenses        : ${formatAud(r.cashExpenses)} (interest ${formatAud(r.interest)}, mgmt ${formatAud(r.mgmtFee)}, holding ${formatAud(r.holding)})`);
  console.log(`Pre-Tax Cashflow     : ${r.formatted.preTaxCashflow}`);
  console.log(`Tax Offset (${r.effectiveMarginalRatePct}%)  : ${r.taxImpact >= 0 ? "+" : ""}${r.formatted.taxImpact} (incl. ${formatAud(r.depr)} depreciation)`);
  console.log(`Post-Tax Cashflow    : ${r.formatted.postTaxCashflow} (${r.formatted.postTaxWeekly}/wk)`);
  console.log(`5-Yr Projected Value : ${r.formatted.futureValue} (${r.inputs.growthPct}% p.a.)`);
  console.log(`Est. CGT (50% disc.) : ${r.formatted.cgtPayable}`);
  console.log(`5-Yr Net Wealth Δ    : ${r.formatted.netWealthChange}`);
  console.log("");
  console.log("Illustrative model only (not tax advice). Browser tool:");
  console.log("https://tools.universomaoai.com/tools/australia-negative-gearing-calc/ ($0.00 USD)");
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
