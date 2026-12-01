/**
 * FuTib Stomatolog Relay Server configuration for Dr. Nozima Baxtiyarovna (Sevdo Denta).
 *
 *   GET  `${API_URL}/api/public/booking/availability?site=5hefmd8pem`
 *   POST `${API_URL}/api/public/booking/request?site=5hefmd8pem`
 */

export const FUTIB_API_URL = (
  import.meta.env.VITE_FUTIB_API_URL ||
  import.meta.env.VITE_MEDINSON_API_URL ||
  "https://dentist-medinson-license.uz"
).replace(/\/+$/, "");

export const FUTIB_SITE_ID =
  import.meta.env.VITE_FUTIB_SITE_ID ||
  import.meta.env.VITE_MEDINSON_SITE_ID ||
  "5hefmd8pem";

export const FUTIB_DOMAIN =
  import.meta.env.VITE_FUTIB_DOMAIN ||
  import.meta.env.VITE_MEDINSON_DOMAIN ||
  "drnozima.uz";

export const MEDINSON_API_URL = FUTIB_API_URL;
export const MEDINSON_SITE_ID = FUTIB_SITE_ID;
export const MEDINSON_DOMAIN = FUTIB_DOMAIN;

/** Uniform height label header row to keep multi-column booking inputs aligned. */
export const BOOKING_LABEL_ROW_CLASS =
  "flex items-center justify-between gap-2 min-h-[24px] mb-1.5";

/** Shared base input classes for text, tel, and date controls across booking forms. */
export const getBookingInputClass = (hasError = false) =>
  `w-full h-12 px-4 rounded-xl border text-sm font-medium text-slate-800 placeholder:text-slate-400 bg-[#f8fafc] hover:border-[#9CC3DF] focus:bg-white outline-none transition-all duration-150 ${
    hasError
      ? "border-rose-500 ring-4 ring-rose-500/10 focus:border-rose-500"
      : "border-[#D1E4F0] focus:border-[#086288] focus:ring-4 focus:ring-[#086288]/10"
  }`;
