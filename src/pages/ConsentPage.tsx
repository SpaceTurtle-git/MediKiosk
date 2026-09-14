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
      <header className="mx-auto w-full max-w-3xl px-6 pt-6 sm:px-8 sm:pt-8">
        <Logo size="sm" />
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-8 sm:px-8 sm:py-10">
        <div className="card p-6 sm:p-10">
          <div className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-sky-700">
              STEP 3
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
              {t(lang, "consentTitle")}
            </h1>
          </div>

          <p className="mt-6 text-center text-lg leading-relaxed text-ink-soft sm:text-xl">
            {t(lang, "consentBody")}
          </p>

          <label className="kiosk-control-label mt-7 flex w-full cursor-pointer items-center gap-4 rounded-2xl border-2 border-sky-200 bg-white p-5 transition-transform duration-100 active:scale-[0.99]">
            <input
              type="checkbox"
              checked={state.consentGiven}
              onChange={(e) =>
                setState((s) => ({ ...s, consentGiven: e.target.checked }))
              }
              className="h-8 w-8 shrink-0 accent-sky-600"
            />
            <span className="min-w-0 flex-1 break-words text-base font-bold leading-relaxed text-ink sm:text-lg">
              {t(lang, "consentCheckbox")}
            </span>
          </label>
        </div>

        <div className="kiosk-actions mt-7 sm:mt-9">
          <Button variant="ghost" onClick={() => navigate("/mode")}>
            {t(lang, "back")}
          </Button>
          <Button
            size="lg"
            disabled={!state.consentGiven}
            onClick={() => navigate("/abha")}
          >
            {t(lang, "continueBtn")}
          </Button>
        </div>
      </main>
    </div>
  );
}
