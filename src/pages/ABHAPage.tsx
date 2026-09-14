import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, CheckCircle2, Loader2 } from "lucide-react";
import Logo from "../components/Logo";
import Button from "../components/Button";
import { useIntake } from "../services/IntakeContext";
import { t } from "../data/translations";

const DEMO_ABHA_ID = "91-7482-1093-5567";

function formatAbhaInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 14);
  const parts = [digits.slice(0, 2), digits.slice(2, 6), digits.slice(6, 10), digits.slice(10, 14)].filter(Boolean);
  return parts.join("-");
}

export default function ABHAPage() {
  const navigate = useNavigate();
  const { state, setState } = useIntake();
  const lang = state.language;

  const [idInput, setIdInput] = useState(state.abhaId ?? "");
  const [consentChecked, setConsentChecked] = useState(state.abhaConsent);
  const [linking, setLinking] = useState(false);

  const isValidId = idInput.replace(/\D/g, "").length === 14;
  const canLink = consentChecked && isValidId && !state.abhaLinked;

  function handleLink() {
    if (!canLink) return;
    setLinking(true);
    // Simulated linking delay — no real government system is contacted.
    setTimeout(() => {
      setLinking(false);
      setState((s) => ({ ...s, abhaConsent: true, abhaId: idInput, abhaLinked: true }));
    }, 900);
  }

  function proceed() {
    setState((s) => ({ ...s, abhaConsent: consentChecked, abhaId: s.abhaLinked ? s.abhaId : null }));
    navigate("/pathway");
  }

  return (
    <div className="flex min-h-screen flex-col kiosk-page">
      <header className="mx-auto w-full max-w-xl px-5 pt-6">
        <Logo size="sm" />
      </header>
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-5 py-10">
        <div className="card p-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
            <ShieldCheck size={22} />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold text-ink">{t(lang, "abhaTitle")}</h1>
          <p className="mt-1 text-sm text-ink-faint">{t(lang, "abhaSubtitle")}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{t(lang, "abhaIntro")}</p>

          <div className="mt-4 rounded-xl border border-clay-400/30 bg-clay-400/5 p-3.5 text-xs leading-relaxed text-clay-600">
            {t(lang, "abhaDemoNote")}
          </div>

          {state.abhaLinked ? (
            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-teal-200 bg-teal-50 p-4">
              <CheckCircle2 size={20} className="shrink-0 text-teal-600" />
              <div>
                <p className="text-sm font-semibold text-teal-800">{t(lang, "abhaLinkedConfirmation")}</p>
                <p className="text-xs text-teal-700/80">{state.abhaId}</p>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink-soft">{t(lang, "abhaIdLabel")}</label>
                <input
                  value={idInput}
                  onChange={(e) => setIdInput(formatAbhaInput(e.target.value))}
                  placeholder={t(lang, "abhaIdPlaceholder")}
                  inputMode="numeric"
                  className="touch-target w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] tracking-wide outline-none focus:border-teal-400"
                />
                <button
                  type="button"
                  onClick={() => setIdInput(DEMO_ABHA_ID)}
                  className="touch-target mt-1.5 text-xs font-medium text-teal-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-800"
                >
                  {t(lang, "abhaUseDemoId")}
                </button>
              </div>

              <label className="flex touch-target cursor-pointer items-start gap-3 rounded-xl border border-line kiosk-page/50 p-4">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-teal-600"
                />
                <span className="text-sm font-medium text-ink">{t(lang, "abhaConsentLabel")}</span>
              </label>

              <Button onClick={handleLink} disabled={!canLink || linking} className="w-full sm:w-auto">
                {linking ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> {t(lang, "abhaLinking")}
                  </>
                ) : (
                  t(lang, "abhaLinkButton")
                )}
              </Button>
            </div>
          )}
        </div>

        <div className="kiosk-actions mt-8">
          <Button variant="ghost" onClick={() => navigate("/consent")}>
            {t(lang, "back")}
          </Button>
          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-3">
            {!state.abhaLinked && (
              <button
                onClick={proceed}
                className="touch-target text-sm font-medium text-teal-700 underline decoration-teal-300 underline-offset-4 hover:text-teal-800"
              >
                {t(lang, "abhaSkipButton")}
              </button>
            )}
            <Button onClick={proceed}>{t(lang, "continueBtn")}</Button>
          </div>
        </div>
      </main>
    </div>
  );
}
