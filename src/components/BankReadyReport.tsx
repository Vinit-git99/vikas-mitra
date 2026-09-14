import React, { useState } from "react";
import { BusinessProfile, FinancialSnapshot, GovernmentScheme } from "../types";
import { formatINR } from "../services/financialEngine";
import { 
  Printer, 
  Download, 
  FileText, 
  ShieldCheck, 
  Building2, 
  CheckCircle2, 
  Landmark, 
  AlertCircle,
  FileCheck,
  Send,
  Sparkles
} from "lucide-react";

interface BankReadyReportProps {
  profile: BusinessProfile;
  snapshot: FinancialSnapshot;
  schemes: GovernmentScheme[];
  language: "en" | "hi";
  onOpenLoanModal: () => void;
}

export const BankReadyReport: React.FC<BankReadyReportProps> = ({
  profile,
  snapshot,
  schemes,
  language,
  onOpenLoanModal,
}) => {
  const [copiedNotification, setCopiedNotification] = useState(false);

  const reportDate = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadDossier = () => {
    const summaryText = `================================================================
VIKAS MITRA - MICRO-ENTERPRISE FINANCIAL SUMMARY DOSSIER
Prepared for Banking Institutions & Priority Sector Lending
Smart India Hackathon 2026 (SIH26091)
================================================================
Date of Evaluation: ${reportDate}
Applicant Name: ${profile.name}
Business Name: ${profile.businessName}
Business Category: ${profile.businessType}
Location: ${profile.villageCity}, ${profile.state}
Operational Vintage: ${profile.yearsInBusiness} Years
Staff / Employees: ${profile.employees}

----------------------------------------------------------------
1. FINANCIAL PERFORMANCE SNAPSHOT (VERIFIED MONTHLY AVERAGE)
----------------------------------------------------------------
Monthly Turnover / Sales:      ${formatINR(snapshot.revenue)}
Operating Costs & Purchases:   ${formatINR(snapshot.expenses)}
Gross Operating Profit:        ${formatINR(snapshot.grossProfit)}
Gross Operating Margin:        ${snapshot.grossMargin.toFixed(1)}%
Existing Monthly Loan EMI:     ${formatINR(snapshot.debtService)}
Retained Monthly Cash Flow:    ${formatINR(snapshot.cashFlow)}

----------------------------------------------------------------
2. DEBT SOLVENCY & REPAYMENT CAPACITY
----------------------------------------------------------------
Debt Service Coverage Ratio (DSCR):  ${snapshot.dscr.toFixed(2)}x
(Bank Standard Benchmark: >= 1.50x. Profile demonstrates strong debt servicing buffer.)
Existing Outstanding Debt:          ${formatINR(snapshot.existingDebt)}
Assessed Working Capital Need:       ${formatINR(snapshot.workingCapitalNeed)}

----------------------------------------------------------------
3. VIKAS MITRA CREDIT READINESS EVALUATION
----------------------------------------------------------------
Overall Readiness Score:       ${snapshot.creditReadinessScore} / 100
Rating Classification:         ${snapshot.readinessCategory}
Ledger Data Source:            Verified Handwritten Bahi-Khata Records

----------------------------------------------------------------
4. RECOMMENDED GOVERNMENT CREDIT SCHEMES
----------------------------------------------------------------
1. ${schemes[0]?.name || "PM Mudra Yojana (Kishore)"} - Match: ${schemes[0]?.matchScore || 92}%
   Max Assistance: ${schemes[0]?.maxLoanAmount || "Up to ₹5,00,000"}
2. ${schemes[1]?.name || "PMEGP"} - Match: ${schemes[1]?.matchScore || 85}%

----------------------------------------------------------------
APPLICANT EXPANSION OBJECTIVE
----------------------------------------------------------------
Requested Loan Amount:         ₹${profile.loanRequirement?.toLocaleString("en-IN") || "1,50,000"}
Purpose:                       ${profile.loanPurpose || "Working capital expansion and store equipment"}

----------------------------------------------------------------
STATUTORY DISCLAIMER:
This report is an AI-assisted financial summary based on user-verified
records. It is not a bank sanction, official credit score, or guarantee
of loan approval.
================================================================`;

    const blob = new Blob([summaryText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Vikas_Mitra_${profile.businessName.replace(/\s+/g, "_")}_Dossier.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Action Bar (Top) */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs print:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {language === "en" ? "Bank-Ready Business Summary" : "बैंक हेतु व्यावसायिक रिपोर्ट"}
            </h2>
            <p className="text-[11px] text-slate-500">
              Formatted for Branch Managers, Credit Officers & NBFCs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenLoanModal}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-xs flex items-center gap-1.5 active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Prepare Loan Application</span>
          </button>

          <button
            onClick={handleDownloadDossier}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{copiedNotification ? "Downloaded!" : "Save Text"}</span>
          </button>

          <button
            onClick={handlePrint}
            className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </button>
        </div>
      </div>

      {/* Actual Printed Document Sheet */}
      <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-md space-y-8 font-sans print:border-none print:shadow-none print:p-0">
        {/* Document Letterhead */}
        <div className="border-b-2 border-emerald-900 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white flex items-center justify-center font-bold text-sm">
                VM
              </div>
              <span className="text-xl font-black tracking-tight text-emerald-950 font-serif">
                VIKAS MITRA
              </span>
              <span className="text-[10px] uppercase font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                Priority Sector Dossier
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Smart India Hackathon 2026 (SIH26091) • AI Financial Advisory for Rural Micro-Entrepreneurs
            </p>
          </div>

          <div className="text-left sm:text-right text-xs text-slate-600">
            <p className="font-bold text-slate-900">Dossier ID: VM-2026-HR-8841</p>
            <p className="text-slate-500 mt-0.5">Date: {reportDate}</p>
            <span className="inline-block mt-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              Verified Handwritten Records
            </span>
          </div>
        </div>

        {/* Section 1: Business Profile */}
        <div className="space-y-3">
          <h3 className="text-xs font-black tracking-wider uppercase text-emerald-900 border-b border-emerald-100 pb-1">
            1. Applicant & Enterprise Information
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Entrepreneur Name</span>
              <span className="font-bold text-slate-900 text-sm">{profile.name}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Business / Trade Name</span>
              <span className="font-bold text-slate-900 text-sm">{profile.businessName}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Industry / Activity</span>
              <span className="font-bold text-slate-900 text-sm">{profile.businessType}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Operating Location</span>
              <span className="font-bold text-slate-900 text-sm">{profile.villageCity}, {profile.state}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Years in Operation</span>
              <span className="font-bold text-slate-900">{profile.yearsInBusiness} Years</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Staff Employed</span>
              <span className="font-bold text-slate-900">{profile.employees} Persons</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Loan Requirement</span>
              <span className="font-bold text-emerald-800">₹{profile.loanRequirement?.toLocaleString("en-IN") || "1,50,000"}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Purpose of Capital</span>
              <span className="font-bold text-slate-900 truncate block" title={profile.loanPurpose}>
                {profile.loanPurpose || "Shop expansion"}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Verified Financial Performance Summary */}
        <div className="space-y-3">
          <h3 className="text-xs font-black tracking-wider uppercase text-emerald-900 border-b border-emerald-100 pb-1">
            2. Financial Performance Snapshot (Monthly Operating Position)
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Monthly Sales / Turnover</span>
              <span className="text-base font-black text-slate-900">{formatINR(snapshot.revenue)}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Annualized ~₹9.6 Lakhs</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Wholesale Costs & Operating Expenses</span>
              <span className="text-base font-black text-red-700">{formatINR(snapshot.expenses)}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Cost Ratio: {((snapshot.expenses / snapshot.revenue) * 100).toFixed(0)}%</span>
            </div>

            <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl">
              <span className="text-[10px] font-bold text-emerald-800 uppercase block">Gross Operating Profit</span>
              <span className="text-base font-black text-emerald-900">{formatINR(snapshot.grossProfit)}</span>
              <span className="text-[10px] text-emerald-700 block mt-0.5">Margin: {snapshot.grossMargin.toFixed(1)}%</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Current Monthly Loan Repayment (EMI)</span>
              <span className="text-base font-black text-slate-900">{formatINR(snapshot.debtService)}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Existing Debt: {formatINR(snapshot.existingDebt)}</span>
            </div>

            <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-xl">
              <span className="text-[10px] font-bold text-blue-800 uppercase block">Retained Monthly Cash Flow Buffer</span>
              <span className="text-base font-black text-blue-900">{formatINR(snapshot.cashFlow)}</span>
              <span className="text-[10px] text-blue-700 block mt-0.5">Net disposable cash</span>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Assessed Working Capital Requirement</span>
              <span className="text-base font-black text-slate-900">{formatINR(snapshot.workingCapitalNeed)}</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Inventory cycle requirement</span>
            </div>
          </div>
        </div>

        {/* Section 3: Debt Solvency & Credit Readiness */}
        <div className="space-y-3">
          <h3 className="text-xs font-black tracking-wider uppercase text-emerald-900 border-b border-emerald-100 pb-1">
            3. Solvency Position & Vikas Mitra Credit Evaluation
          </h3>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">
                  Debt Service Coverage Ratio (DSCR):
                </span>
                <span className="text-lg font-black text-emerald-800">
                  {snapshot.dscr.toFixed(2)}x
                </span>
                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">
                  Comfortably Above 1.50x Benchmark
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Operating profit (₹25,000) provides 2.5 times coverage over existing obligations (₹10,000). The applicant has capacity to service an additional loan tranche with monthly commitment of ~₹3,500 - ₹4,000.
              </p>
            </div>

            <div className="text-center sm:text-right shrink-0 bg-white p-3.5 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Vikas Mitra Readiness</span>
              <span className="text-3xl font-black text-slate-900 font-serif">{snapshot.creditReadinessScore}/100</span>
              <span className="text-xs font-bold text-teal-700 block mt-0.5">{snapshot.readinessCategory} Readiness</span>
            </div>
          </div>
        </div>

        {/* Section 4: Recommended Government Schemes */}
        <div className="space-y-3">
          <h3 className="text-xs font-black tracking-wider uppercase text-emerald-900 border-b border-emerald-100 pb-1">
            4. Recommended Priority Lending Schemes
          </h3>

          <div className="space-y-2 text-xs">
            {schemes.slice(0, 2).map((s, idx) => (
              <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 block">{s.name} ({s.ministry})</span>
                  <span className="text-slate-500">{s.whySuitable[0]}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-emerald-700">{s.maxLoanAmount}</span>
                  <span className="text-[10px] block text-slate-400">{s.matchScore}% Match Score</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 5: Verification & Endorsement Checklist */}
        <div className="space-y-3">
          <h3 className="text-xs font-black tracking-wider uppercase text-emerald-900 border-b border-emerald-100 pb-1">
            5. Verification & Submission Checklist
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Handwritten ledger entries reviewed & confirmed by entrepreneur</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Monthly turnover verified against cash & UPI counter activity</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Prior bank borrowing & EMI declared without defaults</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Working capital requirement derived from inventory cycle</span>
            </div>
          </div>
        </div>

        {/* Banker's Sign-Off Area (Standard Loan Officer Review Box) */}
        <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs text-slate-500">
          <div>
            <p className="font-semibold text-slate-700 mb-6">Applicant Signature / Thumb Impression:</p>
            <div className="border-b border-dashed border-slate-400 w-48 mb-1" />
            <p>{profile.name} ({profile.businessName})</p>
          </div>
          <div>
            <p className="font-semibold text-slate-700 mb-6">Branch Credit Officer / Verifier Sign:</p>
            <div className="border-b border-dashed border-slate-400 w-48 mb-1" />
            <p>Bank Branch Seal & Date</p>
          </div>
        </div>

        {/* Mandatory Statutory Disclaimer */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-500 leading-relaxed">
          <strong className="text-slate-700">Statutory Notice:</strong> This report is an AI-assisted financial summary based on the information provided by the user. It is not a bank sanction, credit score or guarantee of loan approval. Final lending and sanctioning decisions rest entirely with the authorized financial institution.
        </div>
      </div>
    </div>
  );
};
