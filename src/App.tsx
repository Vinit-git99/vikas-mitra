import React, { useState, useMemo } from "react";
import { 
  ScreenId, 
  BusinessProfile, 
  LedgerEntry, 
  GovernmentScheme 
} from "./types";
import { DEMO_PROFILE, DEMO_LEDGER_ENTRIES } from "./services/demoData";
import { calculateFinancialSnapshot } from "./services/financialEngine";
import { getRecommendedSchemes } from "./services/schemesData";

import { Navbar } from "./components/Navbar";
import { LandingScreen } from "./components/LandingScreen";
import { OnboardingModal } from "./components/OnboardingModal";
import { VoiceInputSection } from "./components/VoiceInputSection";
import { LedgerUploadSection } from "./components/LedgerUploadSection";
import { OcrVerificationSection } from "./components/OcrVerificationSection";
import { FinancialHealthDashboard } from "./components/FinancialHealthDashboard";
import { SchemesSection } from "./components/SchemesSection";
import { AiAdvisorSection } from "./components/AiAdvisorSection";
import { BankReadyReport } from "./components/BankReadyReport";
import { LoanPreparationModal } from "./components/LoanPreparationModal";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>("landing");
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [isOfflineSimulated, setIsOfflineSimulated] = useState(false);

  // Core App State
  const [profile, setProfile] = useState<BusinessProfile>({ ...DEMO_PROFILE });
  const [ledgerEntries, setLedgerEntries] = useState<LedgerEntry[]>([...DEMO_LEDGER_ENTRIES]);
  const [hasVerifiedLedger, setHasVerifiedLedger] = useState(true);
  const [activeLedgerImage, setActiveLedgerImage] = useState<string | null>(null);

  // Modals state
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [selectedSchemeForLoan, setSelectedSchemeForLoan] = useState<GovernmentScheme | null>(null);

  // Advisor pre-loaded question state
  const [advisorInitialQuestion, setAdvisorInitialQuestion] = useState<string | undefined>(undefined);

  // Toast / notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Deterministic Financial Calculations
  const snapshot = useMemo(() => {
    return calculateFinancialSnapshot(profile, ledgerEntries);
  }, [profile, ledgerEntries]);

  // Deterministic Schemes Matching
  const recommendedSchemes = useMemo(() => {
    return getRecommendedSchemes(profile, snapshot);
  }, [profile, snapshot]);

  // Demo loader for judges
  const handleLoadDemo = () => {
    setProfile({ ...DEMO_PROFILE });
    setLedgerEntries([...DEMO_LEDGER_ENTRIES]);
    setHasVerifiedLedger(true);
    setCurrentScreen("financial_health");
    showToast("Loaded 'Ramesh General Store' demo dataset for SIH judging!");
  };

  // Voice data applied
  const handleApplyVoiceData = (patch: Partial<BusinessProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
    showToast("Business profile updated from voice statement!");
  };

  // OCR Entries extracted from image
  const handleEntriesExtracted = (entries: LedgerEntry[], imagePreviewUrl: string) => {
    setLedgerEntries(entries);
    setActiveLedgerImage(imagePreviewUrl);
    setHasVerifiedLedger(false);
    setCurrentScreen("ocr_verify");
    showToast("Handwritten ledger digitized! Please verify extracted records.");
  };

  // User confirmed ledger records
  const handleConfirmLedgerEntries = (confirmed: LedgerEntry[]) => {
    setLedgerEntries(confirmed);
    setHasVerifiedLedger(true);
    setCurrentScreen("financial_health");
    showToast("Records confirmed! Financial Health & Credit Readiness calculated.");
  };

  // Navigation handlers
  const handleNavigate = (screen: ScreenId) => {
    setCurrentScreen(screen);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAskAdvisorFromDashboard = (query?: string) => {
    setAdvisorInitialQuestion(query);
    setCurrentScreen("ai_advisor");
  };

  const handleSelectSchemeForLoan = (scheme: GovernmentScheme) => {
    setSelectedSchemeForLoan(scheme);
    setIsLoanModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-emerald-200 selection:text-emerald-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main App Navbar */}
      <Navbar
        currentScreen={currentScreen}
        onNavigate={handleNavigate}
        onLoadDemo={handleLoadDemo}
        profile={profile}
        language={language}
        onToggleLanguage={() => setLanguage((l) => (l === "en" ? "hi" : "en"))}
        isOfflineSimulated={isOfflineSimulated}
        onToggleOffline={() => {
          setIsOfflineSimulated(!isOfflineSimulated);
          showToast(!isOfflineSimulated ? "Simulating offline rural connectivity" : "Restored online connectivity");
        }}
        hasVerifiedLedger={hasVerifiedLedger}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Breadcrumb Bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6 border-b border-slate-200/70 pb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleNavigate("landing")}
              className="hover:text-slate-900 font-medium cursor-pointer"
            >
              Vikas Mitra
            </button>
            <span>/</span>
            <span className="font-bold text-slate-800 capitalize">
              {currentScreen.replace("_", " ")}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOnboardingOpen(true)}
              className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline"
            >
              Edit Profile ({profile.businessName})
            </button>
          </div>
        </div>

        {/* Screen Routing */}
        {currentScreen === "landing" && (
          <LandingScreen
            onStart={() => setCurrentScreen("input_hub")}
            onTryDemo={handleLoadDemo}
            onDirectLedger={() => setCurrentScreen("ledger_upload")}
            language={language}
          />
        )}

        {currentScreen === "input_hub" && (
          <div className="space-y-8 pb-16">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif">
                {language === "en" ? "Provide Your Business Records" : "अपने व्यापार का बही-खाता दर्ज करें"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600">
                {language === "en"
                  ? "Speak your daily sales in Hindi or upload a photo of your handwritten paper Bahi-Khata ledger."
                  : "मासिक बिक्री बोलकर बताएं या अपनी डायरी व बही-खाते की फोटो अपलोड करें।"}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Voice section */}
              <VoiceInputSection
                onApplyVoiceData={handleApplyVoiceData}
                language={language}
                onProceedToLedger={() => setCurrentScreen("ledger_upload")}
              />

              {/* Ledger upload section */}
              <LedgerUploadSection
                onEntriesExtracted={handleEntriesExtracted}
                language={language}
                onSkipToVerify={() => setCurrentScreen("ocr_verify")}
              />
            </div>
          </div>
        )}

        {currentScreen === "ledger_upload" && (
          <div className="max-w-4xl mx-auto pb-16">
            <LedgerUploadSection
              onEntriesExtracted={handleEntriesExtracted}
              language={language}
              onSkipToVerify={() => setCurrentScreen("ocr_verify")}
            />
          </div>
        )}

        {currentScreen === "ocr_verify" && (
          <div className="max-w-5xl mx-auto pb-16">
            <OcrVerificationSection
              entries={ledgerEntries}
              onConfirmEntries={handleConfirmLedgerEntries}
              language={language}
              onBackToUpload={() => setCurrentScreen("ledger_upload")}
            />
          </div>
        )}

        {currentScreen === "financial_health" && (
          <FinancialHealthDashboard
            snapshot={snapshot}
            profile={profile}
            language={language}
            onGoToAdvisor={handleAskAdvisorFromDashboard}
            onGoToSchemes={() => setCurrentScreen("schemes")}
            onGoToReport={() => setCurrentScreen("bank_report")}
          />
        )}

        {currentScreen === "schemes" && (
          <SchemesSection
            schemes={recommendedSchemes}
            profile={profile}
            snapshot={snapshot}
            language={language}
            onSelectSchemeForLoan={handleSelectSchemeForLoan}
            onAskAdvisorAboutScheme={(schemeName) =>
              handleAskAdvisorFromDashboard(`Tell me about ${schemeName} and how it fits my Kirana shop.`)
            }
          />
        )}

        {currentScreen === "ai_advisor" && (
          <div className="max-w-4xl mx-auto pb-16">
            <AiAdvisorSection
              profile={profile}
              snapshot={snapshot}
              language={language}
              initialQuestion={advisorInitialQuestion}
              onClearInitialQuestion={() => setAdvisorInitialQuestion(undefined)}
            />
          </div>
        )}

        {currentScreen === "bank_report" && (
          <BankReadyReport
            profile={profile}
            snapshot={snapshot}
            schemes={recommendedSchemes}
            language={language}
            onOpenLoanModal={() => setIsLoanModalOpen(true)}
          />
        )}
      </main>

      {/* Modals */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onSave={(newProfile) => {
          setProfile(newProfile);
          showToast("Profile details updated!");
        }}
        currentProfile={profile}
        language={language}
      />

      <LoanPreparationModal
        isOpen={isLoanModalOpen}
        onClose={() => setIsLoanModalOpen(false)}
        profile={profile}
        snapshot={snapshot}
        selectedScheme={selectedSchemeForLoan}
        language={language}
        onUpdateProfile={(patch) => {
          setProfile((prev) => ({ ...prev, ...patch }));
          showToast("Loan requirement saved to bank dossier!");
        }}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-6 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 font-serif">Vikas Mitra</span>
            <span>•</span>
            <span>AI Financial Advisory for Rural Micro-Entrepreneurs</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-semibold text-[11px]">
              SIH 2026 Problem SIH26091
            </span>
            <button
              onClick={() => handleNavigate("bank_report")}
              className="hover:text-emerald-700 font-medium"
            >
              Print Bank Dossier
            </button>
            <button
              onClick={handleLoadDemo}
              className="text-amber-700 font-bold hover:underline"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
