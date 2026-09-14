import { BusinessProfile, LedgerEntry } from "../types";

export const DEMO_PROFILE: BusinessProfile = {
  name: "Ramesh Kumar",
  businessName: "Ramesh General Store",
  businessType: "Kirana / General Store",
  villageCity: "Karnal Rural",
  state: "Haryana",
  yearsInBusiness: 4,
  monthlySales: 80000,
  monthlyExpenses: 55000,
  existingLoan: 120000,
  monthlyLoanRepayment: 10000,
  employees: 2,
  loanRequirement: 150000,
  loanPurpose: "Wholesale Inventory Expansion & Deep Freezer for Dairy Products",
};

export const DEMO_LEDGER_ENTRIES: LedgerEntry[] = [
  {
    id: "entry-1",
    date: "2026-09-01",
    description: "Daily Kirana Sales (Grains, Sugar, Oil)",
    income: 3400,
    expense: 0,
    category: "Sales",
    confidence: 0.98,
    lowConfidenceFlag: false,
    userVerified: false,
  },
  {
    id: "entry-2",
    date: "2026-09-02",
    description: "Wholesale Mandi Stock Purchase (Wheat, Rice)",
    income: 0,
    expense: 2300,
    category: "Purchases",
    confidence: 0.94,
    lowConfidenceFlag: false,
    userVerified: false,
  },
  {
    id: "entry-3",
    date: "2026-09-03",
    description: "Cash & UPI Counter Sales",
    income: 2950,
    expense: 0,
    category: "Sales",
    confidence: 0.96,
    lowConfidenceFlag: false,
    userVerified: false,
  },
  {
    id: "entry-4",
    date: "2026-09-04",
    description: "Electricity Bill & Transport Freight",
    income: 0,
    expense: 1450,
    category: "Expenses",
    confidence: 0.76, // Low confidence flagged
    lowConfidenceFlag: true,
    userVerified: false,
  },
  {
    id: "entry-5",
    date: "2026-09-05",
    description: "Cooperative Bank Loan Monthly EMI",
    income: 0,
    expense: 1250,
    category: "Loan Repayment",
    confidence: 0.97,
    lowConfidenceFlag: false,
    userVerified: false,
  },
  {
    id: "entry-6",
    date: "2026-09-06",
    description: "Biscuits & FMCG Restock Delivery",
    income: 0,
    expense: 980,
    category: "Purchases",
    confidence: 0.91,
    lowConfidenceFlag: false,
    userVerified: false,
  },
  {
    id: "entry-7",
    date: "2026-09-07",
    description: "Village Haat Sunday Peak Sales",
    income: 4800,
    expense: 0,
    category: "Sales",
    confidence: 0.99,
    lowConfidenceFlag: false,
    userVerified: false,
  },
];

export const DEMO_VOICE_PROMPTS = [
  {
    label: "Sales & Expense (Hinglish)",
    text: "Meri dukaan ki mahine ki bikri lagbhag 80 hazaar hai aur kharcha 55 hazaar.",
    description: "Standard Kirana shop turnover statement",
  },
  {
    label: "Loan & Repayment (Hinglish)",
    text: "Purana loan 1 lakh 20 hazaar hai aur mahine ki EMI 10 hazaar chali jaati hai.",
    description: "Current debt position statement",
  },
  {
    label: "Expansion Goal (Hindi)",
    text: "Mujhe naya deep freezer lene ke liye 1 lakh 50 hazaar rupaye ka loan chahiye.",
    description: "Capital requirement statement",
  },
];

// Sample ledger image helper: generates a realistic handwritten Hindi-English paper bahi-khata ledger SVG
export function getSampleLedgerImageSvg(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420">
    <defs>
      <pattern id="ledger-grid" width="40" height="24" patternUnits="userSpaceOnUse">
        <line x1="0" y1="24" x2="600" y2="24" stroke="#dbeafe" stroke-width="0.8" />
        <line x1="40" y1="0" x2="40" y2="420" stroke="#fee2e2" stroke-width="0.6" stroke-dasharray="2,2" />
      </pattern>
      <filter id="paper-texture" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0.98  0 1 0 0 0.97  0 0 1 0 0.93  0 0 0 0.1 0" />
      </filter>
    </defs>

    <!-- Paper background -->
    <rect width="100%" height="100%" fill="#fefdf8" rx="8" />
    <rect width="100%" height="100%" fill="url(#ledger-grid)" rx="8" />

    <!-- Red Margin Line -->
    <line x1="85" y1="0" x2="85" y2="420" stroke="#ef4444" stroke-width="1.5" />
    <line x1="88" y1="0" x2="88" y2="420" stroke="#ef4444" stroke-width="0.5" />

    <!-- Header Stamp / Title in Hindi -->
    <rect x="180" y="15" width="240" height="35" rx="4" fill="#fef3c7" stroke="#d97706" stroke-dasharray="4,2" />
    <text x="300" y="38" font-family="'Plus Jakarta Sans', sans-serif" font-weight="bold" font-size="16" fill="#92400e" text-anchor="middle">श्री गणेशाय नमः | बही-खाता (Ledger)</text>

    <!-- Column Headers -->
    <text x="35" y="70" font-family="sans-serif" font-size="12" font-weight="bold" fill="#6b7280">दिनांक</text>
    <text x="100" y="70" font-family="sans-serif" font-size="12" font-weight="bold" fill="#6b7280">विवरण (Description)</text>
    <text x="390" y="70" font-family="sans-serif" font-size="12" font-weight="bold" fill="#059669">आवक (Income ₹)</text>
    <text x="500" y="70" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">जावक (Expense ₹)</text>
    <line x1="15" y1="80" x2="585" y2="80" stroke="#374151" stroke-width="1.2" />

    <!-- Handwritten-style Rows -->
    <g font-family="'Rozha One', 'Plus Jakarta Sans', cursive, sans-serif" font-size="14" fill="#1e3a8a">
      <text x="25" y="112">01/09</text>
      <text x="100" y="112">दुकान बिक्री (Daily Counter Cash)</text>
      <text x="410" y="112" fill="#047857" font-weight="bold">3,400</text>
      <text x="525" y="112" fill="#9ca3af">-</text>

      <text x="25" y="148">02/09</text>
      <text x="100" y="148">मंडी से दाल व तेल माल (Wholesale)</text>
      <text x="420" y="148" fill="#9ca3af">-</text>
      <text x="520" y="148" fill="#b91c1c" font-weight="bold">2,300</text>

      <text x="25" y="184">03/09</text>
      <text x="100" y="184">नकद व UPI बिक्री</text>
      <text x="410" y="184" fill="#047857" font-weight="bold">2,950</text>
      <text x="525" y="184" fill="#9ca3af">-</text>

      <!-- Low legibility row with faint ink -->
      <text x="25" y="220" opacity="0.65">04/09</text>
      <text x="100" y="220" opacity="0.65" fill="#475569">बिजली बिल + भाड़ा (Rent/Freight)</text>
      <text x="420" y="220" fill="#9ca3af">-</text>
      <text x="520" y="220" fill="#b91c1c" opacity="0.75" font-weight="bold">1,450?</text>

      <text x="25" y="256">05/09</text>
      <text x="100" y="256">बैंक लोन किस्त (Co-op Bank EMI)</text>
      <text x="420" y="256" fill="#9ca3af">-</text>
      <text x="520" y="256" fill="#b91c1c" font-weight="bold">1,250</text>

      <text x="25" y="292">06/09</text>
      <text x="100" y="292">बिस्कुट व नमकीन पेटी</text>
      <text x="420" y="292" fill="#9ca3af">-</text>
      <text x="525" y="292" fill="#b91c1c" font-weight="bold">980</text>

      <text x="25" y="328">07/09</text>
      <text x="100" y="328">रविवार हाट बिक्री (Village Bazaar)</text>
      <text x="410" y="328" fill="#047857" font-weight="bold">4,800</text>
      <text x="525" y="328" fill="#9ca3af">-</text>
    </g>

    <!-- Footer summary -->
    <line x1="360" y1="350" x2="585" y2="350" stroke="#374151" stroke-width="1" />
    <line x1="360" y1="354" x2="585" y2="354" stroke="#374151" stroke-width="1" />
    <text x="280" y="375" font-family="sans-serif" font-size="13" font-weight="bold" fill="#374151">सप्ताह कुल (Weekly Total):</text>
    <text x="405" y="375" font-family="sans-serif" font-size="14" font-weight="bold" fill="#047857">₹11,150</text>
    <text x="515" y="375" font-family="sans-serif" font-size="14" font-weight="bold" fill="#b91c1c">₹5,980</text>

    <!-- Stamp -->
    <circle cx="510" cy="200" r="34" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3,3" opacity="0.3" />
    <text x="510" y="204" font-family="sans-serif" font-size="9" fill="#2563eb" text-anchor="middle" opacity="0.4" transform="rotate(-15 510 200)">VERIFIED RECORD</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
