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

  return (
    <footer className="bg-[#042433] text-slate-300 pt-10 sm:pt-14 pb-24 sm:pb-20 md:pb-8 border-t border-[#086288]/40 mt-12 sm:mt-16">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Top Classic 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Bio (4 cols — full width for logo subtitle) */}
          <div className="lg:col-span-4 space-y-4">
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

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-md bg-white/10 text-white border border-white/15">
                <IconShieldCheck className="w-3.5 h-3.5 text-[#97D7FF]" />
                <span>
                  {lang === "uz" ? "100% Steril va Og'riqsiz" : lang === "ru" ? "100% Стерильно и Без Боли" : "100% Sterile & Painless"}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-md bg-[#086288]/40 text-white border border-[#086288]/60">
                <IconAward className="w-3.5 h-3.5 text-[#97D7FF]" />
                <span>{getExperienceBadge(lang)}</span>
              </span>
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#97D7FF]">
              {lang === "uz" ? "Sahifalar" : lang === "ru" ? "Навигация" : "Navigation"}
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={to(item.path)}
                    className="text-slate-300/85 hover:text-white transition-colors inline-block py-0.5 sm:py-1"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Main Dental Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#97D7FF]">
              {lang === "uz" ? "Asosiy Xizmatlar" : lang === "ru" ? "Основные Услуги" : "Core Specialties"}
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {specialtyLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={to(item.path)}
                    className="text-slate-300/85 hover:text-white transition-colors inline-block py-0.5 sm:py-1"
                  >
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Socials (3 cols — clean unboxed classic rows) */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#97D7FF]">
              {lang === "uz" ? "Manzil va Aloqa" : lang === "ru" ? "Адрес и Контакты" : "Clinic & Contact"}
            </p>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-300/90">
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
                <div className="flex flex-col space-y-1">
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

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={DOCTOR_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#086288] text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <IconTelegram className="w-3.5 h-3.5 text-white" />
                <span>Telegram</span>
              </a>
              <a
                href={DOCTOR_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#086288] text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <IconInstagram className="w-3.5 h-3.5 text-white" />
                <span>Instagram</span>
              </a>
              <a
                href={PRIMARY_CLINIC.maps.yandex}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#086288] text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <IconYandex className="w-3.5 h-3.5" />
                <span>
                  {lang === "uz" ? "Yandex Xarita" : lang === "ru" ? "Яндекс Карта" : "Yandex Map"}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated Clean Yandex Map Strip (Dr. Nozima separate pin oid=48640986136) */}
        <div className="py-7 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#97D7FF]">
              {lang === "uz"
                ? "Yandex Xaritadagi Manzil"
                : lang === "ru"
                ? "Мы на Яндекс Картах"
                : "Find Us on Yandex Maps"}
            </p>
            <p className="text-xs sm:text-sm text-slate-300/85 leading-relaxed">
              {lang === "uz"
                ? "Dr. Nozima Baxtiyarovna — Andijon shahri, A.Fitrat ko'chasi 251B-uy («Sevdo Denta» klinikasi, Eski Shahar hududi)."
                : lang === "ru"
                ? "Д-р Нозима Бахтияровна — г. Андижан, ул. А. Фитрата, 251Б (клиника «Sevdo Denta», район Старого города)."
                : "Dr. Nozima Baxtiyarovna — 251B A. Fitrat St, Old City, Andijan («Sevdo Denta» Clinic)."}
            </p>
            <div>
              <a
                href={PRIMARY_CLINIC.maps.yandex}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-[#086288] text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <IconYandex className="w-4 h-4 shrink-0" />
                <span>
                  {lang === "uz"
                    ? "Dr. Nozima — Yandex Xaritada ochish →"
                    : lang === "ru"
                    ? "Открыть в Яндекс Картах →"
                    : "Open in Yandex Maps →"}
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="w-full h-44 sm:h-48 rounded-xl overflow-hidden border border-white/15 bg-[#063c54]">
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
                className="w-full h-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (clean text + FloatingActionHub clearance) */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-slate-400 md:pr-64 lg:pr-72 min-[1900px]:pr-0">
          <p className="text-center md:text-left leading-relaxed">
            © {new Date().getFullYear()} «SEVDO DENTA» MCHJ (STIR: 311570124).{" "}
            {lang === "uz"
              ? "Bosh shifokor va asoschi: Dr. Nozima Baxtiyarovna (Kozimova Nozimabonu). Barcha huquqlar himoyalangan."
              : lang === "ru"
              ? "Главный врач и основатель: Д-р Нозима Бахтияровна (Козимова Нозимабону). Все права защищены."
              : "Founder & Lead Dentist: Dr. Nozima Baxtiyarovna (Kozimova Nozimabonu). All rights reserved."}
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 text-slate-400 shrink-0">
            <a
              href="/qr-stand.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#97D7FF] hover:underline inline-flex items-center gap-1.5 font-medium"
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
            <span aria-hidden="true">·</span>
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
