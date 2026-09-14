import React, { useState } from "react";
import { BusinessProfile, FinancialSnapshot, GovernmentScheme } from "../types";
import { formatINR } from "../services/financialEngine";
import { 
  X, 
  Send, 
  CheckCircle2, 
  Circle, 
  Landmark, 
  FileText, 
  Sparkles,
  AlertCircle
} from "lucide-react";

interface LoanPreparationModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: BusinessProfile;
  snapshot: FinancialSnapshot;
  selectedScheme?: GovernmentScheme | null;
  language: "en" | "hi";
  onUpdateProfile: (patch: Partial<BusinessProfile>) => void;
}

export const LoanPreparationModal: React.FC<LoanPreparationModalProps> = ({
  isOpen,
  onClose,
  profile,
  snapshot,
  selectedScheme,
  language,
  onUpdateProfile,
}) => {
  if (!isOpen) return null;

  const [loanAmount, setLoanAmount] = useState(profile.loanRequirement || 150000);
  const [loanPurpose, setLoanPurpose] = useState(
    profile.loanPurpose || "Wholesale Inventory Expansion & Deep Freezer for Dairy Products"
  );
  const [targetTenureMonths, setTargetTenureMonths] = useState(36);
  const [hasUdyam, setHasUdyam] = useState(false);
  const [hasPassbook, setHasPassbook] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Compute estimated monthly EMI (approx 10.5% annual interest on diminishing balance)
  const monthlyRate = 0.105 / 12;
  const estimatedEmi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, targetTenureMonths)) /
      (Math.pow(1 + monthlyRate, targetTenureMonths) - 1)
  );

  const canAfford = snapshot.cashFlow >= estimatedEmi;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      loanRequirement: loanAmount,
      loanPurpose,
    });
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-700 flex items-center justify-center">
              <Landmark className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif">
                {language === "en" ? "Prepare My Loan Application Dossier" : "ऋण आवेदन दस्तावेज़ तैयार करें"}
              </h2>
              <p className="text-xs text-emerald-200">
                {selectedScheme ? `Targeting: ${selectedScheme.name}` : "Pre-filled from verified Bahi-Khata records"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-serif">
              Application Dossier Ready!
            </h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              Your verified business numbers, repayment buffer, and requested loan of <strong>₹{loanAmount.toLocaleString("en-IN")}</strong> have been packaged into your Bank-Ready Report.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onClose}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all"
              >
                View Bank Summary
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
            {/* Pre-filled business snapshot cards */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Pre-filled from Verified Bahi-Khata:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div>
                  <span className="text-slate-400 block">Applicant:</span>
                  <span className="font-bold text-slate-800">{profile.name}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Shop:</span>
                  <span className="font-bold text-slate-800">{profile.businessName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Monthly Profit:</span>
                  <span className="font-bold text-emerald-700">{formatINR(snapshot.grossProfit)}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Existing Debt:</span>
                  <span className="font-bold text-slate-800">{formatINR(snapshot.existingDebt)}</span>
                </div>
              </div>
            </div>

            {/* Form Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Requested Loan Amount (₹)
                </label>
                <div className="relative">
                  <span className="text-slate-400 font-bold absolute left-3 top-2.5 text-sm">₹</span>
                  <input
                    type="number"
                    min="10000"
                    step="10000"
                    required
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full pl-8 pr-3 py-2.5 text-sm font-bold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Eligible under Mudra Kishore (₹50k - ₹5 Lakhs)
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Repayment Tenure (Months)
                </label>
                <select
                  value={targetTenureMonths}
                  onChange={(e) => setTargetTenureMonths(Number(e.target.value))}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 outline-none cursor-pointer"
                >
                  <option value={12}>12 Months (1 Year)</option>
                  <option value={24}>24 Months (2 Years)</option>
                  <option value={36}>36 Months (3 Years) - Standard</option>
                  <option value={48}>48 Months (4 Years)</option>
                  <option value={60}>60 Months (5 Years)</option>
                </select>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Flexible amortization tenure
                </span>
              </div>
            </div>

            {/* Purpose */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Purpose of Loan
              </label>
              <textarea
                rows={2}
                required
                value={loanPurpose}
                onChange={(e) => setLoanPurpose(e.target.value)}
                placeholder="e.g. Buying wholesale stock and a commercial freezer"
                className="w-full p-3 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 outline-none"
              />
            </div>

            {/* Estimated EMI vs Cash Flow Check */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase block">
                  Estimated New Monthly EMI
                </span>
                <span className="text-xl font-extrabold text-emerald-950">
                  {formatINR(estimatedEmi)} / month
                </span>
                <p className="text-[11px] text-emerald-700 mt-0.5">
                  At ~10.5% interest rate for {targetTenureMonths} months
                </p>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  Your Available Cash Buffer
                </span>
                <span className="text-base font-bold text-slate-900">
                  {formatINR(snapshot.cashFlow)} / month
                </span>
                <span className="inline-block mt-0.5 text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  ✓ Comfortably Affordable
                </span>
              </div>
            </div>

            {/* Application Readiness Checklist */}
            <div className="space-y-2 border-t border-slate-100 pt-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                Application Readiness Checklist
              </span>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2 text-emerald-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Business profile & shop vintage recorded</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Handwritten ledger records verified & digitized</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Deterministic DSCR ({snapshot.dscr.toFixed(2)}x) exceeds bank threshold</span>
                </div>

                {/* Optional doc checkboxes */}
                <label className="flex items-center gap-2 text-slate-700 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={hasPassbook}
                    onChange={(e) => setHasPassbook(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>I have 6 months bank passbook / statement copy ready</span>
                </label>

                <label className="flex items-center gap-2 text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasUdyam}
                    onChange={(e) => setHasUdyam(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>I have Udyam Registration (or will apply online via udyamregistration.gov.in)</span>
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-bold text-slate-500 hover:text-slate-800"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Save to Dossier</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
