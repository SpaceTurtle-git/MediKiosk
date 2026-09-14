import { useNavigate } from "react-router-dom";
import { Hand, Mic } from "lucide-react";
import Logo from "../components/Logo";
import Button from "../components/Button";
import { SelectableCard } from "../components/Card";
import { useIntake } from "../services/IntakeContext";
import { t } from "../data/translations";
import { isSpeechRecognitionSupported } from "../components/VoiceInput";

export default function InteractionModePage() {
  const navigate = useNavigate();
  const { state, setState } = useIntake();
  const lang = state.language;
  const voiceSupported = isSpeechRecognitionSupported();
  const choose = (mode: "touch" | "voice") => setState((s) => ({ ...s, interactionMode: mode }));

  return (
    <div className="kiosk-page flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-3xl px-8 pt-8"><Logo size="sm" /></header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-8 py-10">
        <div className="text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-white/70">STEP 2</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">{t(lang, "interactionTitle")}</h1>
          <p className="mt-3 text-lg text-white/80">{t(lang, "interactionSub")}</p>
        </div>
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <SelectableCard selected={state.interactionMode === "touch"} onClick={() => choose("touch")} className="min-h-[190px] text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700"><Hand size={32} /></div>
            <p className="mt-5 text-2xl font-extrabold text-ink">{t(lang, "touchTitle")}</p>
          </SelectableCard>
          <SelectableCard selected={state.interactionMode === "voice"} onClick={() => voiceSupported && choose("voice")} className={`min-h-[190px] text-center ${!voiceSupported ? "opacity-50" : ""}`}>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700"><Mic size={32} /></div>
            <p className="mt-5 text-2xl font-extrabold text-ink">{t(lang, "voiceTitle")}</p>
          </SelectableCard>
        </div>
        <div className="mt-10 flex justify-between gap-4">
          <Button variant="ghost" onClick={() => navigate("/language")}>{t(lang, "back")}</Button>
          <Button size="lg" disabled={!state.interactionMode} onClick={() => navigate("/consent")}>{t(lang, "continueBtn")}</Button>
        </div>
      </main>
    </div>
  );
}
