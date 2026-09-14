import { useNavigate } from "react-router-dom";
import { Stethoscope, Leaf } from "lucide-react";
import Logo from "../components/Logo";
import Button from "../components/Button";
import { SelectableCard } from "../components/Card";
import { useIntake } from "../services/IntakeContext";
import { t } from "../data/translations";

export default function PathwayPage() {
  const navigate = useNavigate();
  const { state, setState } = useIntake();
  const lang = state.language;
  const choose = (pathway: "general" | "ayush") => setState((s) => ({ ...s, pathway }));

  return (
    <div className="kiosk-page flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-3xl px-8 pt-8"><Logo size="sm" /></header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-8 py-10">
        <div className="text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-white/70">STEP 4</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">{t(lang, "pathwayTitle")}</h1>
        </div>
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <SelectableCard selected={state.pathway === "general"} onClick={() => choose("general")} className="min-h-[190px] text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700"><Stethoscope size={32} /></div>
            <p className="mt-5 text-2xl font-extrabold text-ink">{t(lang, "pathwayGeneral")}</p>
          </SelectableCard>
          <SelectableCard selected={state.pathway === "ayush"} onClick={() => choose("ayush")} className="min-h-[190px] text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><Leaf size={32} /></div>
            <p className="mt-5 text-2xl font-extrabold text-ink">{t(lang, "pathwayAyush")}</p>
          </SelectableCard>
        </div>
        <div className="mt-10 flex justify-between gap-4">
          <Button variant="ghost" onClick={() => navigate("/abha")}>{t(lang, "back")}</Button>
          <Button size="lg" disabled={!state.pathway} onClick={() => navigate("/demographics")}>{t(lang, "continueBtn")}</Button>
        </div>
      </main>
    </div>
  );
}
