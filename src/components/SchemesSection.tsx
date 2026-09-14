import React from "react";
import { GovernmentScheme, BusinessProfile, FinancialSnapshot } from "../types";
import { formatINR } from "../services/financialEngine";
import { 
  Landmark, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  FileCheck, 
  AlertCircle,
  FileText,
  BadgePercent,
  Coins
} from "lucide-react";

interface SchemesSectionProps {
  schemes: GovernmentScheme[];
  profile: BusinessProfile;
  snapshot: FinancialSnapshot;
  language: "en" | "hi";
  onSelectSchemeForLoan: (scheme: GovernmentScheme) => void;
  onAskAdvisorAboutScheme: (schemeName: string) => void;
}

export const SchemesSection: React.FC<SchemesSectionProps> = ({
  schemes,
  profile,
  snapshot,
  language,
  onSelectSchemeForLoan,
  onAskAdvisorAboutScheme,
}) => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-sm">
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30 text-xs font-semibold mb-2">
          <Landmark className="w-3.5 h-3.5 text-blue-300" />
          <span>Government Priority Lending Matching Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif">
          {language === "en" ? "Government Schemes For You" : "आपके व्यवसाय के लिए सरकारी योजनाएं"}
        </h1>
        <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-2xl">
          Matched to {profile.businessName} based on your {profile.businessType} sector, {formatINR(profile.monthlySales)} monthly turnover, and ₹{profile.loanRequirement?.toLocaleString("en-IN") || "1,50,000"} expansion goal.
        </p>
      </div>

      {/* Official Government Schemes List */}
      <div className="grid grid-cols-1 gap-6">
        {schemes.map((scheme) => (
          <div
            key={scheme.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-blue-300 transition-all overflow-hidden"
          >
            {/* Top Bar of Scheme */}
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                    {scheme.ministry}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {scheme.targetBeneficiary}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 font-serif">
                  {scheme.name}
                </h2>
                <p className="text-xs text-slate-600 mt-1 max-w-2xl">
                  {scheme.description}
                </p>
              </div>

              {/* Match Score Badge */}
              <div className="shrink-0 flex md:flex-col items-end justify-between md:justify-center gap-1 bg-white p-3 rounded-xl border border-blue-100 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Vikas Mitra Match</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black text-blue-700 font-serif">
                    {scheme.matchScore}%
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Recommended
                  </span>
                </div>
              </div>
            </div>

            {/* Scheme Details Grid */}
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Col 1: Financial Benefits */}
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Financial Assistance
                </span>

                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1">
                  <div className="flex items-center gap-1 text-emerald-800 font-bold text-xs">
                    <Coins className="w-4 h-4" />
                    <span>Maximum Loan Cap:</span>
                  </div>
                  <p className="text-xl font-black text-emerald-950 font-serif">
                    {scheme.maxLoanAmount}
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <p className="font-bold text-slate-700">Key Benefits:</p>
                  <ul className="space-y-1.5 text-slate-600">
                    {scheme.keyBenefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Col 2: Why Suitable */}
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Why Suitable for Your Business
                </span>

                <div className="p-4 bg-blue-50/60 border border-blue-200 rounded-xl space-y-2">
                  {scheme.whySuitable.map((reason, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-blue-950 font-medium">
                      <span className="w-4 h-4 rounded-full bg-blue-200 text-blue-800 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5 text-xs text-slate-600">
                  <p className="font-bold text-slate-700">Eligibility Note:</p>
                  <p>{scheme.eligibilityCriteria}</p>
                </div>
              </div>

              {/* Col 3: Required Documentation & Action buttons */}
              <div className="space-y-4 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                    Required Checklist
                  </span>
                  <ul className="space-y-1 text-xs text-slate-600">
                    {scheme.requiredDocuments.map((doc, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <FileCheck className="w-3.5 h-3.5 text-slate-400" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => onSelectSchemeForLoan(scheme)}
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Prepare Loan Application Summary</span>
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onAskAdvisorAboutScheme(scheme.name)}
                      className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs py-2 px-2 rounded-lg border border-slate-200 transition-colors flex items-center justify-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Ask AI Saathi</span>
                    </button>

                    <a
                      href={scheme.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-blue-700 hover:text-blue-900 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <span>Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mandatory Official Disclaimers */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">Important Scheme Eligibility Notice:</p>
          <p className="text-amber-800 leading-relaxed">
            Indicative. Please verify current eligibility on the official government portal. The system does not guarantee loans or subsidies. All loan approvals are at the sole discretion of the lending bank or financial institution based on their underwriting policies.
          </p>
        </div>
      </div>
    </div>
  );
};
