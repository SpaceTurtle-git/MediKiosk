import { useState } from "react";
import { Loader2, Mic } from "lucide-react";
import type { IntakeQuestion, LanguageCode } from "../types/intake";
import Button from "./Button";
import VoiceInput, { SpeakButton } from "./VoiceInput";
import { SelectableCard } from "./Card";

interface QuestionCardProps {
  question: IntakeQuestion;
  language: LanguageCode;
  interactionMode: "touch" | "voice" | null;
  onAnswer: (value: string) => void;
  placeholder: string;
  continueLabel: string;
  micLabel: string;
  listeningLabel: string;
  editHint: string;
  submitting?: boolean;
  statusMessage?: string | null;
  statusIsError?: boolean;
  onSkip?: () => void;
  skipLabel?: string;
}

export default function QuestionCard({
  question,
  language,
  onAnswer,
  placeholder,
  continueLabel,
  micLabel,
  listeningLabel,
  editHint,
  submitting = false,
  statusMessage = null,
  statusIsError = false,
  onSkip,
  skipLabel,
}: QuestionCardProps) {
  const [text, setText] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const isMulti = question.questionType === "multi_select";
  const isSelect = question.questionType === "single_select" || isMulti;

  const toggleOption = (value: string) => {
    if (submitting) return;
    if (isMulti) {
      setSelected((prev) => prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]);
      return;
    }
    const label = question.options.find((o) => o.value === value)?.label ?? value;
    onAnswer(label);
  };

  const submitText = () => {
    if (submitting || !text.trim()) return;
    onAnswer(text.trim());
    setText("");
  };

  const submitMulti = () => {
    if (submitting || selected.length === 0) return;
    const labels = selected.map((v) => question.options.find((o) => o.value === v)?.label ?? v).join(", ");
    onAnswer(labels);
    setSelected([]);
  };

  return (
    <section className="w-full">
      <div className="mx-auto mb-8 max-w-4xl text-center">
        <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.25em] text-white/70">QUESTION</p>
        <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">{question.message}</h2>
      </div>

      {isSelect ? (
        <div className="mx-auto w-full max-w-3xl space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {question.options.map((opt) => (
              <SelectableCard
                key={opt.value}
                selected={selected.includes(opt.value)}
                onClick={() => toggleOption(opt.value)}
                disabled={submitting}
                className="flex min-h-[105px] items-center justify-center rounded-3xl border-2 px-6 py-6 text-center"
              >
                <span className="text-xl font-extrabold leading-snug text-ink sm:text-2xl">{opt.label}</span>
              </SelectableCard>
            ))}
          </div>
          {isMulti && (
            <Button size="lg" onClick={submitMulti} disabled={selected.length === 0 || submitting} className="w-full rounded-3xl">
              {submitting ? <Loader2 size={24} className="animate-spin" /> : continueLabel}
            </Button>
          )}
        </div>
      ) : (
        <div className="mx-auto w-full max-w-3xl space-y-5">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") submitText(); }}
            placeholder={placeholder}
            disabled={submitting}
            rows={4}
            className="min-h-[170px] w-full resize-none p-6 text-xl leading-relaxed shadow-lg outline-none sm:text-2xl"
            aria-label={placeholder}
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <VoiceInput
              language={language}
              onTranscript={(spokenText) => setText((prev) => prev ? `${prev} ${spokenText}` : spokenText)}
              label={micLabel}
              listeningLabel={listeningLabel}
            />
            <Button size="lg" onClick={submitText} disabled={submitting || !text.trim()} className="min-h-[76px] w-full rounded-2xl">
              {submitting ? <Loader2 size={24} className="animate-spin" /> : continueLabel}
            </Button>
          </div>
          <div className="flex items-center justify-between gap-4 px-1">
            <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-white/70">
              <Mic size={17} className="shrink-0" /><span>{editHint}</span>
            </div>
            <SpeakButton text={question.message} language={language} />
          </div>
          {statusMessage && (
            <p className={`rounded-2xl px-4 py-3 text-center text-sm font-bold ${statusIsError ? "bg-red-100 text-red-800" : "bg-white/15 text-white"}`}>
              {statusMessage}
            </p>
          )}
          {onSkip && (
            <button type="button" onClick={onSkip} disabled={submitting} className="min-h-[52px] w-full rounded-xl text-base font-bold text-white underline underline-offset-4 disabled:opacity-50">
              {skipLabel}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
