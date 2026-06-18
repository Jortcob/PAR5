import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const CONSENT_KEY = "par5_cookie_consent";
const GA_MEASUREMENT_ID =
  import.meta.env.VITE_GA_MEASUREMENT_ID || "G-6XZRWZ9KT4";

type ConsentValue = "accepted" | "rejected";

function loadGoogleAnalytics() {
  if (!GA_MEASUREMENT_ID || document.getElementById("ga-script")) return;

  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (consent === "accepted") {
      setAnalyticsEnabled(true);
      loadGoogleAnalytics();
      return;
    }

    if (!consent) setVisible(true);
  }, []);

  useEffect(() => {
    const openSettings = () => {
      const consent = localStorage.getItem(CONSENT_KEY);
      setAnalyticsEnabled(consent === "accepted");
      setSettingsOpen(true);
      setVisible(true);
    };

    window.addEventListener("par5:open-cookie-settings", openSettings);
    return () =>
      window.removeEventListener("par5:open-cookie-settings", openSettings);
  }, []);

  const saveConsent = (value: ConsentValue) => {
    localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);
    setSettingsOpen(false);
    setAnalyticsEnabled(value === "accepted");
    if (value === "accepted") loadGoogleAnalytics();
  };

  const saveSettings = () => {
    saveConsent(analyticsEnabled ? "accepted" : "rejected");
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-[80] mx-auto max-w-4xl rounded-3xl border border-white/10 bg-forest p-6 text-white shadow-2xl md:bottom-8 md:p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-gold">
            Privacidad
          </p>
          <h2 className="mb-3 font-serif text-2xl">Uso de cookies</h2>
          <p className="text-sm leading-relaxed text-white/65">
            Utilizamos cookies técnicas necesarias y, solo si usted lo acepta,
            cookies analíticas para medir visitas y mejorar la web.
          </p>
          {settingsOpen && (
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <label className="flex items-start gap-4">
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(event) =>
                    setAnalyticsEnabled(event.currentTarget.checked)
                  }
                  className="mt-1 h-4 w-4 accent-gold"
                />
                <span>
                  <span className="block text-xs font-black uppercase tracking-[0.18em] text-white">
                    Cookies analíticas
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-white/60">
                    Permiten medir visitas y uso agregado mediante Google
                    Analytics con IP anonimizada.
                  </span>
                </span>
              </label>
            </div>
          )}
          <Link
            to="/politica-cookies"
            className="mt-3 inline-block text-[10px] font-black uppercase tracking-[0.25em] text-gold hover:text-white"
          >
            Ver política de cookies
          </Link>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
          {settingsOpen ? (
            <button
              type="button"
              onClick={saveSettings}
              className="rounded-full bg-gold px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-forest transition-colors hover:bg-white"
            >
              Guardar
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => saveConsent("rejected")}
                className="rounded-full border border-white/15 px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-white hover:text-white"
              >
                Rechazar
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="rounded-full border border-white/15 px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-white hover:text-white"
              >
                Configurar
              </button>
              <button
                type="button"
                onClick={() => saveConsent("accepted")}
                className="rounded-full bg-gold px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-forest transition-colors hover:bg-white"
              >
                Aceptar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
