import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import Button from "../components/Button";
import { useIntake } from "../services/IntakeContext";
import { t, tList } from "../data/translations";

export default function DemographicsPage() {
  const navigate = useNavigate();
  const { state, setState } = useIntake();
  const lang = state.language;
  const sexOptions = tList(lang, "sexOptions");
  const update = (field: keyof typeof state.patient, value: string) => setState((s) => ({ ...s, patient: { ...s.patient, [field]: value } }));
  const canContinue = state.patient.name.trim() && state.patient.age.trim() && state.patient.sex.trim();

  return (
    <div className="kiosk-page flex min-h-screen flex-col">
      <header className="mx-auto w-full max-w-3xl px-8 pt-8"><Logo size="sm" /></header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-8 py-10">
        <div className="text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-white/70">STEP 5</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-5xl">{t(lang, "demographicsTitle")}</h1>
        </div>
        <div className="card mt-9 space-y-5 p-7 sm:p-9">
          <div>
            <label className="mb-2 block text-base font-extrabold text-ink">{t(lang, "nameLabel")}</label>
            <input value={state.patient.name} onChange={(e) => update("name", e.target.value)} className="w-full px-5 py-4 text-xl" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-base font-extrabold text-ink">{t(lang, "ageLabel")}</label>
              <input type="number" min={0} max={120} value={state.patient.age} onChange={(e) => update("age", e.target.value)} className="w-full px-5 py-4 text-xl" />
            </div>
            <div>
              <label className="mb-2 block text-base font-extrabold text-ink">{t(lang, "sexLabel")}</label>
              <select value={state.patient.sex} onChange={(e) => update("sex", e.target.value)} className="w-full px-5 py-4 text-xl">
                <option value="" disabled>—</option>
                {sexOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="mt-9 flex justify-between gap-4">
          <Button variant="ghost" onClick={() => navigate("/pathway")}>{t(lang, "back")}</Button>
          <Button size="lg" disabled={!canContinue} onClick={() => navigate("/intake")}>{t(lang, "continueBtn")}</Button>
        </div>
      </main>
    </div>
  );
}
