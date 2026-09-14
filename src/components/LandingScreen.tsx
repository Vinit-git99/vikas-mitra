import React from "react";
import { Mic, FileSpreadsheet, ShieldCheck, ArrowRight, Play, Sparkles, Award, CheckCircle2, ChevronRight, Store, BookOpenCheck } from "lucide-react";

interface LandingScreenProps {
  onStart: () => void;
  onTryDemo: () => void;
  onDirectLedger: () => void;
  language: "en" | "hi";
}

export const LandingScreen: React.FC<LandingScreenProps> = ({
  onStart,
  onTryDemo,
  onDirectLedger,
  language,
}) => {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-teal-50/40 to-white pt-10 pb-16 rounded-3xl border border-emerald-100 shadow-xs px-6 sm:px-12 text-center max-w-5xl mx-auto mt-4">
        {/* Decorative subtle background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-r from-emerald-200/30 to-teal-200/30 blur-3xl -z-10 pointer-events-none rounded-full" />

        {/* SIH 2026 Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/90 text-emerald-900 border border-emerald-300 text-xs font-semibold mb-6 shadow-xs">
          <Award className="w-3.5 h-3.5 text-emerald-700" />
          <span>Smart India Hackathon 2026 • Problem Statement SIH26091</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-3xl mx-auto font-serif">
          {language === "en" ? (
            <>
              Grow your business with a <span className="text-emerald-700">financial Saathi</span>
            </>
          ) : (
            <>
              अपने व्यवसाय को आगे बढ़ाएं एक <span className="text-emerald-700">वित्तीय साथी</span> के साथ
            </>
          )}
        </h1>

        {/* Subheading */}
        <p className="mt-4 text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
          {language === "en"
            ? "Turn your daily business records into financial insights, loan readiness and government scheme recommendations."
            : "अपने दैनिक बही-खाते के पन्नों को आसान वित्तीय विश्लेषण, ऋण योग्यता और सरकारी योजनाओं की सिफारिशों में बदलें।"}
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            id="btn-start-primary"
            onClick={onStart}
            className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base px-7 py-3.5 rounded-xl shadow-md shadow-emerald-700/20 hover:shadow-lg transition-all active:scale-95"
          >
            <span>{language === "en" ? "Start with Vikas Mitra" : "विकास मित्र शुरू करें"}</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            id="btn-try-demo-hero"
            onClick={onTryDemo}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-base px-6 py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95 border border-amber-400"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>{language === "en" ? "Try Demo (Ramesh Store)" : "डेमो देखें (रमेश किराना)"}</span>
          </button>
        </div>

        {/* Trust Statement */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-100/60 py-1.5 px-4 rounded-full w-fit mx-auto border border-emerald-200/70">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>{language === "en" ? "Designed for rural micro-entrepreneurs" : "ग्रामीण व छोटे सूक्ष्म उद्यमियों के लिए विशेष रूप से निर्मित"}</span>
        </div>
      </section>

      {/* 3 Core Feature Cards */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 mb-5 group-hover:scale-110 transition-transform">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 font-serif">
              {language === "en" ? "1. Speak Naturally" : "1. बोलकर बताएं"}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {language === "en"
                ? "Tell Vikas Mitra about your business using your voice. Speak freely in Hindi, Hinglish, or English without filling complex forms."
                : "अपनी भाषा में बोलें। कोई कठिन फॉर्म भरने की जरूरत नहीं है—बस अपनी दैनिक बिक्री और खर्च बताएं।"}
            </p>
            <div className="mt-4 text-xs font-semibold text-emerald-700 flex items-center gap-1">
              <span>"मेरी दुकान की बिक्री 80 हज़ार है..."</span>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 mb-5 group-hover:scale-110 transition-transform">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 font-serif">
              {language === "en" ? "2. Digitize Your Ledger" : "2. बही-खाता डिजिटाइज़ करें"}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {language === "en"
                ? "Upload a photo of your handwritten records. Our AI extracts income, purchases, and loan EMIs, followed by a simple human-verification check."
                : "अपने हाथ से लिखे बही-खाते या डायरी की फोटो अपलोड करें। एआई तुरंत बिक्री और खर्च के आंकड़े निकालता है।"}
            </p>
            <button 
              onClick={onDirectLedger}
              className="mt-4 text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              <span>{language === "en" ? "View sample bahi-khata →" : "सैंपल बही-खाता देखें →"}</span>
            </button>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 mb-5 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 text-amber-700" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2 font-serif">
              {language === "en" ? "3. Know Your Options" : "3. अपने विकल्प जानें"}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {language === "en"
                ? "Understand your financial health and discover suitable schemes. View your indicative credit readiness and get bank-ready summaries."
                : "अपना क्रेडिट स्कोर और ऋण चुकाने की क्षमता समझें। पीएम मुद्रा, पीएम स्वनिधि जैसी सरकारी योजनाओं से सीधे जुड़ें।"}
            </p>
            <div className="mt-4 text-xs font-semibold text-amber-800 flex items-center gap-1">
              <span>Mudra • SVANidhi • PMEGP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended 2-3 Minute Hackathon Demo Roadmap */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-700 pb-5 mb-5">
            <div>
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
                Hackathon Demo Flow (2-3 Minutes)
              </span>
              <h2 className="text-xl font-bold text-white font-serif mt-1">
                How Judges Can Experience Vikas Mitra
              </h2>
            </div>
            <button
              onClick={onTryDemo}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Launch Demo Sequence</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center text-xs">
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold inline-flex items-center justify-center text-[10px] mb-2">1</span>
              <p className="font-semibold text-white">Speak</p>
              <p className="text-[10px] text-slate-400 mt-1">Voice in Hindi/Hinglish</p>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold inline-flex items-center justify-center text-[10px] mb-2">2</span>
              <p className="font-semibold text-white">Upload</p>
              <p className="text-[10px] text-slate-400 mt-1">Paper ledger photo</p>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold inline-flex items-center justify-center text-[10px] mb-2">3</span>
              <p className="font-semibold text-white">Verify</p>
              <p className="text-[10px] text-slate-400 mt-1">Check OCR entries</p>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold inline-flex items-center justify-center text-[10px] mb-2">4</span>
              <p className="font-semibold text-white">Analyze</p>
              <p className="text-[10px] text-slate-400 mt-1">Deterministic math</p>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold inline-flex items-center justify-center text-[10px] mb-2">5</span>
              <p className="font-semibold text-white">Advise</p>
              <p className="text-[10px] text-slate-400 mt-1">Grounded Q&A</p>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold inline-flex items-center justify-center text-[10px] mb-2">6</span>
              <p className="font-semibold text-white">Schemes</p>
              <p className="text-[10px] text-slate-400 mt-1">Mudra & SVANidhi</p>
            </div>
            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold inline-flex items-center justify-center text-[10px] mb-2">7</span>
              <p className="font-semibold text-white">Report</p>
              <p className="text-[10px] text-slate-400 mt-1">Bank-ready PDF/Print</p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900 font-serif text-center mb-6">
            {language === "en" ? "Who is Vikas Mitra Built For?" : "विकास मित्र किसके लिए है?"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
              <span className="text-2xl mb-1 block">🏪</span>
              <p className="font-bold text-sm text-slate-800">Village Shopkeepers</p>
              <p className="text-xs text-slate-500 mt-0.5">Kirana & General Stores</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
              <span className="text-2xl mb-1 block">🛒</span>
              <p className="font-bold text-sm text-slate-800">Street Vendors</p>
              <p className="text-xs text-slate-500 mt-0.5">Daily Thela & Hawkers</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
              <span className="text-2xl mb-1 block">🧵</span>
              <p className="font-bold text-sm text-slate-800">Artisans & Craftsmen</p>
              <p className="text-xs text-slate-500 mt-0.5">Weavers & Tailors</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-2xs">
              <span className="text-2xl mb-1 block">🥛</span>
              <p className="font-bold text-sm text-slate-800">Self-Help Groups (SHGs)</p>
              <p className="text-xs text-slate-500 mt-0.5">Dairy & Micro-producers</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
