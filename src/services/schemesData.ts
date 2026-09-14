import { BusinessProfile, FinancialSnapshot, GovernmentScheme } from "../types";

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: "pm-mudra",
    name: "Pradhan Mantri Mudra Yojana (PMMY)",
    shortName: "PM Mudra Yojana",
    category: "Micro-Enterprise Credit",
    tagline: "Collateral-free institutional loans for non-corporate micro and small enterprises",
    ministry: "Ministry of Finance",
    description: "Flagship scheme providing collateral-free institutional credit up to ₹10 Lakhs to micro/small retail, service, and trading businesses.",
    targetBeneficiary: "Kirana shops, small retail stores, artisans, traders",
    matchScore: 92,
    matchSuitability: "Highly suitable",
    whyMatches: [
      "Micro-enterprise profile (Kirana / Retail / Service)",
      "Business turnover aligns with Kishore category (₹50,000 to ₹5,00,000)",
      "Collateral-free credit up to ₹10 Lakhs with low processing fees",
      "Healthy Debt Service Coverage Ratio (DSCR > 1.5x)",
    ],
    whySuitable: [
      "Micro-enterprise profile (Kirana / Retail / Service)",
      "Business turnover aligns with Kishore category (₹50,000 to ₹5,00,000)",
      "Collateral-free credit up to ₹10 Lakhs with low processing fees",
      "Healthy Debt Service Coverage Ratio (DSCR > 1.5x)",
    ],
    maxLoan: "Up to ₹10,00,000 (Shishu: ₹50K, Kishore: ₹50K-₹5L, Tarun: ₹5L-₹10L)",
    maxLoanAmount: "Up to ₹5,00,000 (Kishore Tranche)",
    interestRateOrSubsidy: "Interest rates set by lending bank (approx. 8.5% - 11.5% p.a.)",
    collateral: "No collateral security required (backed by CGFMU guarantee)",
    keyBenefits: [
      "Zero collateral or third-party guarantee required",
      "Mudra Card (RuPay debit card) provides overdraft/working capital flexibility",
      "Available across all Public Sector Banks, RRBs, and Microfinance Institutions",
      "Flexible repayment period of 36 to 60 months",
    ],
    eligibilityCriteria: "Non-corporate micro enterprises in trading, manufacturing, or service with valid local trading premises.",
    eligibilityConsiderations: [
      "Non-corporate small business segment (NCSBS) micro-enterprises",
      "Indian citizen with existing revenue-generating activity or viable business plan",
      "No default record in any commercial or cooperative bank",
      "Valid business premises or registration in village/town",
    ],
    requiredDocuments: [
      "Identity Proof (Aadhaar Card / Voter ID)",
      "Address Proof (Electricity Bill / Ration Card)",
      "Udyam Registration Certificate",
      "Last 6 months Bank Statement or handwritten Ledger Summary",
      "Quotation of stock / freezer / machinery to be purchased",
    ],
    officialPortalUrl: "https://www.mudra.org.in/",
  },
  {
    id: "pm-svanidhi",
    name: "PM Street Vendor's AtmaNirbhar Nidhi (PM SVANidhi)",
    shortName: "PM SVANidhi",
    category: "Micro-Credit for Hawkers & Vendors",
    tagline: "Special micro-credit facility for urban and peri-urban street vendors and micro-traders",
    ministry: "Ministry of Housing & Urban Affairs",
    description: "Affordable working capital credit to street vendors, fruit/vegetable sellers, and hawkers to resume livelihoods with digital cashback rewards.",
    targetBeneficiary: "Street vendors, hawkers, daily stall owners",
    matchScore: 84,
    matchSuitability: "Potentially suitable",
    whyMatches: [
      "Ideal for quick working capital with 7% interest subsidy",
      "Cashback incentives on digital transactions (UPI / QR code)",
      "Instant step-up credit: ₹10k → ₹20k → ₹50k on timely repayment",
      "Minimal documentation and zero collateral",
    ],
    whySuitable: [
      "Ideal for quick working capital with 7% interest subsidy",
      "Cashback incentives on digital transactions (UPI / QR code)",
      "Instant step-up credit: ₹10k → ₹20k → ₹50k on timely repayment",
      "Minimal documentation and zero collateral",
    ],
    maxLoan: "Tranches: ₹10,000 (1st), ₹20,000 (2nd), ₹50,000 (3rd)",
    maxLoanAmount: "Up to ₹50,000 (in progressive tranches)",
    interestRateOrSubsidy: "7% Interest Subsidy credited directly to bank account on timely repayment",
    collateral: "Nil / Zero collateral",
    keyBenefits: [
      "Up to ₹1,200 annual cashback on digital transactions",
      "No penalty on early repayment",
      "Simple one-page online processing",
      "Boosts credit score for future bank loans",
    ],
    eligibilityCriteria: "Street vendors and hawkers holding vending certificate or letter of recommendation.",
    eligibilityConsiderations: [
      "Street vendors, hawkers, small thela-walas, and micro-traders",
      "Possession of Certificate of Vending / ID card issued by Urban Local Body (ULB) or Letter of Recommendation (LoR)",
      "Operational in trading goods or daily services",
    ],
    requiredDocuments: [
      "Aadhaar Card linked with mobile number",
      "Vending Certificate or Local Authority Letter of Recommendation",
      "Bank Account details (Passbook copy)",
    ],
    officialPortalUrl: "https://pmsvanidhi.mohua.gov.in/",
  },
  {
    id: "pmegp",
    name: "Prime Minister's Employment Generation Programme (PMEGP)",
    shortName: "PMEGP",
    category: "Credit-Linked Capital Subsidy",
    tagline: "Government subsidy of 25% to 35% for setting up and expanding rural micro-enterprises",
    ministry: "Ministry of MSME (KVIC)",
    description: "Credit-linked subsidy program aimed at generating employment in rural and urban areas by setting up micro-enterprises and service units.",
    targetBeneficiary: "Rural producers, manufacturing micro-units, agro-enterprises",
    matchScore: 78,
    matchSuitability: "Potentially suitable",
    whyMatches: [
      "High capital subsidy for rural location (up to 35% for special categories)",
      "Designed for scaling up micro-manufacturing, agro-processing, and rural services",
      "Financing need identified for shop modernization or machinery",
    ],
    whySuitable: [
      "High capital subsidy for rural location (up to 35% for special categories)",
      "Designed for scaling up micro-manufacturing, agro-processing, and rural services",
      "Financing need identified for shop modernization or machinery",
    ],
    maxLoan: "Up to ₹50 Lakhs for Manufacturing, Up to ₹20 Lakhs for Service/Trading",
    maxLoanAmount: "Up to ₹20,00,000 (with 25-35% capital subsidy)",
    interestRateOrSubsidy: "Government Subsidy of 25% (General) to 35% (Rural/Special Category)",
    collateral: "Collateral-free for loans up to ₹10 Lakhs under CGTMSE",
    keyBenefits: [
      "Substantial capital grant reduces the actual loan repayment burden",
      "Own contribution required is only 5% to 10% of project cost",
      "EDP (Entrepreneurship Development Programme) training provided by KVIC",
      "Direct bank linkage through KVIC / DIC / KVIB nodal agencies",
    ],
    eligibilityCriteria: "Individuals aged 18+ years setting up or upgrading micro units. 8th pass certificate for projects > ₹10L.",
    eligibilityConsiderations: [
      "Individuals aged 18+ years (8th pass certificate required for projects > ₹10L manufacturing or > ₹5L service)",
      "New micro-enterprises or upgrade of existing successful units",
      "Rural location receives higher subsidy percentage",
    ],
    requiredDocuments: [
      "Detailed Project Report (DPR) / Business Plan Summary",
      "Aadhaar, PAN & Rural Area Certificate from Gram Panchayat",
      "Educational qualification certificate",
      "Caste/Special category certificate (if applicable for 35% subsidy)",
      "Bank Account Passbook",
    ],
    officialPortalUrl: "https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp",
  },
  {
    id: "stand-up-india",
    name: "Stand-Up India Scheme & NRLM Bank Linkage",
    shortName: "Stand-Up India / NRLM",
    category: "Inclusive Entrepreneurship & SHGs",
    tagline: "Dedicated bank credit for Women micro-entrepreneurs and SC/ST enterprise development",
    ministry: "Ministry of Finance & Rural Development",
    description: "Facilitates bank loans between ₹10 Lakh and ₹1 Crore to women and SC/ST borrowers for setting up greenfield enterprises.",
    targetBeneficiary: "Women entrepreneurs, SC/ST business owners, Self-Help Groups",
    matchScore: 74,
    matchSuitability: "Consider with conditions",
    whyMatches: [
      "Targeted credit support for rural women entrepreneurs & SHG members",
      "Composite loan covering both term loan and working capital",
      "Handholding support from SIDBI and NABARD",
    ],
    whySuitable: [
      "Targeted credit support for rural women entrepreneurs & SHG members",
      "Composite loan covering both term loan and working capital",
      "Handholding support from SIDBI and NABARD",
    ],
    maxLoan: "₹10 Lakhs to ₹1 Crore (or SHG micro-credit up to ₹10-20 Lakhs)",
    maxLoanAmount: "₹10,00,000 to ₹1,00,00,000",
    interestRateOrSubsidy: "Lowest applicable bank rate (MCLR + 3% + tenor premium)",
    collateral: "Credit Guarantee Scheme for Stand-Up India (CGSIL)",
    keyBenefits: [
      "Margin money support can be converged with central/state schemes",
      "Comprehensive guidance from lead district managers",
      "Repayment period up to 7 years with 18-month moratorium",
    ],
    eligibilityCriteria: "Enterprise must be at least 51% owned by a woman or SC/ST entrepreneur.",
    eligibilityConsiderations: [
      "At least 51% shareholding held by woman entrepreneur or SC/ST individual",
      "Greenfield or expansion of trading/manufacturing/services",
    ],
    requiredDocuments: [
      "Identity and Address Proof",
      "Proof of Category or SHG affiliation",
      "Project summary with 3 years estimated cash flows",
      "Last 6 months Bank Statement",
    ],
    officialPortalUrl: "https://www.standupmitra.in/",
  },
];

/**
 * Deterministic matching engine that personalizes scheme scores based on profile & financials
 */
export function matchSchemes(
  profile: BusinessProfile,
  snapshot: FinancialSnapshot
): GovernmentScheme[] {
  return GOVERNMENT_SCHEMES.map((scheme) => {
    let score = scheme.matchScore;
    const dynamicWhy: string[] = [...scheme.whyMatches];

    // PMMY Adjustments
    if (scheme.id === "pm-mudra") {
      if (
        profile.businessType === "Kirana / General Store" ||
        profile.businessType === "Dairy" ||
        profile.businessType === "Tailoring"
      ) {
        score = Math.min(98, score + 4);
        dynamicWhy.unshift(`High priority for ${profile.businessType} sector`);
      }
      if (snapshot.dscr >= 1.5) {
        score = Math.min(98, score + 3);
      }
      if (profile.yearsInBusiness >= 2) {
        dynamicWhy.push(`Established business vintage (${profile.yearsInBusiness} yrs) supports Kishore category`);
      }
    }

    // PM SVANidhi Adjustments
    if (scheme.id === "pm-svanidhi") {
      if (profile.businessType === "Street Vendor" || profile.businessType === "Food Business") {
        score = 96;
        dynamicWhy.unshift("Perfect match: Core intended beneficiary for street vending");
      } else if (snapshot.revenue <= 50000) {
        score += 5;
        dynamicWhy.unshift("Monthly turnover is well-suited for micro-tranche progression");
      } else {
        score = 72; // Larger Kirana shops usually prefer Mudra
      }
    }

    // PMEGP Adjustments
    if (scheme.id === "pmegp") {
      if (profile.businessType === "Small Manufacturing" || profile.businessType === "Artisan / Handicraft") {
        score = 91;
        dynamicWhy.unshift(`Strong fit for KVIC rural artisan and manufacturing subsidy`);
      }
      if (profile.villageCity && profile.villageCity.toLowerCase().includes("village")) {
        score += 5;
        dynamicWhy.push("Rural enterprise location qualifies for maximum 35% subsidy");
      }
    }

    let suitability: "Highly suitable" | "Potentially suitable" | "Consider with conditions" = "Consider with conditions";
    if (score >= 85) suitability = "Highly suitable";
    else if (score >= 70) suitability = "Potentially suitable";

    return {
      ...scheme,
      matchScore: score,
      matchSuitability: suitability,
      whyMatches: dynamicWhy,
      whySuitable: dynamicWhy,
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

export const getRecommendedSchemes = matchSchemes;
