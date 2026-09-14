import { useEffect, useRef, useState } from "react";
import { Mic, Volume2 } from "lucide-react";
import type { LanguageCode } from "../types/intake";

interface MinimalSpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
}

const speechLangMap: Record<LanguageCode, string> = {
  en: "en-IN",
  hi: "hi-IN",
  mr: "mr-IN",
};

function getRecognitionCtor(): (new () => MinimalSpeechRecognition) | null {
  if (typeof window === "undefined") return null;
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported() {
  return getRecognitionCtor() !== null;
}

export function isSpeechSynthesisSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakText(text: string, language: LanguageCode) {
  if (!text.trim() || !isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = speechLangMap[language];
    utterance.lang = targetLang;
    const voices = window.speechSynthesis.getVoices();
    const prefix = targetLang.split("-")[0];
    const match = voices.find((v) => v.lang === targetLang) || voices.find((v) => v.lang?.startsWith(prefix));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Silently ignore TTS errors.
  }
}

interface VoiceInputProps {
  language: LanguageCode;
  onTranscript: (text: string) => void;
  label: string;
  listeningLabel: string;
  className?: string;
}

export default function VoiceInput({ language, onTranscript, label, listeningLabel, className = "" }: VoiceInputProps) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<MinimalSpeechRecognition | null>(null);

  useEffect(() => setSupported(isSpeechRecognitionSupported()), []);

  const toggleListening = () => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) { setSupported(false); return; }
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    try {
      const recognition = new Ctor();
      recognition.lang = speechLangMap[language] || "en-IN";
      recognition.interimResults = false;
      recognition.continuous = false;
      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) transcript += event.results[i][0].transcript;
        if (transcript.trim()) onTranscript(transcript.trim());
      };
      recognition.onerror = () => setListening(false);
      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
      recognition.start();
      setListening(true);
    } catch {
      setSupported(false);
      setListening(false);
    }
  };

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={toggleListening}
      className={`kiosk-button touch-target relative flex min-h-[76px] w-full min-w-0 shrink-0 items-center justify-center gap-3 rounded-2xl border-2 border-cyan-300 bg-cyan-200 text-sky-900 shadow-[0_5px_0_#0879b8] transition-all hover:bg-cyan-100 active:translate-y-[3px] active:shadow-[0_2px_0_#0879b8] ${listening ? "bg-cyan-100 ring-4 ring-white/50" : ""} ${className}`}
      aria-label={listening ? listeningLabel : label}
      aria-pressed={listening}
    >
      {listening && <span className="absolute inset-0 rounded-2xl bg-cyan-300 animate-ping opacity-50" aria-hidden />}
      <Mic size={28} className="relative" />
      <span className="relative text-lg font-extrabold">{listening ? listeningLabel : label}</span>
    </button>
  );
}

export function SpeakButton({ text, language }: { text: string; language: LanguageCode }) {
  const [supported] = useState(isSpeechSynthesisSupported());
  if (!supported) return null;
  return (
    <button
      type="button"
      onClick={() => speakText(text, language)}
      className="touch-target flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white/60 bg-white/15 text-white transition-all hover:bg-white/25 active:scale-95"
      aria-label="Hear this question read aloud"
    >
      <Volume2 size={23} />
    </button>
  );
}