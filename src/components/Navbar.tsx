import React from "react";
import { ScreenId, BusinessProfile } from "../types";
import { 
  Sparkles, 
  BookOpen, 
  FileText, 
  HelpCircle, 
  CheckCircle2, 
  Landmark, 
  MessageSquareQuote, 
  RotateCcw,
  Wifi,
  Languages,
  Store
} from "lucide-react";

interface NavbarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onLoadDemo: () => void;
  profile: BusinessProfile;
  language: "en" | "hi";
  onToggleLanguage: () => void;
  isOfflineSimulated: boolean;
  onToggleOffline: () => void;
  hasVerifiedLedger: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  onLoadDemo,
  profile,
  language,
  onToggleLanguage,
  isOfflineSimulated,
  onToggleOffline,
  hasVerifiedLedger,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="bg-amber-400 text-slate-900 font-bold px-2 py-0.5 rounded-full text-[10px] tracking-wide">
            SIH 2026
          </span>
          <span className="text-emerald-100 hidden sm:inline">
            Problem Statement SIH26091: AI Financial Advisory for Rural Micro-Entrepreneurs
          </span>
          <span className="text-emerald-200 sm:hidden">SIH26091 Prototype</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Offline resilience demo toggle */}
          <button
            onClick={onToggleOffline}
            title="Simulate rural weak network resilience"
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
              isOfflineSimulated
                ? "bg-amber-500/30 text-amber-200 border border-amber-400/50"
                : "bg-emerald-700/60 text-emerald-100 hover:bg-emerald-700"
            }`}
          >
            <Wifi className={`w-3 h-3 ${isOfflineSimulated ? "text-amber-300 line-through" : "text-emerald-300"}`} />
            <span>{isOfflineSimulated ? "Offline Mode (Active)" : "Network: Normal"}</span>
          </button>

          {/* Language Switcher */}
          <button
            onClick={onToggleLanguage}
            className="flex items-center gap-1 bg-white/15 hover:bg-white/25 px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors"
          >
            <Languages className="w-3 h-3 text-amber-300" />
            <span>{language === "en" ? "हिंदी में देखें" : "English"}</span>
          </button>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => onNavigate("landing")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-500/20 text-white font-bold text-lg border border-emerald-400/30">
              <span className="tracking-tighter font-serif">VM</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 font-serif">
                  Vikas Mitra
                </span>
                <span className="text-[10px] uppercase font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded border border-emerald-200">
                  AI Saathi
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                {language === "en" ? "AI Financial Saathi for Rural Micro-Entrepreneurs" : "ग्रामीण उद्यमियों के लिए एआई वित्तीय साथी"}
              </p>
            </div>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            <button
              onClick={() => onNavigate("landing")}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentScreen === "landing"
                  ? "bg-emerald-50 text-emerald-800 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {language === "en" ? "Home" : "होम"}
            </button>

            <button
              onClick={() => onNavigate("input_hub")}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentScreen === "input_hub" || currentScreen === "ledger_upload"
                  ? "bg-emerald-50 text-emerald-800 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {language === "en" ? "Speak / Upload" : "बोलें / बही-खाता"}
            </button>

            <button
              onClick={() => onNavigate("ocr_verify")}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                currentScreen === "ocr_verify"
                  ? "bg-emerald-50 text-emerald-800 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <span>{language === "en" ? "Verify Records" : "सत्यापन"}</span>
              {hasVerifiedLedger && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            </button>

            <button
              onClick={() => onNavigate("financial_health")}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentScreen === "financial_health"
                  ? "bg-emerald-50 text-emerald-800 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {language === "en" ? "Financial Health" : "वित्तीय स्वास्थ्य"}
            </button>

            <button
              onClick={() => onNavigate("schemes")}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentScreen === "schemes"
                  ? "bg-emerald-50 text-emerald-800 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {language === "en" ? "Govt Schemes" : "सरकारी योजनाएं"}
            </button>

            <button
              onClick={() => onNavigate("ai_advisor")}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                currentScreen === "ai_advisor"
                  ? "bg-emerald-50 text-emerald-800 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{language === "en" ? "AI Advisor" : "सलाहकार"}</span>
            </button>

            <button
              onClick={() => onNavigate("bank_report")}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                currentScreen === "bank_report"
                  ? "bg-emerald-50 text-emerald-800 font-semibold"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span>{language === "en" ? "Bank Report" : "बैंक रिपोर्ट"}</span>
            </button>
          </nav>

          {/* Quick Demo CTA for Judges */}
          <div className="flex items-center gap-2">
            <button
              id="btn-try-demo-nav"
              onClick={onLoadDemo}
              className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm hover:shadow transition-all active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === "en" ? "⚡ Try Demo" : "⚡ डेमो चलाएं"}</span>
            </button>

            {/* Profile badge if active */}
            {profile.businessName && (
              <div 
                onClick={() => onNavigate("onboarding")}
                className="hidden lg:flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors"
                title="Click to view/edit business profile"
              >
                <Store className="w-3.5 h-3.5 text-emerald-600" />
                <span className="font-medium truncate max-w-[130px]">{profile.businessName}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Secondary Quick Nav Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-100 bg-slate-50 px-2 py-1.5 text-[11px] overflow-x-auto">
        <button
          onClick={() => onNavigate("landing")}
          className={`px-2 py-1 rounded whitespace-nowrap ${currentScreen === "landing" ? "bg-emerald-600 text-white font-bold" : "text-slate-600"}`}
        >
          Home
        </button>
        <button
          onClick={() => onNavigate("input_hub")}
          className={`px-2 py-1 rounded whitespace-nowrap ${currentScreen === "input_hub" ? "bg-emerald-600 text-white font-bold" : "text-slate-600"}`}
        >
          Speak/Ledger
        </button>
        <button
          onClick={() => onNavigate("ocr_verify")}
          className={`px-2 py-1 rounded whitespace-nowrap ${currentScreen === "ocr_verify" ? "bg-emerald-600 text-white font-bold" : "text-slate-600"}`}
        >
          Verify
        </button>
        <button
          onClick={() => onNavigate("financial_health")}
          className={`px-2 py-1 rounded whitespace-nowrap ${currentScreen === "financial_health" ? "bg-emerald-600 text-white font-bold" : "text-slate-600"}`}
        >
          Health
        </button>
        <button
          onClick={() => onNavigate("schemes")}
          className={`px-2 py-1 rounded whitespace-nowrap ${currentScreen === "schemes" ? "bg-emerald-600 text-white font-bold" : "text-slate-600"}`}
        >
          Schemes
        </button>
        <button
          onClick={() => onNavigate("ai_advisor")}
          className={`px-2 py-1 rounded whitespace-nowrap ${currentScreen === "ai_advisor" ? "bg-emerald-600 text-white font-bold" : "text-slate-600"}`}
        >
          AI Advisor
        </button>
        <button
          onClick={() => onNavigate("bank_report")}
          className={`px-2 py-1 rounded whitespace-nowrap ${currentScreen === "bank_report" ? "bg-emerald-600 text-white font-bold" : "text-slate-600"}`}
        >
          Report
        </button>
      </div>
    </header>
  );
};
