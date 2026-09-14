export type ScreenId =
  | "landing"
  | "onboarding"
  | "input_hub"
  | "ledger_upload"
  | "ocr_verify"
  | "financial_health"
  | "schemes"
  | "ai_advisor"
  | "bank_report"
  | "loan_prepare";

export type BusinessType =
  | "Kirana / General Store"
  | "Street Vendor"
  | "Artisan / Handicraft"
  | "Dairy"
  | "Tailoring"
  | "Small Manufacturing"
  | "Food Business"
  | "Other";

export interface BusinessProfile {
  name: string;
  businessName: string;
  businessType: BusinessType;
  villageCity: string;
  state: string;
  yearsInBusiness: number;
  monthlySales: number;
  monthlyExpenses: number;
  existingLoan: number;
  monthlyLoanRepayment: number;
  employees: number;
  loanRequirement?: number;
  loanPurpose?: string;
}

export interface LedgerEntry {
  id: string;
  date: string;
  description: string;
  income: number;
  expense: number;
  category: "Sales" | "Purchases" | "Expenses" | "Loan Repayment" | "Other Income" | "Other Expense";
  confidence: number; // 0.0 to 1.0
  lowConfidenceFlag?: boolean;
  userVerified?: boolean;
}

export interface FinancialSnapshot {
  revenue: number;
  expenses: number;
  grossProfit: number;
  grossMargin: number; // percentage
  cashFlow: number;
  debtService: number;
  existingLoan: number;
  existingDebt: number;
  dscr: number;
  workingCapitalNeed: number;
  creditReadinessScore: number; // 0 to 100
  readinessCategory: "Strong" | "Good" | "Needs Improvement" | "Needs Attention";
  metricExplanations: Record<string, { technical: string; simple: string; whyItMatters: string }>;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  ministry?: string;
  description?: string;
  targetBeneficiary?: string;
  matchScore: number; // 0 to 100
  matchSuitability: "Highly suitable" | "Potentially suitable" | "Consider with conditions";
  whyMatches: string[];
  whySuitable: string[];
  maxLoan: string;
  maxLoanAmount: string;
  interestRateOrSubsidy: string;
  collateral: string;
  keyBenefits: string[];
  eligibilityCriteria?: string;
  eligibilityConsiderations: string[];
  requiredDocuments: string[];
  officialPortalUrl: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  actionableSteps?: string[];
  timestamp: string;
}

export interface AdvisorMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  actionSteps?: string[];
  timestamp: string;
  source?: "gemini" | "deterministic_advisory" | "fallback";
}
