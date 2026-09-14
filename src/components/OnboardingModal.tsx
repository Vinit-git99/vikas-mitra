import React, { useState } from "react";
import { BusinessProfile, BusinessType } from "../types";
import { DEMO_PROFILE } from "../services/demoData";
import { Store, User, MapPin, IndianRupee, Briefcase, Users, X, Sparkles, Check } from "lucide-react";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (profile: BusinessProfile) => void;
  currentProfile: BusinessProfile;
  language: "en" | "hi";
}

const BUSINESS_TYPES: BusinessType[] = [
  "Kirana / General Store",
  "Street Vendor",
  "Artisan / Handicraft",
  "Dairy",
  "Tailoring",
  "Small Manufacturing",
  "Food Business",
  "Other",
];

const INDIAN_STATES = [
  "Haryana",
  "Uttar Pradesh",
  "Rajasthan",
  "Madhya Pradesh",
  "Bihar",
  "Maharashtra",
  "Punjab",
  "Gujarat",
  "Odisha",
  "Karnataka",
  "Tamil Nadu",
  "West Bengal",
  "Other State",
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onSave,
  currentProfile,
  language,
}) => {
  const [formData, setFormData] = useState<BusinessProfile>({ ...currentProfile });

  if (!isOpen) return null;

  const handleChange = (field: keyof BusinessProfile, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleQuickDemoFill = () => {
    setFormData({ ...DEMO_PROFILE });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-700 flex items-center justify-center">
              <Store className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-serif">
                {language === "en" ? "Your Business Profile" : "व्यापार प्रोफाइल"}
              </h2>
              <p className="text-xs text-emerald-200">
                {language === "en" 
                  ? "Basic details help customize your loan readiness and government schemes" 
                  : "ऋण और सरकारी योजनाओं की सटीक जानकारी के लिए सामान्य विवरण दर्ज करें"}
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

        {/* Demo Fast Fill Banner */}
        <div className="bg-amber-50 border-b border-amber-200 px-5 py-2.5 flex items-center justify-between text-xs">
          <span className="text-amber-900 font-medium flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>{language === "en" ? "Testing for SIH Hackathon?" : "हैकाथॉन डेमो परीक्षण?"}</span>
          </span>
          <button
            type="button"
            onClick={handleQuickDemoFill}
            className="text-xs font-bold text-amber-800 bg-amber-200/80 hover:bg-amber-300 px-2.5 py-1 rounded-md transition-colors"
          >
            {language === "en" ? "⚡ Autofill 'Ramesh General Store' Demo" : "⚡ रमेश किराना स्टोर ऑटोफिल करें"}
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Row 1: Name & Business Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {language === "en" ? "Entrepreneur Name" : "उद्यमी का नाम"}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {language === "en" ? "Business / Shop Name" : "दुकान / व्यवसाय का नाम"}
              </label>
              <div className="relative">
                <Store className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={formData.businessName}
                  onChange={(e) => handleChange("businessName", e.target.value)}
                  placeholder="e.g. Ramesh General Store"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Business Type & Years */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {language === "en" ? "Business Type" : "व्यवसाय का प्रकार"}
              </label>
              <div className="relative">
                <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  value={formData.businessType}
                  onChange={(e) => handleChange("businessType", e.target.value as BusinessType)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all appearance-none cursor-pointer"
                >
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {language === "en" ? "Years in Business" : "कितने वर्षों से कार्यरत"}
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={formData.yearsInBusiness || ""}
                onChange={(e) => handleChange("yearsInBusiness", Number(e.target.value))}
                placeholder="e.g. 4"
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>
          </div>

          {/* Row 3: Village / City & State */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {language === "en" ? "Village / Town / City" : "गाँव / कस्बा / शहर"}
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={formData.villageCity}
                  onChange={(e) => handleChange("villageCity", e.target.value)}
                  placeholder="e.g. Karnal Rural"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                {language === "en" ? "State" : "राज्य"}
              </label>
              <select
                value={formData.state}
                onChange={(e) => handleChange("state", e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all appearance-none cursor-pointer"
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Financials Divider */}
          <div className="border-t border-slate-200 pt-4">
            <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-3">
              {language === "en" 
                ? "Approximate Financials (Can also be extracted automatically from ledger)" 
                : "अनुमानित वित्तीय जानकारी (बही-खाते से भी प्राप्त हो सकती है)"}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {language === "en" ? "Approx. Monthly Sales (₹)" : "मासिक कुल बिक्री (₹)"}
                </label>
                <div className="relative">
                  <span className="text-slate-400 absolute left-3 top-2.5 text-sm font-bold">₹</span>
                  <input
                    type="number"
                    min="0"
                    step="500"
                    value={formData.monthlySales || ""}
                    onChange={(e) => handleChange("monthlySales", Number(e.target.value))}
                    placeholder="80000"
                    className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {language === "en" ? "Approx. Monthly Expenses (₹)" : "मासिक व्यापार खर्च (₹)"}
                </label>
                <div className="relative">
                  <span className="text-slate-400 absolute left-3 top-2.5 text-sm font-bold">₹</span>
                  <input
                    type="number"
                    min="0"
                    step="500"
                    value={formData.monthlyExpenses || ""}
                    onChange={(e) => handleChange("monthlyExpenses", Number(e.target.value))}
                    placeholder="55000"
                    className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {language === "en" ? "Existing Loan Balance (₹)" : "वर्तमान बकाया ऋण (₹)"}
                </label>
                <div className="relative">
                  <span className="text-slate-400 absolute left-3 top-2.5 text-sm font-bold">₹</span>
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    value={formData.existingLoan || ""}
                    onChange={(e) => handleChange("existingLoan", Number(e.target.value))}
                    placeholder="120000"
                    className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {language === "en" ? "Monthly Loan EMI (₹)" : "मासिक ऋण किस्त (₹)"}
                </label>
                <div className="relative">
                  <span className="text-slate-400 absolute left-3 top-2.5 text-sm font-bold">₹</span>
                  <input
                    type="number"
                    min="0"
                    step="500"
                    value={formData.monthlyLoanRepayment || ""}
                    onChange={(e) => handleChange("monthlyLoanRepayment", Number(e.target.value))}
                    placeholder="10000"
                    className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="border-t border-slate-200 pt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {language === "en" ? "Skip and add later" : "छोड़ें और बाद में जोड़ें"}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm px-6 py-2.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>{language === "en" ? "Save & Proceed" : "सहेजें और आगे बढ़ें"}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
