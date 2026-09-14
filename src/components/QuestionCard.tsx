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
      setSelected((prev) =>
        prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
      );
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
    const labels = selected
      .map((v) => question.options.find((o) => o.value === v)?.label ?? v)
      .join(", ");
    onAnswer(labels);
    setSelected([]);
  };

  return (
    <section className="w-full min-w-0">
      <div className="mx-auto mb-7 max-w-4xl text-center">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-white/70 sm:text-sm">
          QUESTION
        </p>
        <h2 className="font-display break-words text-3xl font-extrabold leading-[1.15] text-white sm:text-5xl">
          {question.message}
        </h2>
      </div>

      {isSelect ? (
        <div className="mx-auto w-full max-w-3xl space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {question.options.map((opt) => (
              <SelectableCard
                key={opt.value}
                selected={selected.includes(opt.value)}
                onClick={() => toggleOption(opt.value)}
                disabled={submitting}
                className="flex min-h-[92px] items-center justify-center rounded-3xl border-2 px-5 py-5 text-center sm:min-h-[105px]"
              >
                <span className="break-words text-lg font-extrabold leading-snug text-ink sm:text-2xl">
                  {opt.label}
                </span>
              </SelectableCard>
            ))}
          </div>

          {isMulti && (
            <Button
              size="lg"
              onClick={submitMulti}
              disabled={selected.length === 0 || submitting}
              className="w-full rounded-3xl"
            >
              {submitting ? <Loader2 size={24} className="animate-spin" /> : continueLabel}
            </Button>
          )}
        </div>
      ) : (
        <div className="mx-auto w-full max-w-3xl space-y-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === "Enter") submitText();
            }}
            placeholder={placeholder}
            disabled={submitting}
            rows={4}
            className="min-h-[150px] w-full resize-none p-5 text-lg leading-relaxed shadow-lg outline-none sm:min-h-[170px] sm:p-6 sm:text-2xl"
            aria-label={placeholder}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <VoiceInput
              language={language}
              onTranscript={(spokenText) =>
                setText((prev) => (prev ? `${prev} ${spokenText}` : spokenText))
              }
              label={micLabel}
              listeningLabel={listeningLabel}
              className="min-h-[72px]"
            />
            <Button
              size="lg"
              onClick={submitText}
              disabled={submitting || !text.trim()}
              className="min-h-[72px] w-full rounded-2xl"
            >
              {submitting ? <Loader2 size={24} className="animate-spin" /> : continueLabel}
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex min-w-0 items-center gap-2 text-sm font-semibold text-white/70">
              <Mic size={17} className="shrink-0" />
              <span className="break-words">{editHint}</span>
            </div>
            <SpeakButton text={question.message} language={language} />
          </div>

          {statusMessage && (
            <p
              className={`rounded-2xl px-4 py-3 text-center text-sm font-bold leading-snug ${
                statusIsError
                  ? "bg-red-100 text-red-800"
                  : "bg-white/15 text-white"
              }`}
            >
              {statusMessage}
            </p>
          )}

          {onSkip && (
            <button
              type="button"
              onClick={onSkip}
              disabled={submitting}
              className="min-h-[52px] w-full rounded-xl px-4 py-3 text-base font-bold text-white underline underline-offset-4 transition-colors hover:bg-white/10 active:bg-white/20 disabled:opacity-50"
            >
              {skipLabel}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
