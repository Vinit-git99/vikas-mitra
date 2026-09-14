import { BusinessProfile, FinancialSnapshot, LedgerEntry } from "../types";

/**
 * Deterministic Financial Calculation Engine for Vikas Mitra
 * Pure JavaScript - strictly NO LLM arithmetic
 */

export function calculateFinancialSnapshot(
  profile: BusinessProfile,
  entries: LedgerEntry[] = []
): FinancialSnapshot {
  // If user has confirmed ledger entries, compute from entries; otherwise rely on profile declarations
  const confirmedEntries = entries.filter((e) => e.userVerified !== false);

  let revenue = profile.monthlySales || 0;
  let expenses = profile.monthlyExpenses || 0;
  let debtService = profile.monthlyLoanRepayment || 0;
  const existingLoan = profile.existingLoan || 0;

  if (confirmedEntries.length > 0) {
    const entryRevenue = confirmedEntries
      .filter((e) => e.category === "Sales" || e.category === "Other Income")
      .reduce((acc, curr) => acc + (curr.income || 0), 0);

    const entryExpenses = confirmedEntries
      .filter((e) => e.category === "Purchases" || e.category === "Expenses" || e.category === "Other Expense")
      .reduce((acc, curr) => acc + (curr.expense || 0), 0);

    const entryDebt = confirmedEntries
      .filter((e) => e.category === "Loan Repayment")
      .reduce((acc, curr) => acc + (curr.expense || 0), 0);

    // If entries represent a sample period (e.g. 7 days), project to monthly scale if significantly less than monthly
    if (entryRevenue > 0 && entryRevenue < revenue * 0.4 && confirmedEntries.length <= 10) {
      // Keep declared monthly scale for high-level macro view, or calibrate
      revenue = profile.monthlySales || entryRevenue * 4;
      expenses = profile.monthlyExpenses || entryExpenses * 4;
      debtService = profile.monthlyLoanRepayment || entryDebt * 4;
    } else if (entryRevenue > 0) {
      revenue = entryRevenue;
      expenses = entryExpenses;
      if (entryDebt > 0) debtService = entryDebt;
    }
  }

  // Fallback defaults if 0
  if (revenue <= 0) revenue = 80000;
  if (expenses <= 0) expenses = 55000;
  if (debtService <= 0 && profile.monthlyLoanRepayment > 0) debtService = profile.monthlyLoanRepayment;

  // 1. Gross Profit = Revenue - Direct Costs / Operating Expenses
  const grossProfit = Math.max(0, revenue - expenses);

  // 2. Gross Margin = (Gross Profit / Revenue) * 100
  const grossMargin = revenue > 0 ? (grossProfit / revenue) * 100 : 0;

  // 3. Monthly Net Cash Flow = Gross Profit - Debt Service
  const cashFlow = grossProfit - debtService;

  // 4. Debt Service Coverage Ratio (DSCR) = Cash Available for Debt Service / Debt Service
  // Cash Available for Debt Service is the operating gross profit before loan EMI
  let dscr = 0;
  if (debtService > 0) {
    dscr = Number((grossProfit / debtService).toFixed(2));
  } else {
    // If no existing debt service, ratio is essentially 10 (prime/zero debt burden)
    dscr = grossProfit > 0 ? 5.0 : 1.0;
  }

  // 5. Working Capital Requirement
  // Standard operating cycle for rural retail/artisan: ~25 days of inventory & operational cash buffer
  const dailyOperatingCost = expenses / 30;
  const workingCapitalNeed = Math.round(dailyOperatingCost * 25);

  // 6. Credit Readiness Score (0 - 100)
  // Transparent, deterministic rubric:
  // - Margin Health (max 25 pts): 30%+ gets 25, 20-30% gets 20, 10-20% gets 15, <10% gets 5
  let score = 0;
  if (grossMargin >= 30) score += 25;
  else if (grossMargin >= 20) score += 20;
  else if (grossMargin >= 10) score += 14;
  else score += 5;

  // - DSCR Health (max 30 pts):
  //   DSCR >= 2.0 -> 30 pts
  //   DSCR 1.5 - 1.99 -> 25 pts (Bank benchmark is 1.5x)
  //   DSCR 1.25 - 1.49 -> 18 pts
  //   DSCR 1.0 - 1.24 -> 10 pts
  //   DSCR < 1.0 -> 3 pts
  if (dscr >= 2.0) score += 30;
  else if (dscr >= 1.5) score += 25;
  else if (dscr >= 1.25) score += 18;
  else if (dscr >= 1.0) score += 10;
  else score += 3;

  // - Net Cash Flow Buffer (max 20 pts):
  //   Cash flow covers at least 15% of monthly revenue
  const cashFlowRatio = revenue > 0 ? cashFlow / revenue : 0;
  if (cashFlowRatio >= 0.2) score += 20;
  else if (cashFlowRatio >= 0.1) score += 15;
  else if (cashFlow > 0) score += 10;
  else score += 0;

  // - Business Stability / Vintage (max 15 pts):
  const years = profile.yearsInBusiness || 2;
  if (years >= 3) score += 15;
  else if (years >= 1) score += 10;
  else score += 5;

  // - Ledger Record Discipline (max 10 pts):
  if (confirmedEntries.length >= 5) score += 10;
  else if (confirmedEntries.length > 0) score += 7;
  else score += 5;

  score = Math.min(100, Math.max(0, score));

  // Determine Category
  let readinessCategory: "Strong" | "Good" | "Needs Improvement" | "Needs Attention";
  if (score >= 80) readinessCategory = "Strong";
  else if (score >= 60) readinessCategory = "Good";
  else if (score >= 40) readinessCategory = "Needs Improvement";
  else readinessCategory = "Needs Attention";

  const metricExplanations = {
    revenue: {
      technical: "Total Monthly Revenue / Turnover",
      simple: "Total money coming into your shop from all sales and customer transactions this month.",
      whyItMatters: "Banks check your sales volume to verify that customers regularly visit your business.",
    },
    expenses: {
      technical: "Direct Operational & Inventory Costs",
      simple: "Total money spent to buy stock (Aata, dal, goods), shop rent, transport, and electricity.",
      whyItMatters: "Lowering unnecessary expenses directly increases the profit you take home.",
    },
    grossProfit: {
      technical: "Operating Gross Profit",
      simple: "The actual money left over after paying for stock and direct shop running costs.",
      whyItMatters: "This is your business's core earning power before paying personal expenses and loan installments.",
    },
    grossMargin: {
      technical: "Gross Margin Percentage",
      simple: "This shows how much money remains from sales after direct business costs.",
      whyItMatters: "A healthy margin (above 25%) means your pricing is sustainable and you are not selling at a loss.",
    },
    cashFlow: {
      technical: "Net Monthly Cash Flow",
      simple: "Cash remaining in your bank or locker after paying all shop expenses and existing loan EMI.",
      whyItMatters: "Positive cash flow gives you breathing room for family needs and future stock purchases.",
    },
    dscr: {
      technical: "Debt Service Coverage Ratio (DSCR)",
      simple: "This tells you whether your business generates enough money to comfortably repay your loan.",
      whyItMatters: "Banks require a DSCR of 1.5x or higher. A higher number means you can easily afford repayments without stress.",
    },
    workingCapitalNeed: {
      technical: "Working Capital Requirement",
      simple: "This is the money your business may need to keep daily operations running.",
      whyItMatters: "Having 20-30 days of working capital ensures your shelves never go empty during busy seasons.",
    },
    creditReadiness: {
      technical: "Vikas Mitra Credit Readiness Score",
      simple: "An indicative 0 to 100 rating showing how prepared your business is to approach a bank or government scheme.",
      whyItMatters: "A score above 60 puts you in a favorable position for subsidized government credit schemes like PM Mudra Yojana.",
    },
  };

  return {
    revenue,
    expenses,
    grossProfit,
    grossMargin,
    cashFlow,
    debtService,
    existingLoan,
    existingDebt: existingLoan,
    dscr,
    workingCapitalNeed,
    creditReadinessScore: score,
    readinessCategory,
    metricExplanations,
  };
}

/**
 * Format currency into standard Indian Rupee notation (e.g. ₹80,000)
 */
export function formatINR(amount: number): string {
  if (isNaN(amount) || amount === null || amount === undefined) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
