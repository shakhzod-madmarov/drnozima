import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useLanguage, useLocalizedPath } from "../context/LanguageContext";
import { PRIMARY_CLINIC } from "../constants/clinics";
import { DOCTOR_INFO, getExperienceBadge, getExperienceText } from "../constants/doctor";
import { fetchDentistAvailability } from "../lib/medinsonBooking";
import {
  IconShieldCheck,
  IconAward,
  IconLocationPin,
  IconClock,
  IconPhone,
  IconTelegram,
  IconInstagram,
  IconYandex,
  IconMail,
  IconSparkleStar,
} from "./MedicalIcons";

const Footer = () => {
  const { lang } = useLanguage();
  const to = useLocalizedPath();
  const [workingHours, setWorkingHours] = useState({ start: "08:00", end: "18:00" });

  useEffect(() => {
    let active = true;
    fetchDentistAvailability()
      .then((data) => {
        if (active && data?.dentist?.workingHours?.start && data?.dentist?.workingHours?.end) {
          setWorkingHours(data.dentist.workingHours);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const daysLabel =
    lang === "uz"
      ? "Dushanba - Shanba"
      : lang === "ru"
      ? "Понедельник - Суббота"
      : "Monday - Saturday";
  const hoursDisplay = `${workingHours.start} - ${workingHours.end}, ${daysLabel}`;

  const quickLinks = [
    { path: "/", label: { uz: "Bosh Sahifa", ru: "Главная", en: "Home" } },
    { path: "/services", label: { uz: "Stomatologik Xizmatlar", ru: "Стоматологические Услуги", en: "Dental Services" } },
    { path: "/about", label: { uz: "Stomatolog Nozima Haqida", ru: "О Стоматологе Нозиме", en: "About Dentist Dr. Nozima" } },
    { path: "/booking", label: { uz: "Onlayn Qabulga Yozilish", ru: "Онлайн Запись на Приём", en: "Book Appointment" } },
    { path: "/contact", label: { uz: "Aloqa va Manzil", ru: "Контакты и Адрес", en: "Contact & Location" } },
  ];

  const specialtyLinks = [
    { path: "/services/tish-davolash", label: { uz: "Og'riqsiz Tish Davolash va Plomba", ru: "Лечение Кариеса и Каналов", en: "Painless Caries & Root Canal" } },
    { path: "/services/ortopediya", label: { uz: "Tsirkoniy Karonka va Ortopediya", ru: "Циркониевые Коронки и Протезы", en: "Zirconia Crowns & Prosthetics" } },
    { path: "/services/estetik-stomatologiya", label: { uz: "E-max Vinirlar va Restavratsiya", ru: "Виниры E-max и Реставрация", en: "E-max Veneers & Smile Design" } },
    { path: "/services/implantatsiya", label: { uz: "Tish Implantatsiyasi (Osstem)", ru: "Имплантация Зубов (Osstem)", en: "Dental Implants (Osstem)" } },
    { path: "/services/tish-oqartirish", label: { uz: "Lazerli Oqartirish va AirFlow", ru: "Отбеливание Зубов и AirFlow", en: "Laser Whitening & AirFlow" } },
    { path: "/services/xirurgiya", label: { uz: "Atravmatik Tish Olish", ru: "Безболезненное Удаление Зубов", en: "Atraumatic Tooth Extraction" } },
    { path: "/services/rentgen-diagnostika", label: { uz: "Raqamli Rentgen Diagnostika", ru: "Цифровая Рентген-Диагностика", en: "Digital X-Ray Diagnostics" } },
  ];

  const yandexEmbedUrl =
    PRIMARY_CLINIC.maps?.yandexEmbed ||
    "https://yandex.uz/map-widget/v1/?ll=72.350664%2C40.783390&mode=search&oid=48640986136&ol=biz&z=15";
  const yandexOrgUrl =
    PRIMARY_CLINIC.maps?.yandexOrg || PRIMARY_CLINIC.maps.yandex;
  const yandexCategoryUrl =
    PRIMARY_CLINIC.maps?.yandexCategory ||
    "https://yandex.uz/maps/10329/andijan/category/dental_clinic/184106132/?utm_medium=mapframe&utm_source=maps";

  return (
    <footer className="relative bg-[#042433] text-slate-300 border-t border-[#086288]/50 mt-12 sm:mt-16 overflow-hidden">
      {/* Subtle Top Medical Accent Line */}
      <div
        className="h-1 w-full bg-gradient-to-r from-[#086288] via-[#38BDF8] to-[#086288] opacity-85"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 right-1/4 w-96 h-56 rounded-full bg-[#086288]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 py-10 sm:py-12 border-b border-white/10">
          {/* Column 1: Brand, Bio, Trust Badges & Social Channels (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <Link
              to={to("/")}
              aria-label="Dr. Nozima Baxtiyarovna - Bosh sahifa"
              className="inline-block cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#97D7FF] rounded-lg"
            >
              <Logo className="h-10" inverted={true} />
            </Link>

            <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
              {lang === "uz"
                ? `Andijon shahri A.Fitrat 251B «Sevdo Denta» klinikasida tajribali stomatolog Dr. Nozima Baxtiyarovna tomonidan 100% og'riqsiz davolash, zamonaviy terapiya va ortopediya. ${getExperienceText("uz")} va Andijon davlat tibbiyot instituti bitiruvchisi.`
                : lang === "ru"
                ? `Современная стоматология без боли в клинике «Sevdo Denta» (Андижан, ул. А. Фитрата, 251Б). Приём ведёт врач-стоматолог Нозима Бахтияровна — ${getExperienceText("ru").toLowerCase()}, выпускница Андижанского государственного медицинского института.`
                : `Modern painless restorative dentistry and prosthodontics at «Sevdo Denta» Clinic in Andijan (251B A. Fitrat St). Certified dentist Dr. Nozima Baxtiyarovna — ${getExperienceText("en")} and graduate of Andijan State Medical Institute.`}
            </p>

            <div className="flex flex-wrap gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white/10 text-white border border-white/15">
                <IconShieldCheck className="w-3.5 h-3.5 text-[#97D7FF]" />
                <span>
                  {lang === "uz" ? "100% Steril va Og'riqsiz" : lang === "ru" ? "100% Стерильно и Без Боли" : "100% Sterile & Painless"}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#086288]/40 text-white border border-[#086288]/60">
                <IconAward className="w-3.5 h-3.5 text-[#97D7FF]" />
                <span>{getExperienceBadge(lang)}</span>
              </span>
            </div>

            <div className="pt-1 grid grid-cols-2 gap-2">
              <a
                href={DOCTOR_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.08] hover:bg-[#086288] text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <IconTelegram className="w-3.5 h-3.5 text-[#97D7FF]" />
                <span>Telegram</span>
              </a>
              <a
                href={DOCTOR_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.08] hover:bg-[#086288] text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <IconInstagram className="w-3.5 h-3.5 text-pink-300" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#97D7FF]">
              <span className="w-1 h-3.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span>{lang === "uz" ? "Sahifalar" : lang === "ru" ? "Навигация" : "Navigation"}</span>
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={to(item.path)}
                    className="group inline-flex items-center gap-2 text-slate-300/85 hover:text-white transition-colors py-0.5 sm:py-1"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]/40 group-hover:bg-[#97D7FF] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label[lang]}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-1">
              <Link
                to={to("/booking")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#086288] hover:bg-[#0a76a4] text-xs font-semibold text-white border border-[#97D7FF]/25 shadow-sm transition-colors"
              >
                <span>
                  {lang === "uz" ? "Qabulga Yozilish →" : lang === "ru" ? "Записаться →" : "Book Visit →"}
                </span>
              </Link>
            </div>
          </div>

          {/* Column 3: Main Dental Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#97D7FF]">
              <span className="w-1 h-3.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span>{lang === "uz" ? "Asosiy Xizmatlar" : lang === "ru" ? "Основные Услуги" : "Core Specialties"}</span>
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {specialtyLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={to(item.path)}
                    className="group inline-flex items-center gap-2 text-slate-300/85 hover:text-white transition-colors py-0.5 sm:py-1"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]/40 group-hover:bg-[#97D7FF] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label[lang]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Card & Dr. Nozima Yandex Maps Location (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#97D7FF]">
              <span className="w-1 h-3.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span>
                {lang === "uz"
                  ? "Manzil va Yandex Xarita"
                  : lang === "ru"
                  ? "Адрес и Яндекс Карта"
                  : "Location & Yandex Map"}
              </span>
            </p>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 sm:p-4 space-y-2.5 text-xs sm:text-sm text-slate-300/90">
              <p className="flex items-start gap-2.5">
                <IconLocationPin className="w-4 h-4 text-[#97D7FF] shrink-0 mt-0.5" />
                <span>{PRIMARY_CLINIC.address[lang]}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <IconClock className="w-4 h-4 text-[#97D7FF] shrink-0 mt-0.5" />
                <span>{hoursDisplay}</span>
              </p>
              <div className="flex items-start gap-2.5">
                <IconPhone className="w-4 h-4 text-[#97D7FF] shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-0.5">
                  <a
                    href={DOCTOR_INFO.phoneHref}
                    className="text-white font-bold hover:text-[#97D7FF] transition-colors"
                  >
                    {DOCTOR_INFO.phone}{" "}
                    <span className="text-[11px] font-normal text-slate-300">
                      ({lang === "uz" ? "Shifokor qabuli" : lang === "ru" ? "Запись к врачу" : "Doctor direct"})
                    </span>
                  </a>
                  <a
                    href="tel:+998991975001"
                    className="text-slate-300 font-semibold hover:text-[#97D7FF] transition-colors text-xs"
                  >
                    +998 (99) 197-50-01{" "}
                    <span className="text-[10px] font-normal text-slate-400">
                      ({lang === "uz" ? "Klinika resepshin" : lang === "ru" ? "Ресепшен клиники" : "Reception"})
                    </span>
                  </a>
                </div>
              </div>
              <p className="flex items-center gap-2.5">
                <IconMail className="w-4 h-4 text-[#97D7FF] shrink-0" />
                <a
                  href={`mailto:${DOCTOR_INFO.email}`}
                  className="text-slate-300 hover:text-white transition-colors text-xs break-all"
                >
                  {DOCTOR_INFO.email}
                </a>
              </p>
            </div>

            {/* Embedded Dr. Nozima Yandex Maps Widget (exclusive separate pin oid=48640986136) */}
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#063449] shadow-lg">
              <div className="relative w-full h-40 sm:h-44 overflow-hidden bg-[#063c54]">
                <a
                  href={yandexOrgUrl}
                  style={{ color: "#eee", fontSize: "11px", position: "absolute", top: "0px", left: "6px", zIndex: 1 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dr. Nozima Baxtiyarovna — Sevdo Denta
                </a>
                <a
                  href={yandexCategoryUrl}
                  style={{ color: "#eee", fontSize: "11px", position: "absolute", top: "14px", left: "6px", zIndex: 1 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Стоматологическая клиника в Андижане
                </a>
                <iframe
                  title={
                    lang === "uz"
                      ? "Dr. Nozima Baxtiyarovna — Yandex Xarita"
                      : lang === "ru"
                      ? "Д-р Нозима Бахтияровна — Яндекс Карта"
                      : "Dr. Nozima Baxtiyarovna — Yandex Map"
                  }
                  src={yandexEmbedUrl}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen={true}
                  className="relative w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={PRIMARY_CLINIC.maps.yandex}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-white/[0.06] hover:bg-[#086288] text-xs font-semibold text-white border-t border-white/10 transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <IconYandex className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === "uz"
                      ? "Dr. Nozima — Yandex Xaritada ochish"
                      : lang === "ru"
                      ? "Д-р Нозима на Яндекс Картах"
                      : "Dr. Nozima on Yandex Maps"}
                  </span>
                </span>
                <span className="text-[#97D7FF]" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (right/bottom clearance for fixed FloatingActionHub) */}
        <div className="pt-6 pb-24 sm:pb-20 md:pb-8 md:pr-64 lg:pr-72 min-[1900px]:pr-0 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-slate-400">
          <p className="text-center md:text-left leading-relaxed">
            © {new Date().getFullYear()} «SEVDO DENTA» MCHJ (STIR: 311570124).{" "}
            {lang === "uz"
              ? "Bosh shifokor va asoschi: Dr. Nozima Baxtiyarovna (Kozimova Nozimabonu). Barcha huquqlar himoyalangan."
              : lang === "ru"
              ? "Главный врач и основатель: Д-р Нозима Бахтияровна (Козимова Нозимабону). Все права защищены."
              : "Founder & Lead Dentist: Dr. Nozima Baxtiyarovna (Kozimova Nozimabonu). All rights reserved."}
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 text-slate-400 shrink-0">
            <a
              href="/qr-stand.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#97D7FF] hover:text-white transition-colors font-medium"
            >
              <IconSparkleStar className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>
                {lang === "uz"
                  ? "Resepshin QR Stendi"
                  : lang === "ru"
                  ? "QR-Стенд для Ресепшена"
                  : "Reception Dual QR Stand"}
              </span>
            </a>
            <span className="hidden sm:inline text-slate-600" aria-hidden="true">·</span>
            <span>
              {lang === "uz"
                ? "Andijon shahri · «Sevdo Denta» Klinikasi"
                : lang === "ru"
                ? "г. Андижан · Клиника «Sevdo Denta»"
                : "Andijan · «Sevdo Denta» Clinic"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
