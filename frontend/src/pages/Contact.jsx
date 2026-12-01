import { Link } from "react-router-dom";
import { useLanguage, useLocalizedPath } from "../context/LanguageContext";
import { PRIMARY_CLINIC } from "../constants/clinics";
import { PAGE_SEO, getPageKeywords } from "../constants/seo";
import Seo from "../components/Seo";
import { buildContactPageSchema } from "../utils/structuredData";
import ClinicLocationMap from "../components/ClinicLocationMap";
import {
  IconPhone,
  IconTelegram,
  IconInstagram,
  IconClock,
  IconMail,
} from "../components/MedicalIcons";

const Contact = () => {
  const { lang } = useLanguage();
  const to = useLocalizedPath();
  const c = PRIMARY_CLINIC;
  const seo = PAGE_SEO.contact[lang] || PAGE_SEO.contact.uz;

  const breadcrumbs = [
    {
      name: lang === "ru" ? "Главная" : lang === "en" ? "Home" : "Bosh sahifa",
      path: "/",
    },
    {
      name: lang === "ru" ? "Контакты" : lang === "en" ? "Contact" : "Aloqa va Manzil",
      path: "/contact",
    },
  ];
  const contactSchema = buildContactPageSchema(lang, breadcrumbs);

  return (
    <div className="py-4 sm:py-8 space-y-8 sm:space-y-10">
      <Seo
        page="contact"
        path="/contact"
        title={seo.title}
        description={seo.description}
        keywords={getPageKeywords("contact", lang)}
        schemaJson={contactSchema}
      />

      {/* Semantic Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="text-xs sm:text-sm font-semibold text-slate-500 flex items-center gap-2"
      >
        <Link to={to("/")} className="hover:text-[#086288] transition-colors">
          {lang === "ru" ? "Главная" : lang === "en" ? "Home" : "Bosh sahifa"}
        </Link>
        <span>/</span>
        <span className="text-[#086288] font-bold" aria-current="page">
          {lang === "ru" ? "Контакты" : lang === "en" ? "Contact" : "Aloqa va Manzil"}
        </span>
      </nav>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4D8DBA]">
          {lang === "uz"
            ? "Andijon · A.Fitrat 251B (Eski Shahar) · Sevdo Denta"
            : lang === "ru"
            ? "Андижан · ул. А. Фитрата, 251Б (Эски Шахар) · Sevdo Denta"
            : "Andijan · 251B A. Fitrat St (Old City) · Sevdo Denta"}
        </p>
        <h1 className="font-serif-classic text-3xl sm:text-4xl md:text-5xl font-bold text-[#086288]">
          {lang === "uz"
            ? "Aloqa va Klinika Manzili"
            : lang === "ru"
            ? "Контакты и Адрес Клиники"
            : "Contact & Clinic Location"}
        </h1>
        <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl mx-auto">
          {lang === "uz"
            ? "Dr. Nozima Baxtiyarovna qabuliga telefon, Telegram, Instagram orqali bog'lanishingiz yoki onlayn qabul sahifasida vaqt tanlashingiz mumkin."
            : lang === "ru"
            ? "Свяжитесь с Д-ром Нозимой Бахтияровной по телефону, в Telegram, Instagram или выберите удобное время на странице онлайн-записи."
            : "Reach Dr. Nozima Baxtiyarovna directly by phone, Telegram, Instagram, or schedule a time on our online booking page."}
        </p>
      </div>

      {/* Symmetrical 2x2 Contact Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Phone Card */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D1E4F0] hover:border-[#4D8DBA]/80 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#F4F8FB] border border-[#D1E4F0] flex items-center justify-center shrink-0 text-[#086288]">
              <IconPhone className="w-5 h-5 text-[#086288]" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4D8DBA]">
                {lang === "uz"
                  ? "To'g'ridan-to'g'ri Qo'ng'iroq"
                  : lang === "ru"
                  ? "Прямой Телефон"
                  : "Direct Phone"}
              </span>
              <a
                href={`tel:${c.phoneRaw}`}
                className="block font-serif-classic text-xl sm:text-2xl font-bold text-[#086288] hover:text-[#4D8DBA] transition-colors"
              >
                {c.phone}
              </a>
              <p className="text-xs text-slate-500">
                {c.hours[lang]} ·{" "}
                <a
                  href={`tel:${c.phoneReceptionRaw}`}
                  className="font-semibold text-slate-700 hover:text-[#086288]"
                >
                  {c.phoneReception}
                </a>
              </p>
            </div>
          </div>
          <a
            href={`tel:${c.phoneRaw}`}
            className="px-5 py-2.5 rounded-xl bg-[#086288] hover:bg-[#064b69] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 transition-colors w-full sm:w-auto"
          >
            <IconPhone className="w-4 h-4 text-white" />
            <span>
              {lang === "uz" ? "Qo'ng'iroq" : lang === "ru" ? "Позвонить" : "Call Now"}
            </span>
          </a>
        </div>

        {/* Telegram Card */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D1E4F0] hover:border-[#4D8DBA]/80 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#F4F8FB] border border-[#D1E4F0] flex items-center justify-center shrink-0">
              <IconTelegram className="w-5 h-5 text-[#229ED9]" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4D8DBA]">
                {lang === "uz"
                  ? "Telegram Kanal va Konsultatsiya"
                  : lang === "ru"
                  ? "Telegram-канал и Консультация"
                  : "Telegram Channel & Inquiries"}
              </span>
              <p className="text-base sm:text-xl font-bold text-[#086288] truncate">
                {c.telegramHandle}
              </p>
              <p className="text-xs text-slate-500">
                {lang === "uz"
                  ? "Rentgen suratini yuborish va maslahat olish"
                  : lang === "ru"
                  ? "Отправьте снимок зуба и получите ответ врача"
                  : "Send dental X-rays and get quick answers"}
              </p>
            </div>
          </div>
          <a
            href={c.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#4D8DBA] hover:bg-[#086288] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 transition-colors w-full sm:w-auto"
          >
            <IconTelegram className="w-4 h-4 text-white" />
            <span>Telegram</span>
          </a>
        </div>

        {/* Instagram Card */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D1E4F0] hover:border-[#4D8DBA]/80 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#F4F8FB] border border-[#D1E4F0] flex items-center justify-center shrink-0">
              <IconInstagram className="w-5 h-5 text-[#086288]" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4D8DBA]">
                {lang === "uz"
                  ? "Instagram Portfolio"
                  : lang === "ru"
                  ? "Портфолио в Instagram"
                  : "Instagram Portfolio"}
              </span>
              <p className="text-base sm:text-xl font-bold text-[#086288] truncate">
                {c.instagramHandle}
              </p>
              <p className="text-xs text-slate-500">
                {lang === "uz"
                  ? "Klinik amaliyot, foydali maslahatlar va yangiliklar"
                  : lang === "ru"
                  ? "Клиническая практика, советы стоматолога и кейсы"
                  : "Clinical cases, oral health guidance & daily updates"}
              </p>
            </div>
          </div>
          <a
            href={c.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#F4F8FB] hover:bg-[#086288] text-[#086288] hover:text-white border border-[#D1E4F0] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 transition-colors w-full sm:w-auto group"
          >
            <IconInstagram className="w-4 h-4 text-[#086288] group-hover:text-white transition-colors" />
            <span>Instagram</span>
          </a>
        </div>

        {/* Email Card */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#D1E4F0] hover:border-[#4D8DBA]/80 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#F4F8FB] border border-[#D1E4F0] flex items-center justify-center shrink-0">
              <IconMail className="w-5 h-5 text-[#086288]" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4D8DBA]">
                {lang === "uz"
                  ? "Rasmiy Elektron Pochta"
                  : lang === "ru"
                  ? "Официальная Электронная Почта"
                  : "Official Email"}
              </span>
              <p className="text-sm sm:text-base font-bold text-[#086288] break-all">
                {c.email}
              </p>
              <p className="text-xs text-slate-500">
                {lang === "uz"
                  ? "Rasmiy murojaatlar va tibbiy hujjatlar almashinuvi"
                  : lang === "ru"
                  ? "Официальные запросы и медицинские документы"
                  : "Official inquiries and clinical documentation"}
              </p>
            </div>
          </div>
          <a
            href={`mailto:${c.email}`}
            className="px-5 py-2.5 rounded-xl bg-[#F4F8FB] hover:bg-[#086288] text-[#086288] hover:text-white border border-[#D1E4F0] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 transition-colors w-full sm:w-auto group"
          >
            <IconMail className="w-4 h-4 text-[#086288] group-hover:text-white transition-colors" />
            <span>Email</span>
          </a>
        </div>
      </div>

      {/* Direct Online Booking Strip */}
      <div className="bg-gradient-to-r from-[#063c54] via-[#086288] to-[#0a5475] rounded-2xl p-5 sm:p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#97D7FF]">
            {lang === "uz"
              ? "Navbatsiz Qabul · Sevdo Denta"
              : lang === "ru"
              ? "Запись Без Очереди · Sevdo Denta"
              : "Zero-Wait Appointment · Sevdo Denta"}
          </p>
          <h2 className="font-serif-classic text-xl sm:text-2xl font-bold text-white">
            {lang === "uz"
              ? "Qabul uchun o'zingizga qulay bo'sh kun va soatni tanlang"
              : lang === "ru"
              ? "Выберите удобный день и время для приёма онлайн"
              : "Choose your preferred date and time slot online"}
          </h2>
        </div>
        <Link
          to={to("/booking")}
          className="px-6 py-3 rounded-xl bg-white text-[#086288] hover:bg-[#E6F1F7] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shrink-0 transition-colors w-full sm:w-auto shadow-xs"
        >
          <IconClock className="w-4 h-4 text-[#086288]" />
          <span>
            {lang === "uz"
              ? "Qabulga Yozilish →"
              : lang === "ru"
              ? "Записаться на Приём →"
              : "Book Appointment →"}
          </span>
        </Link>
      </div>

      {/* Full Interactive Map & Address Card */}
      <ClinicLocationMap compact />
    </div>
  );
};

export default Contact;
