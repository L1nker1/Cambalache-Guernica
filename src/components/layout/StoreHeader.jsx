import { useState } from "react";
import { Clock, MapPin, ChevronDown, ChevronUp, Bike } from "lucide-react";
import { STORE_CONFIG } from "../../config/store.config";
import { getStoreOpenStatus, getDeliveryOpenStatus, getDeliveryWindowsForSlot } from "../../utils/storeUtils";

function InstagramIcon({ size = 15, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="25%" stopColor="#fa7e1e" />
          <stop offset="50%" stopColor="#d62976" />
          <stop offset="75%" stopColor="#962fbf" />
          <stop offset="100%" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ig-grad)"
        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
      />
    </svg>
  );
}

export function StoreHeader() {
  const [showSchedule, setShowSchedule] = useState(false);
  const status = getStoreOpenStatus(STORE_CONFIG.schedule);
  const deliveryStatus = getDeliveryOpenStatus(STORE_CONFIG.schedule, STORE_CONFIG.deliveryWindows);

  const todaySlot = STORE_CONFIG.schedule.find((s) => s.dayIndex === new Date().getDay());
  const todayDeliveryWindows = getDeliveryWindowsForSlot(todaySlot, STORE_CONFIG.deliveryWindows);

  return (
    <header className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-3.5 sm:gap-4">
        <img
          src={STORE_CONFIG.logoUrl}
          alt={`${STORE_CONFIG.name} ${STORE_CONFIG.branch}`}
          className="h-18 w-18 shrink-0 rounded-full border-2 border-earth bg-surface-alt object-cover sm:h-22 sm:w-22"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="m-0 text-lg font-bold leading-tight text-ink sm:text-xl">
              {STORE_CONFIG.name}
              {STORE_CONFIG.branch && (
                <span className="font-semibold text-earth"> — {STORE_CONFIG.branch}</span>
              )}
            </h1>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                status.isOpen
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {status.badge}
            </span>
            {STORE_CONFIG.deliveryWindows?.length > 0 && status.isOpen && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                  deliveryStatus.isOpen
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                <Bike size={12} />
                {deliveryStatus.isOpen ? "Delivery disponible" : deliveryStatus.badge}
              </span>
            )}
          </div>

          <p className="mt-1 mb-2.5 text-sm text-ink-secondary">{STORE_CONFIG.tagline}</p>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <a
              href={STORE_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-brand hover:underline"
            >
              <MapPin size={15} className="shrink-0" />
              <span>{STORE_CONFIG.address}</span>
            </a>

            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Cambalache Restó & Café"
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:underline"
            >
              <InstagramIcon size={15} />
              <span className="instagram-gradient-text">Instagram</span>
            </a>

            <button
              type="button"
              onClick={() => setShowSchedule((prev) => !prev)}
              aria-expanded={showSchedule}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-surface-alt px-3 py-1 font-semibold text-ink transition hover:border-earth"
            >
              <Clock size={14} />
              <span>{status.detail || "Ver horarios"}</span>
              {showSchedule ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {todayDeliveryWindows.length > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-alt px-3 py-1 font-semibold text-ink-secondary">
                <Bike size={14} className="shrink-0" />
                <span>
                  Delivery:{" "}
                  {todayDeliveryWindows.map((w) => w.replace(/:00/g, "")).join(" y ")} hs
                </span>
              </span>
            )}
          </div>
        </div>
      </div>

      {showSchedule && (
        <div className="mt-3.5 border-t border-border-subtle pt-3.5">
          <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2 md:grid-cols-3">
            {STORE_CONFIG.schedule.map((slot) => (
              <div
                key={slot.dayIndex}
                className="flex items-center justify-between py-1 text-sm"
              >
                <span className="font-semibold text-ink">{slot.label}</span>
                <span className="text-ink-secondary">
                  {slot.open} a {slot.close} hs
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}