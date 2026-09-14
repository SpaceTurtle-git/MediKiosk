import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import Button from "../components/Button";
import { useIntake } from "../services/IntakeContext";
import { t } from "../data/translations";

export default function ConsentPage() {
  const navigate = useNavigate();
  const { state, setState } = useIntake();
  const lang = state.language;

  return (
    <div className="kiosk-page flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-3xl px-8 pt-8"><Logo size="sm" /></header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-8 py-10">
        <div className="card p-8 sm:p-10">
          <div className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-sky-700">STEP 3</p>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">{t(lang, "consentTitle")}</h1>
          </div>
          <p className="mt-6 text-center text-lg leading-relaxed text-ink-soft">{t(lang, "consentBody")}</p>
          <label className="mt-7 flex min-h-[90px] cursor-pointer items-center gap-4 rounded-2xl border-2 border-sky-200 bg-white p-5">
            <input type="checkbox" checked={state.consentGiven} onChange={(e) => setState((s) => ({ ...s, consentGiven: e.target.checked }))} className="h-7 w-7 shrink-0 accent-sky-600" />
            <span className="text-lg font-bold text-ink">{t(lang, "consentCheckbox")}</span>
          </label>
        </div>
        <div className="mt-9 flex justify-between gap-4">
          <Button variant="ghost" onClick={() => navigate("/mode")}>{t(lang, "back")}</Button>
          <Button size="lg" disabled={!state.consentGiven} onClick={() => navigate("/abha")}>{t(lang, "continueBtn")}</Button>
        </div>
      </main>
    </div>
  );
}
