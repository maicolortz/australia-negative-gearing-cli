/**
 * Offline Australia negative gearing & 5-year 50% CGT discount estimator (AUD).
 * Uses Stage 3 tax bracket + 2% Medicare Levy (illustrative only — not tax advice).
 * Strictly formats all Australian currency values as "AUD ".
 */

export function formatAud(amount) {
  const v = Math.round(Number(amount) || 0);
  const sign = v < 0 ? "-" : "";
  return `${sign}AUD ${Math.abs(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function calculateNegativeGearing(inputs) {
  const price = Math.max(0, Number(inputs.price) || 0);
  const lvrPct = Math.min(100, Math.max(0, Number(inputs.lvr) || 0));
  const ratePct = Math.max(0, Number(inputs.rate) || 0);
  const weeklyRent = Math.max(0, Number(inputs.rent) || 0);
  const mgmtPct = Math.max(0, Number(inputs.mgmt) || 0);
  const holding = Math.max(0, Number(inputs.holding) || 0);
  const depr = Math.max(0, Number(inputs.depr) || 0);
  const bracketPct = Math.max(0, Number(inputs.bracket) || 0);
  const growthPct = Number.isFinite(Number(inputs.growth)) ? Number(inputs.growth) : 0;

  const effectiveMarginalRate = (bracketPct + 2) / 100; // Stage 3 bracket + 2% Medicare Levy
  const loan = price * (lvrPct / 100);
  const annualRent = weeklyRent * 52;
  const interest = loan * (ratePct / 100);
  const mgmtFee = annualRent * (mgmtPct / 100);
  const cashExpenses = interest + mgmtFee + holding;
  const preTaxCashflow = annualRent - cashExpenses;
  const taxableResult = preTaxCashflow - depr;
  const taxImpact = -taxableResult * effectiveMarginalRate;
  const postTaxCashflow = preTaxCashflow + taxImpact;

  // 5-year exit and 50% CGT discount
  const futureValue = price * (1 + growthPct / 100) ** 5;
  const sellingCosts = futureValue * 0.025;
  const div43CostBaseAdj = depr * 0.5 * 5;
  const costBase = Math.max(0, price - div43CostBaseAdj);
  const grossGain = Math.max(0, futureValue - sellingCosts - costBase);
  const taxableGain = grossGain * 0.5;
  const cgtPayable = taxableGain * effectiveMarginalRate;
  const netWealthChange5yr = (futureValue - sellingCosts - price) - cgtPayable + postTaxCashflow * 5;
  const grossYieldPct = price > 0 ? Number(((annualRent / price) * 100).toFixed(2)) : 0;

  return {
    tool: "australia-negative-gearing-cli",
    version: "1.0.0",
    currency: "AUD",
    inputs: { price, lvrPct, ratePct, weeklyRent, mgmtPct, holding, depr, bracketPct, growthPct },
    effectiveMarginalRatePct: Number((effectiveMarginalRate * 100).toFixed(1)),
    loan: Math.round(loan),
    annualRent: Math.round(annualRent),
    interest: Math.round(interest),
    mgmtFee: Math.round(mgmtFee),
    holding: Math.round(holding),
    cashExpenses: Math.round(cashExpenses),
    depr: Math.round(depr),
    grossYieldPct,
    preTaxCashflow: Math.round(preTaxCashflow),
    taxableResult: Math.round(taxableResult),
    taxImpact: Math.round(taxImpact),
    postTaxCashflow: Math.round(postTaxCashflow),
    postTaxWeekly: Math.round(postTaxCashflow / 52),
    exit5yr: {
      futureValue: Math.round(futureValue),
      sellingCosts: Math.round(sellingCosts),
      costBase: Math.round(costBase),
      grossGain: Math.round(grossGain),
      taxableGain: Math.round(taxableGain),
      cgtPayable: Math.round(cgtPayable),
      netWealthChange: Math.round(netWealthChange5yr),
    },
    formatted: {
      annualRent: formatAud(annualRent),
      preTaxCashflow: formatAud(preTaxCashflow),
      taxImpact: formatAud(taxImpact),
      postTaxCashflow: formatAud(postTaxCashflow),
      postTaxWeekly: formatAud(postTaxCashflow / 52),
      futureValue: formatAud(futureValue),
      cgtPayable: formatAud(cgtPayable),
      netWealthChange: formatAud(netWealthChange5yr),
    },
  };
}

export const DEMO_INPUT = {
  price: 850000,
  lvr: 80,
  rate: 6.35,
  rent: 760,
  mgmt: 7.5,
  holding: 5400,
  depr: 9500,
  bracket: 37,
  growth: 5.5,
};
