import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEMO_INPUT, calculateNegativeGearing, formatAud } from "../src/index.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.resolve(__dirname, "../bin/cli.mjs");
const propPath = path.resolve(__dirname, "../examples/property.json");

test("models negative pre-tax cashflow and positive tax refund on demo property", () => {
  const res = calculateNegativeGearing(DEMO_INPUT);
  assert.equal(res.currency, "AUD");
  assert.equal(res.loan, 680000);
  assert.ok(res.preTaxCashflow < 0);
  assert.ok(res.taxImpact > 0);
  assert.ok(res.postTaxCashflow > res.preTaxCashflow);
});

test("applies 50% CGT discount and Div 43 cost base adjustment over 5 years", () => {
  const res = calculateNegativeGearing(DEMO_INPUT);
  assert.equal(res.exit5yr.costBase, 850000 - 9500 * 0.5 * 5);
  assert.equal(res.exit5yr.taxableGain, Math.round(res.exit5yr.grossGain * 0.5));
  assert.ok(res.exit5yr.cgtPayable > 0);
});

test("effective marginal rate includes 2% Medicare Levy", () => {
  const res = calculateNegativeGearing({ ...DEMO_INPUT, bracket: 45 });
  assert.equal(res.effectiveMarginalRatePct, 47);
});

test("formatAud formats strict AUD prefix without currency symbols", () => {
  assert.equal(formatAud(850000), "AUD 850,000");
  assert.equal(formatAud(-9250), "-AUD 9,250");
});

test("CLI --demo --json and --in fixture execute cleanly", () => {
  const out = execFileSync(process.execPath, [cliPath, "--demo", "--json"], { encoding: "utf8" });
  const parsed = JSON.parse(out);
  assert.equal(parsed.tool, "australia-negative-gearing-cli");
  assert.ok(parsed.formatted.postTaxCashflow.includes("AUD "));

  const fileOut = execFileSync(process.execPath, [cliPath, "--in", propPath, "--json"], { encoding: "utf8" });
  const fileParsed = JSON.parse(fileOut);
  assert.equal(fileParsed.loan, 600000);
});
