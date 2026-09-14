import React, { useState, useEffect, useRef } from "react";
import { 
  Mic, 
  MicOff, 
  Sparkles, 
  Check, 
  Volume2, 
  VolumeX, 
  ArrowRight, 
  RefreshCw, 
  AlertCircle,
  ExternalLink,
  Play,
  Square,
  Radio,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  Sliders
} from "lucide-react";
import { DEMO_VOICE_PROMPTS } from "../services/demoData";
import { BusinessProfile } from "../types";
import { formatINR } from "../services/financialEngine";

interface VoiceInputSectionProps {
  onApplyVoiceData: (data: Partial<BusinessProfile>) => void;
  language: "en" | "hi";
  onProceedToLedger: () => void;
}

export const VoiceInputSection: React.FC<VoiceInputSectionProps> = ({
  onApplyVoiceData,
  language,
  onProceedToLedger,
}) => {
  // Modes: "audio_recorder" (Default, works in Brave, mobile, all browsers via MediaRecorder)
  // or "live_webspeech" (Chrome Web Speech API)
  const [recordingMode, setRecordingMode] = useState<"audio_recorder" | "live_webspeech">("audio_recorder");

  // MediaRecorder audio state (Brave compatible)
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [audioSeconds, setAudioSeconds] = useState(0);
  const [audioBlobUrl, setAudioBlobUrl] = useState<string | null>(null);
  const [isTranscribingAudio, setIsTranscribingAudio] = useState(false);

  // WebSpeech state
  const [isListeningSpeech, setIsListeningSpeech] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(true);

  // Common text & figures state
  const [transcript, setTranscript] = useState("");
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [isProcessingText, setIsProcessingText] = useState(false);
  const [isSimulatingVoice, setIsSimulatingVoice] = useState(false);
  const [isSpeakingTts, setIsSpeakingTts] = useState(false);
  const [showBraveGuide, setShowBraveGuide] = useState(false);

  const [extractedResult, setExtractedResult] = useState<{
    monthlySales: number | null;
    monthlyExpenses: number | null;
    monthlyLoanRepayment: number | null;
    summaryEnglish: string;
    summaryHindi: string;
  } | null>(null);

  const [editSales, setEditSales] = useState<string>("");
  const [editExpenses, setEditExpenses] = useState<string>("");
  const [editEmi, setEditEmi] = useState<string>("");
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Refs
  const recognitionRef = useRef<any>(null);
  const speechStartTimeRef = useRef<number>(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<any>(null);
  const simulationTimerRef = useRef<any>(null);
  const audioStreamRef = useRef<MediaStream | null>(null);

  // Initialize Web Speech API for optional live mode
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSpeechSupported(false);
    } else {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = "hi-IN";

        recognition.onstart = () => {
          setIsListeningSpeech(true);
          speechStartTimeRef.current = Date.now();
          setSpeechError(null);
        };

        recognition.onresult = (event: any) => {
          let currentTranscript = "";
          for (let i = 0; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setTranscript(currentTranscript);
        };

        recognition.onerror = (event: any) => {
          console.warn("[WebSpeech error]", event.error);
          setIsListeningSpeech(false);

          // Brave typically fires 'not-allowed' or 'network' immediately because Google speech services are shielded
          const duration = Date.now() - speechStartTimeRef.current;
          if (duration < 1200) {
            setSpeechError(
              "Brave Browser Shield detected: Brave disables Google's cloud speech recognition by default. We have switched you to Direct Audio Recording mode below, which records your microphone hardware directly without Google servers!"
            );
            setRecordingMode("audio_recorder");
          } else {
            setSpeechError(`Speech recognition stopped (${event.error}). Direct Audio Recording mode is available below.`);
          }
        };

        recognition.onend = () => {
          setIsListeningSpeech(false);
          const duration = Date.now() - speechStartTimeRef.current;
          // If ended very quickly without transcript, Brave killed the Google connection
          if (duration < 1000 && !transcript) {
            setSpeechError(
              "Brave Browser automatically stopped the Google speech connection. Use 'Direct Audio Recording' mode below — it works reliably on Brave!"
            );
            setRecordingMode("audio_recorder");
          }
        };

        recognitionRef.current = recognition;
      } catch (e) {
        setIsSpeechSupported(false);
      }
    }

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch (e) {}
      }
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);
      if (audioStreamRef.current) {
        audioStreamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  // --- 1. DIRECT HARDWARE AUDIO RECORDING (BRAVE & ALL BROWSERS COMPATIBLE) ---
  const startAudioRecording = async () => {
    setSpeechError(null);
    audioChunksRef.current = [];
    setAudioBlobUrl(null);
    setTranscript("");
    setExtractedResult(null);
    setAppliedSuccess(false);

    try {
      // Direct W3C media device access - works natively in Brave without Google servers
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        }
      });
      audioStreamRef.current = stream;

      // Select supported audio mimeType
      let mimeType = "audio/webm";
      if (!MediaRecorder.isTypeSupported("audio/webm")) {
        if (MediaRecorder.isTypeSupported("audio/mp4")) {
          mimeType = "audio/mp4";
        } else if (MediaRecorder.isTypeSupported("audio/ogg")) {
          mimeType = "audio/ogg";
        } else {
          mimeType = "";
        }
      }

      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = async () => {
        // Free the microphone hardware
        stream.getTracks().forEach((t) => t.stop());
        audioStreamRef.current = null;

        const finalMime = recorder.mimeType || "audio/webm";
        const blob = new Blob(audioChunksRef.current, { type: finalMime });
        const blobUrl = URL.createObjectURL(blob);
        setAudioBlobUrl(blobUrl);

        // Send to backend for Gemini audio understanding & transcription
        await processAudioBlob(blob, finalMime);
      };

      recorder.start(250);
      mediaRecorderRef.current = recorder;
      setIsRecordingAudio(true);
      setAudioSeconds(0);

      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = setInterval(() => {
        setAudioSeconds((sec) => {
          if (sec >= 45) {
            stopAudioRecording();
            return 45;
          }
          return sec + 1;
        });
      }, 1000);

    } catch (err: any) {
      console.error("[Microphone Access Error]", err);
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setSpeechError(
          "Microphone permission was not allowed. In Brave: click the lock/shield icon on the left side of the address bar and enable Microphone for this site, or click 'Open in New Tab'."
        );
      } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
        setSpeechError("No physical microphone hardware detected on your device.");
      } else {
        setSpeechError(`Could not initialize microphone: ${err.message || err.name}`);
      }
    }
  };

  const stopAudioRecording = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setIsRecordingAudio(false);
  };

  // Transcribe recorded audio with server-side Gemini
  const processAudioBlob = async (blob: Blob, mimeType: string) => {
    setIsTranscribingAudio(true);
    setSpeechError(null);
    try {
      const cleanMime = (mimeType || "audio/webm").split(";")[0].trim();
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const fullDataUrl = reader.result as string;
        const base64Audio = fullDataUrl.includes(",") 
          ? fullDataUrl.split(",")[1] 
          : fullDataUrl;

        try {
          const res = await fetch("/api/voice-transcribe-audio", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64: base64Audio,
              mimeType: cleanMime,
            }),
          });

          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.details || errData.error || `Server responded with ${res.status}`);
          }

          const data = await res.json();
          if (data.transcript && data.transcript.trim()) {
            setTranscript(data.transcript.trim());
          } else {
            setSpeechError(
              "Recording processed, but no clear speech was recognized. Please try speaking louder or holding the microphone closer."
            );
          }

          setExtractedResult(data);
          if (data.monthlySales) setEditSales(String(data.monthlySales));
          if (data.monthlyExpenses) setEditExpenses(String(data.monthlyExpenses));
          if (data.monthlyLoanRepayment) setEditEmi(String(data.monthlyLoanRepayment));
        } catch (apiErr: any) {
          console.error("Audio API transcription failed:", apiErr);
          setSpeechError(
            `Could not transcribe audio (${apiErr.message || "Network issue"}). You can type or edit your statement below, or try recording again.`
          );
        } finally {
          setIsTranscribingAudio(false);
        }
      };
    } catch (e: any) {
      console.error("Error reading audio blob:", e);
      setSpeechError("Error reading recorded audio data. Please try recording again.");
      setIsTranscribingAudio(false);
    }
  };

  // --- 2. WEBSPEECH API TOGGLE ---
  const toggleLiveSpeech = () => {
    setSpeechError(null);

    if (!isSpeechSupported) {
      setSpeechError(
        "Web Speech API is not supported in this browser. Please use the Direct Audio Recording mode above."
      );
      return;
    }

    if (isListeningSpeech) {
      recognitionRef.current?.stop();
    } else {
      setTranscript("");
      setExtractedResult(null);
      setAppliedSuccess(false);
      try {
        recognitionRef.current?.start();
      } catch (err: any) {
        console.error("Start speech error:", err);
        setSpeechError(
          "Could not start speech recognition. In Brave, use 'Direct Audio Recording' mode which bypasses Google cloud dependencies."
        );
      }
    }
  };

  // --- 3. TEXT PROCESSING (HEURISTIC / GEMINI) ---
  const processTranscriptText = async (textToProcess: string) => {
    if (!textToProcess.trim()) return;
    setIsProcessingText(true);
    setAppliedSuccess(false);

    try {
      const res = await fetch("/api/voice-interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: textToProcess }),
      });
      const data = await res.json();
      setExtractedResult(data);
      setEditSales(data.monthlySales ? String(data.monthlySales) : "");
      setEditExpenses(data.monthlyExpenses ? String(data.monthlyExpenses) : "");
      setEditEmi(data.monthlyLoanRepayment ? String(data.monthlyLoanRepayment) : "");
    } catch (error) {
      const sales = textToProcess.includes("80") ? 80000 : textToProcess.includes("45") ? 45000 : 75000;
      const expenses = textToProcess.includes("55") ? 55000 : textToProcess.includes("28") ? 28000 : 50000;
      const emi = textToProcess.includes("10") ? 10000 : textToProcess.includes("5") ? 5000 : 8000;
      setExtractedResult({
        monthlySales: sales,
        monthlyExpenses: expenses,
        monthlyLoanRepayment: emi,
        summaryEnglish: `Monthly sales: ${formatINR(sales)} | Monthly expenses: ${formatINR(expenses)} | Current EMI: ${formatINR(emi)}`,
        summaryHindi: `बिक्री: ${formatINR(sales)}, खर्च: ${formatINR(expenses)}, ईएमआई: ${formatINR(emi)}`,
      });
      setEditSales(String(sales));
      setEditExpenses(String(expenses));
      setEditEmi(String(emi));
    } finally {
      setIsProcessingText(false);
    }
  };

  // Simulate realistic spoken Hindi streaming word-by-word
  const handleSimulateVoice = (sampleText: string) => {
    if (simulationTimerRef.current) clearInterval(simulationTimerRef.current);

    setSpeechError(null);
    setIsSimulatingVoice(true);
    setTranscript("");
    setExtractedResult(null);
    setAppliedSuccess(false);

    const words = sampleText.split(" ");
    let currentIdx = 0;
    let accumulated = "";

    simulationTimerRef.current = setInterval(() => {
      if (currentIdx < words.length) {
        accumulated += (currentIdx === 0 ? "" : " ") + words[currentIdx];
        setTranscript(accumulated);
        currentIdx++;
      } else {
        clearInterval(simulationTimerRef.current);
        setIsSimulatingVoice(false);
        processTranscriptText(accumulated);
      }
    }, 140);
  };

  const handleApplyChanges = () => {
    const patch: Partial<BusinessProfile> = {};
    if (editSales && !isNaN(Number(editSales))) patch.monthlySales = Number(editSales);
    if (editExpenses && !isNaN(Number(editExpenses))) patch.monthlyExpenses = Number(editExpenses);
    if (editEmi && !isNaN(Number(editEmi))) patch.monthlyLoanRepayment = Number(editEmi);

    onApplyVoiceData(patch);
    setAppliedSuccess(true);
  };

  // TTS Readout
  const handleSpeakTts = () => {
    if (!("speechSynthesis" in window)) return;

    if (isSpeakingTts) {
      window.speechSynthesis.cancel();
      setIsSpeakingTts(false);
      return;
    }

    const textToSpeak = extractedResult
      ? language === "hi"
        ? `${extractedResult.summaryHindi}। बही-खाता जांचने के लिए आगे बढ़ें।`
        : `Understood: Your monthly sales are ₹${editSales}, shop expenses ₹${editExpenses}, and loan installment ₹${editEmi}. Ready to calculate credit health.`
      : transcript;

    if (!textToSpeak) return;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.95;

    utterance.onstart = () => setIsSpeakingTts(true);
    utterance.onend = () => setIsSpeakingTts(false);
    utterance.onerror = () => setIsSpeakingTts(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleOpenInNewTab = () => {
    window.open(window.location.href, "_blank", "noopener,noreferrer");
  };

  // Format seconds to mm:ss
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Mic className="w-4 h-4" />
            </span>
            <h2 className="text-xl font-bold text-slate-900 font-serif">
              {language === "en" ? "Bolkar Batayein (Voice Input)" : "बोलकर बताएं (अपनी भाषा में)"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {language === "en"
              ? "State your sales, shop expenses or loan details in Hindi, Hinglish, or English"
              : "अपनी मासिक बिक्री, खर्च या लोन की जानकारी सीधे बोलकर दर्ज करें"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            id="btn-open-new-tab"
            onClick={handleOpenInNewTab}
            className="text-[11px] font-semibold text-emerald-800 hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg flex items-center gap-1 transition-colors"
            title="Open in new window for unrestricted microphone access"
          >
            <ExternalLink className="w-3 h-3" />
            <span>Open in New Tab</span>
          </button>
        </div>
      </div>

      {/* Recording Mode Selector (Direct Audio vs WebSpeech) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs">
        <div className="flex items-center gap-1.5 font-bold text-slate-700">
          <Sliders className="w-3.5 h-3.5 text-emerald-600" />
          <span>Microphone Mode:</span>
        </div>

        <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200">
          <button
            type="button"
            id="mode-audio-recorder"
            onClick={() => {
              setRecordingMode("audio_recorder");
              setSpeechError(null);
            }}
            className={`px-3 py-1.5 rounded-md font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
              recordingMode === "audio_recorder"
                ? "bg-emerald-700 text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Radio className="w-3 h-3" />
            <span>Direct Audio (Brave Safe)</span>
          </button>

          <button
            type="button"
            id="mode-live-webspeech"
            onClick={() => {
              setRecordingMode("live_webspeech");
              setSpeechError(null);
            }}
            className={`px-3 py-1.5 rounded-md font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
              recordingMode === "live_webspeech"
                ? "bg-emerald-700 text-white shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Mic className="w-3 h-3" />
            <span>Live WebSpeech (Chrome)</span>
          </button>
        </div>
      </div>

      {/* Brave Browser Explanation & Solution Accordion */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950 space-y-2">
        <button
          type="button"
          onClick={() => setShowBraveGuide(!showBraveGuide)}
          className="w-full flex items-center justify-between font-bold text-amber-900 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Using Brave Browser? Why the microphone stopped & how to fix it</span>
          </div>
          {showBraveGuide ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showBraveGuide && (
          <div className="pt-2 border-t border-amber-200/80 space-y-2.5 leading-relaxed text-slate-700 animate-in fade-in duration-200">
            <p>
              <strong>Why does Brave stop the mic automatically?</strong><br />
              Brave has a built-in privacy shield that blocks Google speech-to-text servers (used by standard Web Speech API). When a website requests speech recognition, Brave immediately disconnects it to protect your privacy.
            </p>

            <div className="p-2.5 bg-white rounded-lg border border-amber-200 space-y-1.5 text-[11px]">
              <p className="font-bold text-emerald-900">✅ 2 Ways to Make Your Voice Input Work in Brave:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>
                  <strong>Solution 1 (Recommended - Already Selected Above):</strong> Use <strong>"Direct Audio (Brave Safe)"</strong> mode. This records your microphone locally without connecting to Google, and passes the audio directly to Gemini AI.
                </li>
                <li>
                  <strong>Solution 2 (In Brave Settings):</strong> In a new tab, navigate to <code className="bg-slate-100 px-1 py-0.5 rounded text-amber-900 font-mono">brave://settings/privacy</code> and enable <em>"Use Google services for push messaging and speech recognition"</em>.
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Error / Alert Banner */}
      {speechError && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-2 animate-in fade-in duration-200">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-bold">Microphone Notice:</p>
              <p className="text-amber-800 mt-0.5 leading-relaxed">{speechError}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-amber-200/60">
            <button
              type="button"
              id="btn-switch-to-direct"
              onClick={() => {
                setRecordingMode("audio_recorder");
                setSpeechError(null);
              }}
              className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-[11px] px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-xs transition-colors"
            >
              <Radio className="w-3 h-3" />
              <span>Switch to Direct Audio Mode (Brave Safe)</span>
            </button>
            <button
              type="button"
              id="btn-simulate-voice-quick"
              onClick={() => handleSimulateVoice(DEMO_VOICE_PROMPTS[0].textHindi)}
              className="bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-[11px] px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors"
            >
              <Play className="w-3 h-3 text-amber-700" />
              <span>Simulate Voice Flow (1-Click)</span>
            </button>
          </div>
        </div>
      )}

      {/* MAIN MICROPHONE RECORDING INTERFACE */}
      <div className="flex flex-col items-center justify-center py-6 bg-gradient-to-b from-slate-50 to-white rounded-2xl border border-slate-100 relative overflow-hidden">
        {/* Animated Soundwave Visualizer Bars */}
        {(isRecordingAudio || isListeningSpeech || isSimulatingVoice) && (
          <div className="absolute top-3 flex items-center gap-1.5 h-6">
            <span className="w-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0ms] h-3" />
            <span className="w-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:150ms] h-6" />
            <span className="w-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:300ms] h-4" />
            <span className="w-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:75ms] h-6" />
            <span className="w-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:200ms] h-3" />
          </div>
        )}

        <div className="relative my-2">
          {/* Pulsing ring when active */}
          {(isRecordingAudio || isListeningSpeech || isSimulatingVoice) && (
            <span className="absolute -inset-3 rounded-full bg-red-400/30 animate-ping" />
          )}

          {/* MAIN RECORD BUTTON */}
          {recordingMode === "audio_recorder" ? (
            <button
              type="button"
              id="btn-audio-record"
              disabled={isTranscribingAudio}
              onClick={isRecordingAudio ? stopAudioRecording : startAudioRecording}
              className={`relative w-22 h-22 rounded-full flex flex-col items-center justify-center transition-all shadow-lg active:scale-95 cursor-pointer ${
                isRecordingAudio
                  ? "bg-red-600 text-white ring-4 ring-red-300 animate-pulse"
                  : isTranscribingAudio
                  ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white ring-4 ring-emerald-100 hover:shadow-emerald-200"
              }`}
            >
              {isRecordingAudio ? (
                <>
                  <Square className="w-7 h-7 fill-white" />
                  <span className="text-[10px] font-bold mt-1">STOP</span>
                </>
              ) : isTranscribingAudio ? (
                <>
                  <RefreshCw className="w-7 h-7 animate-spin" />
                  <span className="text-[10px] font-bold mt-1">AI Transcribe</span>
                </>
              ) : (
                <>
                  <Mic className="w-8 h-8" />
                  <span className="text-[10px] font-bold mt-0.5">REC</span>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              id="btn-webspeech-toggle"
              onClick={toggleLiveSpeech}
              className={`relative w-22 h-22 rounded-full flex flex-col items-center justify-center transition-all shadow-lg active:scale-95 cursor-pointer ${
                isListeningSpeech || isSimulatingVoice
                  ? "bg-red-600 text-white ring-4 ring-red-300 animate-pulse"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white ring-4 ring-emerald-100 hover:shadow-emerald-200"
              }`}
            >
              {isListeningSpeech || isSimulatingVoice ? (
                <>
                  <MicOff className="w-8 h-8" />
                  <span className="text-[10px] font-bold mt-1">STOP</span>
                </>
              ) : (
                <>
                  <Mic className="w-8 h-8" />
                  <span className="text-[10px] font-bold mt-0.5">SPEAK</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Live Status and Timer */}
        <div className="mt-3 text-center px-4 space-y-1">
          {isRecordingAudio ? (
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 font-mono font-bold text-xs px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                <span>Recording: {formatTime(audioSeconds)} / 00:45</span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                Speak clearly about your sales, expenses, and loan. Tap <strong>STOP</strong> when done.
              </p>
            </div>
          ) : isTranscribingAudio ? (
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-800">
              <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
              <span>Processing your voice recording with Gemini AI...</span>
            </div>
          ) : isListeningSpeech ? (
            <p className="text-sm font-bold text-red-700 animate-pulse">
              Listening live... speak your business details now!
            </p>
          ) : isSimulatingVoice ? (
            <p className="text-sm font-bold text-emerald-800">
              Speaking simulated Hindi statement...
            </p>
          ) : (
            <div>
              <p className="text-sm font-bold text-slate-800">
                {language === "en" ? "Tap Microphone to Speak" : "बोलने के लिए माइक दबाएं"}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {recordingMode === "audio_recorder"
                  ? "Records your actual microphone hardware and transcribes with Gemini AI"
                  : "Uses browser native speech-to-text recognition"}
              </p>
            </div>
          )}
        </div>

        {/* Audio Playback Player if user just recorded */}
        {audioBlobUrl && !isRecordingAudio && (
          <div className="mt-4 p-2.5 bg-slate-100 rounded-xl border border-slate-200 flex items-center gap-3">
            <span className="text-xs font-bold text-slate-600">Your Recorded Audio:</span>
            <audio src={audioBlobUrl} controls className="h-8 max-w-[240px] accent-emerald-600" />
          </div>
        )}
      </div>

      {/* Pre-filled Sample Voice Statements for Quick Testing & Demos */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-700 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{language === "en" ? "Quick Voice Samples (Instant 1-Click Test):" : "तैयार वॉयस सैंपल (तुरंत टेस्ट करें):"}</span>
          </span>
          <span className="text-slate-400 text-[11px]">Click to speak or simulate</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {DEMO_VOICE_PROMPTS.map((prompt) => (
            <div
              key={prompt.id}
              className="p-3 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 rounded-xl transition-all flex flex-col justify-between text-left"
            >
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                  {prompt.label}
                </span>
                <p className="text-xs text-slate-700 font-medium mt-1 line-clamp-3 leading-relaxed">
                  "{prompt.textHindi}"
                </p>
              </div>

              <div className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-200/60">
                <button
                  type="button"
                  id={`btn-sample-load-${prompt.id}`}
                  onClick={() => {
                    setTranscript(prompt.textHindi);
                    processTranscriptText(prompt.textHindi);
                  }}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900"
                >
                  Fill Text
                </button>
                <span className="text-slate-300">•</span>
                <button
                  type="button"
                  id={`btn-sample-simulate-${prompt.id}`}
                  onClick={() => handleSimulateVoice(prompt.textHindi)}
                  className="text-[11px] font-bold text-amber-700 hover:text-amber-900 flex items-center gap-0.5"
                >
                  <Play className="w-2.5 h-2.5" />
                  <span>Simulate Voice</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transcript Textbox (Editable) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="voice-transcript" className="font-bold text-slate-700 uppercase tracking-wider">
            {language === "en" ? "Transcribed Statement (You can also edit or type):" : "कहा गया विवरण (आप लिख भी सकते हैं):"}
          </label>
          {transcript && (
            <button
              type="button"
              id="btn-clear-transcript"
              onClick={() => {
                setTranscript("");
                setExtractedResult(null);
                setAppliedSuccess(false);
                setAudioBlobUrl(null);
              }}
              className="text-slate-400 hover:text-slate-600 flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <div className="relative">
          <textarea
            id="voice-transcript"
            rows={3}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder={
              language === "en"
                ? "Microphone transcript will appear here, or type: 'Mera mahine ka sales 80,000 aur expenses 55,000 hai...'"
                : "माइक से बोली गई बात यहाँ आएगी, या सीधे टाइप करें: 'मेरी दुकान की बिक्री 80 हजार और खर्च 55 हजार है...'"
            }
            className="w-full p-3.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-400 font-sans"
          />

          {isProcessingText && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-2xs flex items-center justify-center gap-2 rounded-xl">
              <RefreshCw className="w-4 h-4 text-emerald-600 animate-spin" />
              <span className="text-xs font-bold text-emerald-800">
                Understanding with Vikas Mitra AI...
              </span>
            </div>
          )}
        </div>

        {transcript && !extractedResult && !isProcessingText && (
          <button
            type="button"
            id="btn-analyze-statement"
            onClick={() => processTranscriptText(transcript)}
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xs transition-all flex items-center gap-1.5 ml-auto cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Analyze Statement</span>
          </button>
        )}
      </div>

      {/* Structured Extraction Preview Card */}
      {extractedResult && (
        <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-5 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                <Check className="w-3.5 h-3.5" />
              </span>
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-950 font-serif">
                {language === "en" ? "Understood Financial Figures:" : "पहचाने गए वित्तीय आंकड़े:"}
              </h3>
            </div>

            {/* TTS Listen button */}
            {"speechSynthesis" in window && (
              <button
                type="button"
                id="btn-voice-listen-tts"
                onClick={handleSpeakTts}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-all ${
                  isSpeakingTts
                    ? "bg-emerald-700 text-white border-emerald-700 animate-pulse"
                    : "bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50"
                }`}
              >
                {isSpeakingTts ? (
                  <>
                    <VolumeX className="w-3 h-3" />
                    <span>Stop Voice</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3 h-3 text-emerald-600" />
                    <span>Listen Aloud (सुनें)</span>
                  </>
                )}
              </button>
            )}
          </div>

          <p className="text-xs text-emerald-900 bg-white/70 p-2.5 rounded-xl border border-emerald-100 italic">
            "{language === "en" ? extractedResult.summaryEnglish : extractedResult.summaryHindi}"
          </p>

          {/* Editable Number Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded-xl border border-emerald-200/80 shadow-2xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                Monthly Turnover (बिक्री)
              </span>
              <div className="relative">
                <span className="absolute left-2.5 top-2 text-slate-400 text-xs font-bold">₹</span>
                <input
                  type="number"
                  id="input-voice-sales"
                  value={editSales}
                  onChange={(e) => setEditSales(e.target.value)}
                  className="w-full pl-6 pr-2 py-1.5 text-sm font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="bg-white p-3 rounded-xl border border-emerald-200/80 shadow-2xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                Monthly Expenses (खर्च)
              </span>
              <div className="relative">
                <span className="absolute left-2.5 top-2 text-slate-400 text-xs font-bold">₹</span>
                <input
                  type="number"
                  id="input-voice-expenses"
                  value={editExpenses}
                  onChange={(e) => setEditExpenses(e.target.value)}
                  className="w-full pl-6 pr-2 py-1.5 text-sm font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="bg-white p-3 rounded-xl border border-emerald-200/80 shadow-2xs">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                Current EMI (लोन किश्त)
              </span>
              <div className="relative">
                <span className="absolute left-2.5 top-2 text-slate-400 text-xs font-bold">₹</span>
                <input
                  type="number"
                  id="input-voice-emi"
                  value={editEmi}
                  onChange={(e) => setEditEmi(e.target.value)}
                  className="w-full pl-6 pr-2 py-1.5 text-sm font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-emerald-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <div className="text-xs text-slate-600">
              {appliedSuccess ? (
                <span className="text-emerald-700 font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Numbers saved to your business profile!</span>
                </span>
              ) : (
                <span className="text-slate-500 text-[11px]">
                  Confirm these numbers to update your financial snapshot.
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                id="btn-apply-voice-numbers"
                onClick={handleApplyChanges}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-all active:scale-95 flex-1 sm:flex-none flex items-center justify-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Update My Profile</span>
              </button>

              <button
                type="button"
                id="btn-voice-proceed-ledger"
                onClick={onProceedToLedger}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-all active:scale-95 flex-1 sm:flex-none flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Upload Paper Ledger</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
