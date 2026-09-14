import React, { useState } from "react";
import { FinancialSnapshot, BusinessProfile } from "../types";
import { formatINR } from "../services/financialEngine";
import { 
  TrendingUp, 
  HelpCircle, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Coins, 
  Wallet, 
  Scale, 
  FileText,
  CheckCircle2,
  Info,
  ChevronDown,
  X,
  Calculator,
  Sliders
} from "lucide-react";

interface FinancialHealthDashboardProps {
  snapshot: FinancialSnapshot;
  profile: BusinessProfile;
  language: "en" | "hi";
  onGoToAdvisor: (query?: string) => void;
  onGoToSchemes: () => void;
  onGoToReport: () => void;
}

export const FinancialHealthDashboard: React.FC<FinancialHealthDashboardProps> = ({
  snapshot,
  profile,
  language,
  onGoToAdvisor,
  onGoToSchemes,
  onGoToReport,
}) => {
  const [activeMetricModal, setActiveMetricModal] = useState<string | null>(null);
  const [simulatedLoanAmount, setSimulatedLoanAmount] = useState(150000);
  const [simulatedTenureMonths, setSimulatedTenureMonths] = useState(36);

  // Loan Affordability Simulation calculations
  const simRate = 0.10 / 12; // 10% p.a.
  const simEmi = Math.round(
    (simulatedLoanAmount * simRate * Math.pow(1 + simRate, simulatedTenureMonths)) /
      (Math.pow(1 + simRate, simulatedTenureMonths) - 1)
  );
  const simTotalEmi = snapshot.debtService + simEmi;
  const simNewDscr = simTotalEmi > 0 ? Number((snapshot.grossProfit / simTotalEmi).toFixed(2)) : 0;
  const simRemainingCashFlow = snapshot.grossProfit - simTotalEmi;

  // Helper for credit readiness colors
  const getCategoryTheme = (cat: FinancialSnapshot["readinessCategory"]) => {
    switch (cat) {
      case "Strong":
        return {
          bg: "bg-emerald-50",
          border: "border-emerald-300",
          text: "text-emerald-800",
          badgeBg: "bg-emerald-600",
          barColor: "bg-emerald-600",
        };
      case "Good":
        return {
          bg: "bg-teal-50",
          border: "border-teal-300",
          text: "text-teal-800",
          badgeBg: "bg-teal-600",
          barColor: "bg-teal-600",
        };
      case "Needs Improvement":
        return {
          bg: "bg-amber-50",
          border: "border-amber-300",
          text: "text-amber-800",
          badgeBg: "bg-amber-600",
          barColor: "bg-amber-500",
        };
      case "Needs Attention":
        return {
          bg: "bg-rose-50",
          border: "border-rose-300",
          text: "text-rose-800",
          badgeBg: "bg-rose-600",
          barColor: "bg-rose-600",
        };
    }
  };

  const theme = getCategoryTheme(snapshot.readinessCategory);

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner / Title */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            <span>Deterministic Financial Engine • Verified Data</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif">
            {language === "en" ? "Your Business Financial Snapshot" : "व्यवसाय वित्तीय विश्लेषण"}
          </h1>
          <p className="text-emerald-100 text-sm mt-1 max-w-xl">
            {profile.businessName} ({profile.businessType}) • {profile.villageCity}, {profile.state}
          </p>
        </div>

        {/* Quick actions in top banner */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onGoToSchemes}
            className="bg-white text-emerald-900 hover:bg-emerald-50 font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <span>Explore Schemes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onGoToReport}
            className="bg-emerald-700/80 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors flex items-center gap-1.5 border border-emerald-500/40"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Bank Summary</span>
          </button>
        </div>
      </div>

      {/* Credit Readiness Hero Card */}
      <div className={`p-6 sm:p-8 rounded-3xl border ${theme.border} ${theme.bg} shadow-xs relative overflow-hidden`}>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Left: Score display */}
          <div className="space-y-2 max-w-md">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Vikas Mitra Credit Readiness
            </span>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-black text-slate-900 tracking-tight font-serif">
                {snapshot.creditReadinessScore}
              </span>
              <span className="text-slate-500 text-lg font-bold">/ 100</span>
              <span className={`${theme.badgeBg} text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider`}>
                {snapshot.readinessCategory} Readiness
              </span>
            </div>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              {language === "en"
                ? "Your business displays healthy operating profit and strong loan repayment capacity. You are well-positioned for priority lending schemes like PM Mudra Yojana."
                : "आपकी दुकान का ग्रॉस प्रॉफिट और ईएमआई चुकाने की क्षमता अच्छी है। आप मुद्रा योजना के लिए तैयार हैं।"}
            </p>

            <div className="pt-1 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <Info className="w-3.5 h-3.5 text-slate-400" />
              <span>Indicative assessment — not an official bank credit score.</span>
            </div>
          </div>

          {/* Right: Visual Gauge Bar & Category Scale */}
          <div className="w-full lg:w-96 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Readiness Progress</span>
              <span className="text-emerald-700">{snapshot.creditReadinessScore}%</span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-700 ${theme.barColor}`}
                style={{ width: `${snapshot.creditReadinessScore}%` }}
              />
            </div>

            {/* 4 Scale Tiers */}
            <div className="grid grid-cols-4 gap-1 text-center text-[10px] text-slate-500 pt-1">
              <div className="p-1 rounded bg-slate-50 border border-slate-100">
                <span className="font-bold block text-slate-700">&lt;40</span>
                <span>Attention</span>
              </div>
              <div className="p-1 rounded bg-slate-50 border border-slate-100">
                <span className="font-bold block text-slate-700">40-59</span>
                <span>Needs Imp</span>
              </div>
              <div className="p-1 rounded bg-teal-50 border border-teal-200 text-teal-900 font-bold">
                <span className="block">60-79</span>
                <span>Good</span>
              </div>
              <div className="p-1 rounded bg-slate-50 border border-slate-100">
                <span className="font-bold block text-slate-700">80-100</span>
                <span>Strong</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7 Core Deterministic Metric Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 font-serif">
            {language === "en" ? "Key Financial Indicators" : "मुख्य वित्तीय संकेतक"}
          </h2>
          <span className="text-xs text-slate-500">Click any card to understand meaning</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Monthly Revenue */}
          <div 
            onClick={() => setActiveMetricModal("revenue")}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-400 hover:shadow-xs transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
              <span className="uppercase tracking-wider">Monthly Revenue</span>
              <HelpCircle className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </div>
            <div className="text-2xl font-black text-slate-900 font-serif">
              {formatINR(snapshot.revenue)}
            </div>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2">
              Total sales coming into shop from all daily customer transactions.
            </p>
          </div>

          {/* Card 2: Monthly Expenses */}
          <div 
            onClick={() => setActiveMetricModal("expenses")}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-400 hover:shadow-xs transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
              <span className="uppercase tracking-wider">Monthly Expenses</span>
              <HelpCircle className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </div>
            <div className="text-2xl font-black text-red-700 font-serif">
              {formatINR(snapshot.expenses)}
            </div>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2">
              Wholesale inventory, shop rent, transport freight, and electricity.
            </p>
          </div>

          {/* Card 3: Gross Profit */}
          <div 
            onClick={() => setActiveMetricModal("grossProfit")}
            className="bg-white p-5 rounded-2xl border border-emerald-200 bg-emerald-50/20 shadow-2xs hover:border-emerald-400 hover:shadow-xs transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-emerald-800 text-xs font-bold mb-2">
              <span className="uppercase tracking-wider">Monthly Gross Profit</span>
              <HelpCircle className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-emerald-800 font-serif">
              {formatINR(snapshot.grossProfit)}
            </div>
            <p className="text-xs text-emerald-700 mt-2 line-clamp-2">
              Revenue minus wholesale costs (₹{snapshot.revenue.toLocaleString("en-IN")} - ₹{snapshot.expenses.toLocaleString("en-IN")}).
            </p>
          </div>

          {/* Card 4: Gross Margin */}
          <div 
            onClick={() => setActiveMetricModal("grossMargin")}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-400 hover:shadow-xs transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
              <span className="uppercase tracking-wider">Gross Margin</span>
              <HelpCircle className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </div>
            <div className="text-2xl font-black text-slate-900 font-serif">
              {snapshot.grossMargin.toFixed(1)}%
            </div>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2">
              Money remaining from sales after direct business costs (Healthy rural benchmark: 25-35%).
            </p>
          </div>

          {/* Card 5: Monthly Net Cash Flow */}
          <div 
            onClick={() => setActiveMetricModal("cashFlow")}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-400 hover:shadow-xs transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
              <span className="uppercase tracking-wider">Monthly Cash Flow</span>
              <HelpCircle className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </div>
            <div className="text-2xl font-black text-blue-800 font-serif">
              {formatINR(snapshot.cashFlow)}
            </div>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2">
              Cash surplus remaining after paying current loan EMI (₹{snapshot.debtService.toLocaleString("en-IN")}).
            </p>
          </div>

          {/* Card 6: DSCR */}
          <div 
            onClick={() => setActiveMetricModal("dscr")}
            className="bg-white p-5 rounded-2xl border border-teal-200 bg-teal-50/20 shadow-2xs hover:border-teal-400 hover:shadow-xs transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-teal-800 text-xs font-bold mb-2">
              <span className="uppercase tracking-wider">DSCR Ratio</span>
              <HelpCircle className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-2xl font-black text-teal-800 font-serif">
              {snapshot.dscr.toFixed(2)}x
            </div>
            <p className="text-xs text-teal-700 mt-2 line-clamp-2">
              Debt Service Coverage Ratio. Bank standard threshold is &ge;1.50x.
            </p>
          </div>

          {/* Card 7: Working Capital Requirement */}
          <div 
            onClick={() => setActiveMetricModal("workingCapitalNeed")}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-400 hover:shadow-xs transition-all cursor-pointer group col-span-1 sm:col-span-2"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold mb-2">
              <span className="uppercase tracking-wider">Working Capital Need</span>
              <HelpCircle className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
            </div>
            <div className="text-2xl font-black text-slate-900 font-serif">
              {formatINR(snapshot.workingCapitalNeed)}
            </div>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2">
              Liquidity buffer required to maintain 25 days of inventory without running out of stock.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Charts: Revenue vs Expenses & Cash Flow Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Revenue vs Expense Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 font-serif">
              Monthly Turnover Distribution
            </h3>
            <span className="text-xs text-slate-400 font-medium">Inflows vs Outflows</span>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Revenue (Bikri)</span>
                <span className="text-emerald-700 font-bold">{formatINR(snapshot.revenue)} (100%)</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-600 rounded-full w-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Operating Costs & Purchases</span>
                <span className="text-red-700 font-bold">
                  {formatINR(snapshot.expenses)} ({((snapshot.expenses / snapshot.revenue) * 100).toFixed(0)}%)
                </span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-500 rounded-full" 
                  style={{ width: `${Math.min(100, (snapshot.expenses / snapshot.revenue) * 100)}%` }} 
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Current Loan Repayment (EMI)</span>
                <span className="text-amber-700 font-bold">
                  {formatINR(snapshot.debtService)} ({((snapshot.debtService / snapshot.revenue) * 100).toFixed(0)}%)
                </span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 rounded-full" 
                  style={{ width: `${Math.min(100, (snapshot.debtService / snapshot.revenue) * 100)}%` }} 
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Retained Cash Buffer (Surplus)</span>
                <span className="text-blue-700 font-bold">
                  {formatINR(snapshot.cashFlow)} ({((snapshot.cashFlow / snapshot.revenue) * 100).toFixed(0)}%)
                </span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 rounded-full" 
                  style={{ width: `${Math.min(100, (snapshot.cashFlow / snapshot.revenue) * 100)}%` }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Chart 2: Debt Repayment Capacity (DSCR Breakdown) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 font-serif">
              Bank Repayment Capacity (DSCR Gauge)
            </h3>
            <span className="text-xs bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded">
              {snapshot.dscr >= 1.5 ? "Bank Ready" : "Caution"}
            </span>
          </div>

          <div className="pt-2 text-xs space-y-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Monthly Operating Gross Profit:</span>
                <span>{formatINR(snapshot.grossProfit)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Existing Monthly EMI:</span>
                <span className="text-red-600 font-semibold">{formatINR(snapshot.debtService)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Remaining Net Buffer:</span>
                <span className="text-blue-700 font-semibold">{formatINR(snapshot.cashFlow)}</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl">
              <p className="font-bold text-emerald-900 text-xs">Bank Perspective:</p>
              <p className="text-slate-600 mt-1">
                Your business generates <strong>{snapshot.dscr.toFixed(2)}x</strong> the money needed to pay current debts. Banks look for at least 1.50x. This means your shop has comfortable surplus to service an additional Mudra Kishore loan tranche.
              </p>
            </div>

            <button
              onClick={() => onGoToAdvisor("Can I afford another loan?")}
              className="w-full py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Ask Vikas Mitra: "Can I afford another loan?"</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive What-If Loan Affordability Simulator */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white p-6 sm:p-7 rounded-2xl border border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-serif">
                {language === "en" ? "Interactive Loan Affordability & EMI Simulator" : "लोन और ईएमआई क्षमता कैलकुलेटर"}
              </h3>
              <p className="text-xs text-slate-400">
                {language === "en"
                  ? "Test what happens to your cash flow and DSCR before applying at the bank"
                  : "बैंक जाने से पहले देखें कि नया लोन लेने पर आपकी बचत और ईएमआई पर क्या असर होगा"}
              </p>
            </div>
          </div>

          <span className="text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full self-start sm:self-auto">
            Mudra Kishore 10% p.a.
          </span>
        </div>

        {/* Sliders and Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Controls */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Desired New Loan Amount:</span>
                </span>
                <span className="text-emerald-400 font-extrabold text-sm">{formatINR(simulatedLoanAmount)}</span>
              </div>
              <input
                type="range"
                min={20000}
                max={500000}
                step={10000}
                value={simulatedLoanAmount}
                onChange={(e) => setSimulatedLoanAmount(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>₹20,000 (Shishu)</span>
                <span>₹2,50,000</span>
                <span>₹5,00,000 (Kishore)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5">
                <span>Repayment Tenure (Months):</span>
                <span className="text-emerald-400 font-extrabold text-sm">{simulatedTenureMonths} Months ({(simulatedTenureMonths / 12).toFixed(1)} Yrs)</span>
              </div>
              <input
                type="range"
                min={12}
                max={60}
                step={6}
                value={simulatedTenureMonths}
                onChange={(e) => setSimulatedTenureMonths(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>1 Year (12m)</span>
                <span>3 Years (36m)</span>
                <span>5 Years (60m)</span>
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700/80 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-slate-900/60 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">New Monthly EMI:</span>
                <span className="text-base font-extrabold text-white">{formatINR(simEmi)}/mo</span>
              </div>
              <div className="p-2.5 bg-slate-900/60 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Total EMI (Old + New):</span>
                <span className="text-base font-extrabold text-amber-300">{formatINR(simTotalEmi)}/mo</span>
              </div>
              <div className="p-2.5 bg-slate-900/60 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Projected DSCR:</span>
                <span className={`text-base font-extrabold ${simNewDscr >= 1.5 ? "text-emerald-400" : simNewDscr >= 1.2 ? "text-amber-400" : "text-red-400"}`}>
                  {simNewDscr.toFixed(2)}x
                </span>
              </div>
              <div className="p-2.5 bg-slate-900/60 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Remaining Buffer:</span>
                <span className="text-base font-extrabold text-blue-300">{formatINR(simRemainingCashFlow)}/mo</span>
              </div>
            </div>

            {/* Verdict */}
            <div className={`p-3 rounded-lg text-xs border ${
              simNewDscr >= 1.5
                ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-200"
                : simNewDscr >= 1.2
                ? "bg-amber-950/40 border-amber-500/30 text-amber-200"
                : "bg-red-950/40 border-red-500/30 text-red-200"
            }`}>
              {simNewDscr >= 1.5 ? (
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p>
                    <strong>High Approval Probability:</strong> Even after servicing ₹{simTotalEmi.toLocaleString()} total EMI, your shop retains ₹{simRemainingCashFlow.toLocaleString()} monthly cash buffer. Meets bank benchmarks comfortably.
                  </p>
                </div>
              ) : simNewDscr >= 1.2 ? (
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <p>
                    <strong>Manageable with Longer Tenure:</strong> The debt service ratio is {simNewDscr}x. To increase bank comfort, increase tenure to 48-60 months or apply for a slightly lower loan amount.
                  </p>
                </div>
              ) : (
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <p>
                    <strong>High Debt Load:</strong> Total EMI exceeds 80% of net margin. We recommend starting with a smaller ₹50,000 Shishu tranche first to avoid cash crunch.
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                id="btn-ask-sim-advisor"
                onClick={() => onGoToAdvisor(`Can I take a loan of ₹${simulatedLoanAmount.toLocaleString()} for ${simulatedTenureMonths} months? My new EMI will be ₹${simEmi}.`)}
                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Advisor About This Loan</span>
              </button>

              <button
                type="button"
                id="btn-sim-prep-dossier"
                onClick={onGoToReport}
                className="py-2 px-3 bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Dossier</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Explanations Modal */}
      {activeMetricModal && snapshot.metricExplanations[activeMetricModal] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="p-5 bg-emerald-800 text-white flex items-center justify-between">
              <h3 className="font-bold text-base font-serif">
                {snapshot.metricExplanations[activeMetricModal].technical}
              </h3>
              <button
                onClick={() => setActiveMetricModal(null)}
                className="text-white/80 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs sm:text-sm text-slate-700">
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block mb-0.5">
                  Simple Explanation (सरल अर्थ):
                </span>
                <p className="text-slate-900 font-medium">
                  {snapshot.metricExplanations[activeMetricModal].simple}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-0.5">
                  Why it matters for your business & bank loan:
                </span>
                <p className="text-slate-600">
                  {snapshot.metricExplanations[activeMetricModal].whyItMatters}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveMetricModal(null)}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2 rounded-xl"
                >
                  Understood
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
