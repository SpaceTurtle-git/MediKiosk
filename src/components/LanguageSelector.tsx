import { Languages } from "lucide-react";
import type { LanguageCode } from "../types/intake";
import { languageMeta } from "../data/translations";
import { SelectableCard } from "./Card";

interface LanguageSelectorProps {
  value: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  compact?: boolean;
}

export default function LanguageSelector({ value, onChange, compact }: LanguageSelectorProps) {
  const codes = Object.keys(languageMeta) as LanguageCode[];

  if (compact) {
    return (
      <div className="flex items-center gap-1.5 rounded-full border border-line bg-white p-1">
        <Languages size={15} className="ml-2 text-ink-faint" />
        {codes.map((code) => (
          <button
            key={code}
            onClick={() => onChange(code)}
            className={`touch-target rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              value === code ? "bg-teal-500 text-white" : "text-ink-soft hover:bg-teal-50"
            }`}
            aria-pressed={value === code}
          >
            {languageMeta[code].native}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {codes.map((code) => (
        <SelectableCard key={code} selected={value === code} onClick={() => onChange(code)} className="text-center">
          <span className="font-display text-xl font-semibold text-ink">{languageMeta[code].native}</span>
          <span className="mt-1 block text-xs text-ink-faint">{languageMeta[code].label}</span>
        </SelectableCard>
      ))}
    </div>
  );
}
