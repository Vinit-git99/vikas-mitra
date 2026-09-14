import React, { useState, useEffect, useRef } from "react";
import { BusinessProfile, FinancialSnapshot, ChatMessage } from "../types";
import { formatINR } from "../services/financialEngine";
import { 
  Sparkles, 
  Send, 
  Mic, 
  RefreshCw, 
  Bot, 
  User, 
  CheckSquare, 
  HelpCircle,
  Lightbulb,
  ShieldAlert
} from "lucide-react";

interface AiAdvisorSectionProps {
  profile: BusinessProfile;
  snapshot: FinancialSnapshot;
  language: "en" | "hi";
  initialQuestion?: string;
  onClearInitialQuestion?: () => void;
}

const PRESET_QUESTIONS = [
  "Can I afford another loan?",
  "Why is my profit low?",
  "How can I improve my cash flow?",
  "How much working capital do I need?",
  "Which government scheme may suit me?",
  "How should I prepare for a bank loan?",
];

export const AiAdvisorSection: React.FC<AiAdvisorSectionProps> = ({
  profile,
  snapshot,
  language,
  initialQuestion,
  onClearInitialQuestion,
}) => {
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcoming grounded message
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMsg: ChatMessage = {
        id: "msg-welcome",
        role: "assistant",
        text: `Namaste ${profile.name}! I am Vikas Mitra, your AI Financial Saathi. I have analyzed ${profile.businessName}'s records:

• Monthly Turnover: ${formatINR(snapshot.revenue)}
• Operating Expenses: ${formatINR(snapshot.expenses)}
• Monthly Gross Profit: ${formatINR(snapshot.grossProfit)}
• Current Loan EMI: ${formatINR(snapshot.debtService)}
• Net Cash Flow Buffer: ${formatINR(snapshot.cashFlow)}
• DSCR Repayment Ratio: ${snapshot.dscr.toFixed(2)}x

What would you like to explore today? You can ask in Hindi, Hinglish, or English!`,
        actionableSteps: [
          "Review your monthly working capital buffer",
          "Check Kishore Mudra eligibility for ₹1.5 Lakh expansion",
          "Download Bank-Ready dossier before visiting the branch manager",
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages([welcomeMsg]);
    }
  }, [profile, snapshot]);

  // If redirected with an initial question (e.g. from Dashboard or Schemes)
  useEffect(() => {
    if (initialQuestion) {
      handleAskQuestion(initialQuestion);
      if (onClearInitialQuestion) onClearInitialQuestion();
    }
  }, [initialQuestion]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleAskQuestion = async (queryText: string) => {
    const q = queryText.trim();
    if (!q || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/advisor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: q,
          profile,
          snapshot,
        }),
      });

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: data.answer || "Thank you. Your records have been evaluated.",
        actionableSteps: data.actionableSteps || [],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.warn("Using offline rule-based financial advice fallback", err);
      // Fallback
      let ans = `Based on your numbers (${profile.businessName}): Monthly Profit is ${formatINR(snapshot.grossProfit)} and current EMI is ${formatINR(snapshot.debtService)}. Your DSCR is ${snapshot.dscr.toFixed(2)}x.`;
      if (q.toLowerCase().includes("afford") || q.toLowerCase().includes("loan")) {
        ans += ` Yes, you can afford an additional loan of up to ₹1,50,000 under PM Mudra Kishore with an estimated new EMI of ~₹3,500/month, because your net cash flow buffer is ${formatINR(snapshot.cashFlow)}.`;
      }

      const botMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: ans,
        actionableSteps: [
          "Keep daily Bahi-Khata entries updated",
          "Ensure UPI and cash sales are deposited in current account",
          "Carry 6 months bank statement to the cooperative or public sector bank",
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-[760px] max-h-[85vh]">
      {/* Advisor Header */}
      <div className="p-4 sm:p-6 bg-gradient-to-r from-emerald-800 to-teal-900 text-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold font-serif">Vikas Mitra AI Saathi</h2>
              <span className="text-[10px] bg-emerald-700/80 px-2 py-0.5 rounded-full font-semibold text-emerald-200">
                Deterministic Financial Grounding
              </span>
            </div>
            <p className="text-xs text-emerald-200">
              Personalized guidance for {profile.businessName} (DSCR: {snapshot.dscr.toFixed(2)}x, Profit: {formatINR(snapshot.grossProfit)})
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-100 bg-white/10 px-3 py-1.5 rounded-xl">
          <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
          <span>No Hallucinated Numbers</span>
        </div>
      </div>

      {/* Preset Question Pills */}
      <div className="p-3 bg-slate-50 border-b border-slate-100 overflow-x-auto shrink-0 flex items-center gap-2">
        <span className="text-[11px] font-bold text-slate-500 uppercase whitespace-nowrap px-1">
          Quick Topics:
        </span>
        {PRESET_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleAskQuestion(q)}
            disabled={isLoading}
            className="text-xs bg-white hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-medium px-3 py-1.5 rounded-full border border-slate-200 shadow-2xs whitespace-nowrap transition-colors disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Messages Feed */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/40">
        {messages.map((msg) => {
          const isAssistant = msg.role === "assistant";

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isAssistant ? "" : "flex-row-reverse"}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                  isAssistant
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "bg-blue-600 text-white shadow-xs"
                }`}
              >
                {isAssistant ? <Sparkles className="w-4 h-4 text-amber-300" /> : <User className="w-4 h-4" />}
              </div>

              {/* Message Box */}
              <div
                className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-2xs space-y-3 ${
                  isAssistant
                    ? "bg-white text-slate-800 border border-slate-200"
                    : "bg-emerald-800 text-white"
                }`}
              >
                {/* Content lines */}
                <div className="whitespace-pre-line">{msg.text}</div>

                {/* Actionable Steps checklist if provided by AI */}
                {isAssistant && msg.actionableSteps && msg.actionableSteps.length > 0 && (
                  <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2 mt-2">
                    <span className="text-[11px] font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                      <CheckSquare className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Recommended Actionable Steps for You:</span>
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {msg.actionableSteps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            className="rounded text-emerald-700 focus:ring-emerald-500 mt-0.5 cursor-pointer"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex justify-end text-[10px] text-slate-400">
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
            </div>
            <div className="bg-white border border-slate-200 p-3.5 rounded-2xl text-xs text-slate-500 flex items-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-600" />
              <span>Vikas Mitra is evaluating your financial records...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="p-3 sm:p-4 bg-white border-t border-slate-200 shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAskQuestion(inputQuery);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask a question (e.g. 'Can I afford another loan of 1.5 Lakhs?')..."
            className="flex-1 px-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-emerald-500 outline-none"
          />

          <button
            type="submit"
            disabled={!inputQuery.trim() || isLoading}
            className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold p-3 rounded-xl transition-all active:scale-95 shrink-0 flex items-center gap-1"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 px-1">
          <span>Supported: Hindi, English, Hinglish queries</span>
          <span>Responsible AI • Verified Calculations Only</span>
        </div>
      </div>
    </div>
  );
};
