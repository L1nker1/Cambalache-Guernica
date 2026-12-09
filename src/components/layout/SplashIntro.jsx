import { useEffect, useState } from "react";
import { STORE_CONFIG } from "../../config/store.config";

const SESSION_KEY = `cambalache_splash_seen_${STORE_CONFIG.id}`;

export function SplashIntro() {
  const splashCfg = STORE_CONFIG.splash || {};

  const shouldShowInitially = () => {
    if (!splashCfg.enabled || (!splashCfg.gifUrl && !STORE_CONFIG.splashGifUrl)) {
      return false;
    }
    if (splashCfg.oncePerSession) {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") return false;
      } catch {
        // Ignorar errores de sessionStorage
      }
    }
    return true;
  };

  const [visible, setVisible] = useState(shouldShowInitially);
  const [fading, setFading] = useState(false);

  const gifSrc = splashCfg.gifUrl || STORE_CONFIG.splashGifUrl;
  const durationMs = splashCfg.durationMs ?? 2800;
  const fadeOutMs = splashCfg.fadeOutMs ?? 500;

  useEffect(() => {
    if (!visible) return;

    if (splashCfg.oncePerSession) {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignorar errores de sessionStorage
      }
    }

    const fadeTimer = setTimeout(() => setFading(true), durationMs);
    const hideTimer = setTimeout(() => setVisible(false), durationMs + fadeOutMs);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible, durationMs, fadeOutMs, splashCfg.oncePerSession]);

  const handleSkip = () => {
    setFading(true);
    setTimeout(() => setVisible(false), Math.min(220, fadeOutMs));
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-page transition-opacity ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${fadeOutMs}ms` }}
      onClick={handleSkip}
      role="dialog"
      aria-label={`Bienvenida a ${STORE_CONFIG.name}`}
    >
      <div
        className="flex max-w-[92vw] flex-col items-center gap-4 p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rounded-[2rem] border-[6px] border-[#70432e] bg-[#f3e5c7] p-2 shadow-2xl ring-1 ring-[#3f2116]/40">
          <div className="rounded-[1.45rem] border border-[#c89a5c] p-1">
            <img
              src={gifSrc}
              alt={`${STORE_CONFIG.name} ${STORE_CONFIG.branch}`}
              className="max-h-[66vh] w-auto max-w-[min(400px,78vw)] rounded-[1.2rem] object-contain"
            />
          </div>
        </div>
{/*         <button
          type="button"
          onClick={handleSkip}
          className="cursor-pointer rounded-full border border-border-strong bg-surface px-4 py-2 text-sm font-semibold text-ink-secondary transition hover:bg-earth-soft hover:text-ink"
        >
          Entrar al menú
        </button> */}
      </div>
    </div>
  );
}