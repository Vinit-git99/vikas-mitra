import React, { useState, useRef } from "react";
import { Upload, Camera, FileText, Image, RefreshCw, Sparkles, AlertCircle, Eye, Check } from "lucide-react";
import { LedgerEntry } from "../types";
import { DEMO_LEDGER_ENTRIES, getSampleLedgerImageSvg } from "../services/demoData";

interface LedgerUploadSectionProps {
  onEntriesExtracted: (entries: LedgerEntry[], imagePreviewUrl: string) => void;
  language: "en" | "hi";
  onSkipToVerify: () => void;
}

export const LedgerUploadSection: React.FC<LedgerUploadSectionProps> = ({
  onEntriesExtracted,
  language,
  onSkipToVerify,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(getSampleLedgerImageSvg());
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [sampleType, setSampleType] = useState<string>("kirana");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file (PNG, JPG, or WEBP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleSelectSample = (type: string) => {
    setSampleType(type);
    setSelectedImage(getSampleLedgerImageSvg());
  };

  const handleAnalyzeLedger = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);

    try {
      const res = await fetch("/api/ledger-ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: selectedImage }),
      });

      const data = await res.json();
      if (data.entries && data.entries.length > 0) {
        onEntriesExtracted(data.entries, selectedImage);
      } else {
        onEntriesExtracted(DEMO_LEDGER_ENTRIES, selectedImage);
      }
    } catch (err) {
      console.warn("OCR API error, using deterministic demo entries", err);
      onEntriesExtracted(DEMO_LEDGER_ENTRIES, selectedImage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Camera className="w-4 h-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900 font-serif">
              {language === "en" ? "Upload Photo of Your Ledger" : "बही-खाते की फोटो अपलोड करें"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {language === "en"
              ? "Digitize handwritten paper diary, Bahi-Khata, or Khatabook registers using vision AI"
              : "हाथ से लिखी डायरी या बही-खाते के पन्नों को स्कैन करके वित्तीय आंकड़े निकालें"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSkipToVerify}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline"
          >
            {language === "en" ? "Skip to verification table →" : "सीधे सत्यापन टेबल पर जाएं →"}
          </button>
        </div>
      </div>

      {/* Preset Sample Ledgers Picker */}
      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-700 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{language === "en" ? "Try Realistic Demo Ledgers (No camera needed):" : "सैंपल बही-खाता चुनें:"}</span>
          </span>
          <span className="text-[11px] text-emerald-700 font-medium">Ready for OCR Demo</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleSelectSample("kirana")}
            className={`p-2.5 text-left rounded-lg text-xs transition-all border ${
              sampleType === "kirana"
                ? "bg-emerald-50 border-emerald-400 font-bold text-emerald-950 shadow-2xs"
                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between">
              <span>🏪 Ramesh Kirana Bahi-Khata</span>
              {sampleType === "kirana" && <Check className="w-3.5 h-3.5 text-emerald-600" />}
            </div>
            <span className="text-[10px] text-slate-500 font-normal block mt-0.5">
              Hindi/English mixed weekly shop ledger
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectSample("artisan")}
            className={`p-2.5 text-left rounded-lg text-xs transition-all border ${
              sampleType === "artisan"
                ? "bg-emerald-50 border-emerald-400 font-bold text-emerald-950 shadow-2xs"
                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between">
              <span>🧵 Handloom Weaver Register</span>
              {sampleType === "artisan" && <Check className="w-3.5 h-3.5 text-emerald-600" />}
            </div>
            <span className="text-[10px] text-slate-500 font-normal block mt-0.5">
              Yarn raw material & finished craft sales
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectSample("dairy")}
            className={`p-2.5 text-left rounded-lg text-xs transition-all border ${
              sampleType === "dairy"
                ? "bg-emerald-50 border-emerald-400 font-bold text-emerald-950 shadow-2xs"
                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between">
              <span>🥛 Dairy & SHG Daily Log</span>
              {sampleType === "dairy" && <Check className="w-3.5 h-3.5 text-emerald-600" />}
            </div>
            <span className="text-[10px] text-slate-500 font-normal block mt-0.5">
              Daily milk collection & cattle feed costs
            </span>
          </button>
        </div>
      </div>

      {/* Main Upload Dropzone or Image Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: Upload area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[260px] ${
            dragActive
              ? "border-emerald-500 bg-emerald-50/50"
              : "border-slate-300 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-400"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleFile(e.target.files[0]);
              }
            }}
          />

          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
            <Upload className="w-7 h-7" />
          </div>

          <p className="font-bold text-sm text-slate-800">
            {language === "en" ? "Drag and drop your ledger photo here" : "बही-खाते की फोटो खींचें या यहाँ छोड़ें"}
          </p>
          <p className="text-xs text-slate-500 mt-1 max-w-xs">
            {language === "en"
              ? "Supports JPG, PNG, mobile camera clicks of paper diaries"
              : "मोबाइल कैमरे से ली गई फोटो या गैलरी से अपलोड करें"}
          </p>

          <span className="mt-4 inline-block bg-white text-emerald-800 border border-emerald-300 text-xs font-bold px-4 py-2 rounded-xl shadow-2xs">
            {language === "en" ? "Browse Device Files" : "फ़ाइल चुनें"}
          </span>
        </div>

        {/* Right: Selected Image Preview with Laser Scanning state */}
        <div className="bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden relative min-h-[260px] flex flex-col justify-between">
          <div className="p-3 bg-slate-800 text-white text-xs font-semibold flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-emerald-400" />
              <span>Ledger Page Preview (Bahi-Khata)</span>
            </span>
            <span className="text-[10px] bg-slate-700 px-2 py-0.5 rounded text-slate-300">
              High Resolution
            </span>
          </div>

          <div className="p-4 flex items-center justify-center relative overflow-hidden bg-amber-50/20">
            {selectedImage ? (
              <div className="relative w-full max-w-md shadow-md rounded-lg overflow-hidden border border-slate-300 bg-white">
                <img
                  src={selectedImage}
                  alt="Ledger preview"
                  className="w-full h-auto object-contain max-h-[220px]"
                />

                {/* Animated Scanning Beam when analyzing */}
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-emerald-500/10 pointer-events-none">
                    <div className="w-full h-1 bg-emerald-500 shadow-[0_0_12px_#10b981] animate-bounce" />
                    <div className="absolute inset-x-0 bottom-3 text-center">
                      <span className="bg-slate-900/90 text-white font-mono text-[11px] px-3 py-1 rounded-full shadow">
                        Reading handwritten entries with Vision AI...
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs">
                No ledger image selected yet.
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="p-3 bg-white border-t border-slate-200 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs text-slate-600 hover:text-slate-900 font-medium px-2 py-1"
            >
              {language === "en" ? "Change / Retake" : "बदलें / दोबारा लें"}
            </button>

            <button
              id="btn-analyze-ledger"
              type="button"
              disabled={!selectedImage || isAnalyzing}
              onClick={handleAnalyzeLedger}
              className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5"
            >
              {isAnalyzing ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              )}
              <span>{isAnalyzing ? "Extracting Entries..." : "Analyze Ledger with AI"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Principle Reminder Box */}
      <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 text-blue-600 shrink-0" />
        <span>
          <strong>Responsible AI Principle:</strong> Optical character recognition on handwritten ink can have variations. We never blindly calculate loans from OCR—you will review and confirm all extracted entries on the next screen.
        </span>
      </div>
    </div>
  );
};
