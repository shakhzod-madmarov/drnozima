import { getYearsOfExperience } from "./doctor.js";

export const SITE_ORIGIN = "https://drnozima.uz";

const years = getYearsOfExperience();

/**
 * Per-page, per-language SEO copy optimized for Google, Yandex, and AI Search Engines.
 * Kept concise (~55-65 chars titles, ~150-160 chars descriptions) so search results
 * never truncate core doctor and location keywords.
 */
export const PAGE_SEO = {
  home: {
    uz: {
      title: "Ayol Stomatolog Andijon — Dr. Nozima Baxtiyarovna | Sevdo Denta",
      description: `Andijon shahridagi yetakchi ayol stomatolog Dr. Nozima Baxtiyarovna (Kozimova Nozimabonu) — «Sevdo Denta» klinikasi (A.Fitrat 251B). ${years} yillik tajriba, ADTI bitiruvchisi, 100% og'riqsiz tish davolash, tsirkoniy karonka, E-max vinirlar va implantatsiya. Tel: +998 (91) 619-95-00.`,
    },
    ru: {
      title: "Женский Стоматолог Андижан — Д-р Нозима Бахтияровна | Sevdo Denta",
      description: `Ведущий врач-стоматолог женщина в Андижане Д-р Нозима Бахтияровна — клиника «Sevdo Denta» (ул. А. Фитрата, 251Б). ${years} лет опыта, АГМИ, 100% безболезненное лечение кариеса, циркониевые коронки, виниры E-max. Тел: +998 (91) 619-95-00.`,
    },
    en: {
      title: "Female Dentist in Andijan — Dr. Nozima Baxtiyarovna | Sevdo Denta",
      description: `Leading certified female dentist in Andijan Dr. Nozima Baxtiyarovna — «Sevdo Denta» Dental Clinic (251B A. Fitrat St). ${years} years experience, 100% painless restorative care, zirconia crowns, E-max veneers. Tel: +998 (91) 619-95-00.`,
    },
  },
  services: {
    uz: {
      title: "Stomatologiya Xizmatlari 2026 Andijon — Dr. Nozima | Sevdo Denta",
      description:
        "Andijon A.Fitrat 251B «Sevdo Denta»da 100% og'riqsiz tish davolash, tsirkoniy karonka, E-max vinirlar, implantatsiya, tish olish va lazerli oqartirish.",
    },
    ru: {
      title: "Услуги Стоматологии в Андижане 2026 — Д-р Нозима | Sevdo Denta",
      description:
        "Полный спектр стоматологических услуг у врача-стоматолога женщины в Андижане (ул. А. Фитрата 251Б): лечение без боли, циркониевые коронки, виниры E-max и импланты.",
    },
    en: {
      title: "Dental Services in Andijan 2026 — Dr. Nozima | Sevdo Denta",
      description:
        "Comprehensive painless dentistry in Andijan: fillings, root canals, zirconia crowns, E-max veneers, implants, and ZOOM 4 whitening at 251B A. Fitrat St.",
    },
  },
  about: {
    uz: {
      title: `Dr. Nozima Baxtiyarovna — Ayol Stomatolog (${years} Yil Tajriba)`,
      description: `Stomatolog Nozima Baxtiyarovna — Andijon shahrida faoliyat yurituvchi yetakchi ayol stomatolog-terapevt va ortoped. ADTI bitiruvchisi, ${years} yillik tajriba, «Sevdo Denta» asoschisi.`,
    },
    ru: {
      title: `Д-р Нозима Бахтияровна — Стоматолог в Андижане (${years} Лет Опыта)`,
      description: `Стоматолог Нозима Бахтияровна — ведущий врач-стоматолог женщина в Андижане, основатель клиники «Sevdo Denta» (ул. А. Фитрата, 251Б). Выпускница АГМИ, ${years} лет практики.`,
    },
    en: {
      title: `About Dr. Nozima Baxtiyarovna — Dentist in Andijan (${years} Yrs)`,
      description: `Meet certified female dentist and prosthodontist Dr. Nozima Baxtiyarovna, founder of «Sevdo Denta» Clinic in Andijan (251B A. Fitrat St) with ${years} years clinical experience.`,
    },
  },
  contact: {
    uz: {
      title: "Aloqa va Manzil: A.Fitrat 251B — Stomatolog Nozima | Sevdo Denta",
      description:
        "Andijon shahri, A.Fitrat 251B («Sevdo Denta»). Qabulga yozilish: +998 (91) 619-95-00, +998 (99) 197-50-01, Telegram: @Miss_Dentist_95, Google va Yandex Xarita.",
    },
    ru: {
      title: "Контакты и Адрес: Фитрата 251Б — Д-р Нозима | Sevdo Denta",
      description:
        "г. Андижан, ул. А. Фитрата, 251Б (Эски Шахар, клиника «Sevdo Denta»). Телефоны: +998 (91) 619-95-00, +998 (99) 197-50-01, Telegram: @Miss_Dentist_95.",
    },
    en: {
      title: "Contact & Location: 251B Fitrat St — Dr. Nozima | Sevdo Denta",
      description:
        "Visit Dr. Nozima Baxtiyarovna at «Sevdo Denta» Clinic, 251B A. Fitrat St, Andijan. Phone: +998 (91) 619-95-00, Telegram: @Miss_Dentist_95.",
    },
  },
  booking: {
    uz: {
      title: "Qabulga Yozilish — Ayol Stomatolog Dr. Nozima | Sevdo Denta",
      description:
        "Dr. Nozima Baxtiyarovna qabuliga onlayn yozilish: bo'sh kunlar va soatlarni tanlang. Andijon, A.Fitrat 251B, «Sevdo Denta». Tel: +998 (91) 619-95-00.",
    },
    ru: {
      title: "Онлайн-Запись — Стоматолог Д-р Нозима | Sevdo Denta Андижан",
      description:
        "Онлайн-запись к врачу-стоматологу женщине Д-ру Нозиме Бахтияровне: выберите удобный день и время. Клиника «Sevdo Denta», Андижан, Фитрата 251Б.",
    },
    en: {
      title: "Book Appointment — Female Dentist Dr. Nozima | Sevdo Denta",
      description:
        "Direct online appointment booking with female dentist Dr. Nozima Baxtiyarovna in Andijan at «Sevdo Denta» Clinic (251B A. Fitrat St).",
    },
  },
  notFound: {
    uz: {
      title: "Sahifa topilmadi (404) — Dr. Nozima Baxtiyarovna",
      description: "Siz qidirgan sahifa topilmadi. Bosh sahifaga qayting yoki stomatologik xizmatlarimiz bilan tanishing.",
    },
    ru: {
      title: "Страница не найдена (404) — Д-р Нозима Бахтияровна",
      description: "Запрашиваемая страница не найдена. Вернитесь на главную или выберите нужную стоматологическую услугу.",
    },
    en: {
      title: "Page Not Found (404) — Dr. Nozima Baxtiyarovna",
      description: "The page you requested could not be found. Return to the homepage or browse our dental services.",
    },
  },

  /* ── Individual Service Routes SEO ── */
  "tish-davolash": {
    uz: {
      title: "Og'riqsiz Tish Davolash va Karies Andijon — Dr. Nozima",
      description:
        "Kechki tish og'rig'ini to'xtatish, 100% og'riqsiz karies va pulpit davolash, Germaniya (3M Filtek) va Yaponiya (Estelite) plombalari. Andijon, A.Fitrat 251B.",
    },
    ru: {
      title: "Острая Зубная Боль и Лечение Кариеса Андижан — Д-р Нозима",
      description:
        "Срочная помощь при зубной боли и лечение кариеса/каналов на 100% без боли в Андижане (ул. А. Фитрата 251Б, Sevdo Denta). Тел: +998 (91) 619-95-00.",
    },
    en: {
      title: "Painless Cavity & Toothache Treatment Andijan — Dr. Nozima",
      description:
        "Immediate toothache relief and 100% painless root canal therapy at «Sevdo Denta» Clinic, 251B A. Fitrat St, Andijan. Genuine German & Japanese composites.",
    },
  },
  ortopediya: {
    uz: {
      title: "Tish Karonkalari va Tsirkoniy Qoplamalar Andijon — Dr. Nozima",
      description:
        "Andijonda CAD/CAM monolit tsirkoniy va E-max keramik koronkalari bilan tishlarni mustahkam tiklash. A.Fitrat 251B, «Sevdo Denta». Tel: +998 (91) 619-95-00.",
    },
    ru: {
      title: "Циркониевые Коронки и Протезирование Андижан — Д-р Нозима",
      description:
        "Монолитный цирконий CAD/CAM и безметалловые коронки E-max под ключ у врача-ортопеда Нозимы Бахтияровны в Андижане. +998 (91) 619-95-00.",
    },
    en: {
      title: "Zirconia Dental Crowns & Bridges in Andijan — Dr. Nozima",
      description:
        "CAD/CAM monolithic zirconia and E-max ceramic dental crowns in Andijan at «Sevdo Denta» (251B A. Fitrat St). High strength & natural aesthetics.",
    },
  },
  "estetik-stomatologiya": {
    uz: {
      title: "E-max Vinirlar va Estetik Tabassum Andijon — Dr. Nozima",
      description:
        "Egri tishlar, oraliq tirqishlar (diastema) va rang o'zgarishini Shveysariya Ivoclar E-max vinirlari bilan 1-2 tashrifda mukammal tiklash. A.Fitrat 251B.",
    },
    ru: {
      title: "Керамические Виниры E-max и Эстетика Андижан — Д-р Нозима",
      description:
        "Исправление кривизны, сколов и диастемы за 1–2 визита швейцарскими винирами E-max в Андижане (ул. А. Фитрата 251Б, Sevdo Denta).",
    },
    en: {
      title: "E-max Porcelain Veneers & Smile Design Andijan — Dr. Nozima",
      description:
        "Correct crooked teeth, diastema gaps, and chips using Swiss Ivoclar E-max porcelain veneers in Andijan at «Sevdo Denta» (251B A. Fitrat St).",
    },
  },
  implantatsiya: {
    uz: {
      title: "Tish Implantatsiyasi Andijon (Osstem, Straumann) — Dr. Nozima",
      description:
        "Qo'shni sog'lom tishlarni charxlamasdan yo'qotilgan tishni Osstem va Straumann biotitan implantlari bilan og'riqsiz tiklash. A.Fitrat 251B, «Sevdo Denta».",
    },
    ru: {
      title: "Имплантация Зубов в Андижане (Osstem) — Д-р Нозима",
      description:
        "Безболезненная имплантация зубов в Андижане без обточки соседних на оригинальных системах Osstem и Straumann. +998 (91) 619-95-00.",
    },
    en: {
      title: "Dental Implants in Andijan (Osstem, Straumann) — Dr. Nozima",
      description:
        "Permanent tooth replacement without grinding adjacent teeth using genuine Osstem & Straumann titanium implants in Andijan (251B A. Fitrat St).",
    },
  },
  "tish-oqartirish": {
    uz: {
      title: "ZOOM Tish Oqartirish va AirFlow Andijon — Dr. Nozima",
      description:
        "Tish emaliga zarar yetkazmasdan Philips ZOOM 4 sovuq nurli oqartirish va ultratovushli AirFlow tozalash. Andijon, A.Fitrat 251B, «Sevdo Denta».",
    },
    ru: {
      title: "Отбеливание Зубов ZOOM 4 и Чистка AirFlow Андижан — Д-р Нозима",
      description:
        "Безопасное отбеливание зубов холодным светом и ультразвуковая чистка AirFlow в Андижане. Осветление без вреда для эмали. +998 (91) 619-95-00.",
    },
    en: {
      title: "ZOOM 4 Teeth Whitening & AirFlow Cleaning Andijan — Dr. Nozima",
      description:
        "Enamel-safe cold LED teeth whitening and ultrasonic AirFlow prophylaxis in Andijan at «Sevdo Denta» (251B A. Fitrat St).",
    },
  },
  xirurgiya: {
    uz: {
      title: "Og'riqsiz Tish Olish va Aql Tishi Andijon — Dr. Nozima",
      description:
        "Andijonda murakkab va aql tishlarini (vosmerka) suyak to'qimasini asrab 100% og'riqsiz atravmatik olish. A.Fitrat 251B, «Sevdo Denta».",
    },
    ru: {
      title: "Безболезненное Удаление Зубов и Восьмерки Андижан — Д-р Нозима",
      description:
        "Атравматичное безболезненное удаление зубов любой сложности и зубов мудрости под надежной анестезией в клинике «Sevdo Denta». +998 (91) 619-95-00.",
    },
    en: {
      title: "Painless Tooth & Wisdom Tooth Extraction Andijan — Dr. Nozima",
      description:
        "100% painless tooth and wisdom tooth removal preserving bone architecture in Andijan at «Sevdo Denta» Clinic (251B A. Fitrat St).",
    },
  },
  "rentgen-diagnostika": {
    uz: {
      title: "Raqamli Tish Rentgeni va Viziografiya Andijon — Dr. Nozima",
      description:
        "90% kam nurlanishli zamonaviy raqamli 3D viziograf yordamida tish ildiz kanallari va yashirin kariesni 2 soniyada aniqlash. Andijon, A.Fitrat 251B.",
    },
    ru: {
      title: "Цифровой Рентген Зубов и Визиография Андижан — Sevdo Denta",
      description:
        "Мгновенная цифровая радиовизиография зубов в Андижане с минимальной лучевой нагрузкой. Точная диагностика каналов за 2 секунды. +998 (91) 619-95-00.",
    },
    en: {
      title: "Digital Dental X-Ray & Radiovisiography Andijan — Dr. Nozima",
      description:
        "Ultra-low radiation digital dental imaging and root canal diagnostics in 2 seconds at «Sevdo Denta» Clinic, Andijan (251B A. Fitrat St).",
    },
  },
};

/**
 * Focused, spam-free per-page keywords tailored to each page's actual topic.
 * Yandex penalizes giant multi-kilobyte keyword stuffing across every route;
 * concise per-page keywords improve relevance while keeping clean quality signals.
 */
export const PAGE_KEYWORDS = {
  uz: "ayol stomatolog andijon, stomatolog nozima baxtiyarovna, sevdo denta andijon, andijonda stomatologiya, og'riqsiz tish davolash, tsirkoniy karonka, e-max vinirlar, tish implantatsiyasi, a fitrat 251b",
  ru: "женский стоматолог андижан, стоматолог нозима бахтияровна, севдо дента андижан, стоматология в андижане, лечение зубов без боли, циркониевые коронки, виниры e-max, фитрата 251б",
  en: "female dentist andijan, dr nozima baxtiyarovna, sevdo denta andijan, dentistry in andijan, painless dental clinic andijan, zirconia crowns, porcelain veneers, dental implants",

  home: {
    uz: "ayol stomatolog andijon, stomatolog nozima, nozima stomatolog andijon, dr nozima baxtiyarovna, sevdo denta andijon, andijon stomatologiya klinikasi, og'riqsiz tish davolash, tsirkoniy karonka, vinirlar, a fitrat 251b, eski shahar stomatolog, стоматолог нозима андижон, аёл стоматолог андижон",
    ru: "стоматолог нозима, стоматолог нозима андижан, женский стоматолог андижан, доктор нозима бахтияровна, севдо дента андижан, стоматология в андижане, лечение зубов без боли, циркониевые коронки, виниры, ул фитрата 251б",
    en: "dentist nozima andijan, female dentist andijan, dr nozima baxtiyarovna, sevdo denta clinic andijan, dental clinic andijan, painless dentistry andijan, zirconia crowns, porcelain veneers",
  },
  services: {
    uz: "stomatologiya xizmatlari andijon, tish davolash narxi, tish karonkalari narxi, tish implanti andijon, tish olish narxi, lazerli tish oqartirish, vinirlar andijon, sevdo denta xizmatlar",
    ru: "услуги стоматологии андижан, лечение кариеса цены, циркониевые коронки цена, имплантация зубов андижан, удаление зуба без боли, отбеливание зубов zoom 4, виниры e-max",
    en: "dental services andijan, dental crown prices, dental implant cost andijan, painless cavity filling, wisdom tooth removal, zoom 4 teeth whitening, sevdo denta",
  },
  about: {
    uz: "stomatolog nozima baxtiyarovna, kozimova nozimabonu, ayol stomatolog andijon, adti bitiruvchisi stomatolog, sevdo denta asoschisi, 7 yillik tajriba, sertifikatlangan stomatolog",
    ru: "врач стоматолог нозима бахтияровна, козимова нозимабону, женщина стоматолог андижан, выпускница агми, основатель севдо дента, опыт работы 7 лет",
    en: "dr nozima baxtiyarovna, kozimova nozimabonu, certified female dentist andijan, adti graduate, sevdo denta founder, prosthodontist experience",
  },
  contact: {
    uz: "sevdo denta manzili, a fitrat 251b stomatologiya, eski shahar stomatolog, dr nozima telefon raqami, stomatolog qabuli andijon, yandex xarita sevdo denta",
    ru: "адрес севдо дента андижан, ул а фитрата 251б, телефон стоматолога нозимы, контакты клиники андижан, старый город стоматология",
    en: "sevdo denta clinic address, 251b fitrat street andijan, old town dental clinic, dr nozima phone number, dentist map andijan",
  },
  booking: {
    uz: "stomatolog qabuliga yozilish andijon, onlayn navbat stomatolog, dr nozima qabul vaqtlari, navbatsiz stomatolog andijon, sevdo denta onlayn yozilish",
    ru: "онлайн запись к стоматологу андижан, запись к доктору нозиме, выбрать время приема, стоматолог без очередей андижан",
    en: "online dentist booking andijan, book visit dr nozima, dental appointment schedule, zero wait dental clinic andijan",
  },
  "tish-davolash": {
    uz: "tish davolash andijon, og'riqsiz tish davolash, kechki tish og'rig'i, karies davolash, pulpit nerv olish, 3m filtek plomba, tokuyama estelite plomba",
    ru: "лечение зубов андижан, острая зубная боль ночью, лечение кариеса и пульпита без боли, удаление нерва зуба, световая пломба 3m filtek estelite",
    en: "toothache relief andijan, painless cavity filling, root canal treatment andijan, 3m filtek composite, emergency dentist andijan",
  },
  ortopediya: {
    uz: "tsirkoniy karonka andijon, tish karonkalari narxi, cad cam karonka, keramik koprik, tish qo'yish andijon, ortoped stomatolog andijon",
    ru: "циркониевые коронки андижан, коронки на зубы цены, протезирование зубов андижан, мостовидные протезы, безметалловая керамика",
    en: "zirconia crowns andijan, dental crowns cost, cad cam ceramic bridges, metal free crowns, prosthodontist andijan",
  },
  "estetik-stomatologiya": {
    uz: "e-max vinirlar andijon, keramik vinir narxi, diastema tirqish yopish, breketsiz tish tekislash, gollivud tabassumi andijon, badiiy restavratsiya",
    ru: "виниры e-max андижан, керамические виниры цена, убрать щель между зубами диастема, выравнивание зубов без брекетов, голливудская улыбка",
    en: "e-max veneers andijan, porcelain veneers, diastema gap closure, crooked teeth without braces, cosmetic dentist andijan",
  },
  implantatsiya: {
    uz: "tish implantatsiyasi andijon, tish implanti narxi, osstem implant, straumann implant, qo'shni tishni charxlamasdan tish qo'yish",
    ru: "имплантация зубов андижан, зубные импланты цена, импланты osstem straumann, титановый имплант без обточки соседних",
    en: "dental implants andijan, osstem straumann implants, titanium tooth replacement, implantology andijan",
  },
  "tish-oqartirish": {
    uz: "zoom tish oqartirish andijon, philips zoom 4, lazerli tish oqartirish, airflow tozalash, tish toshini tozalash andijon, milk qonashi",
    ru: "отбеливание зубов zoom 4 андижан, лазерное отбеливание, чистка зубов airflow, удаление зубного камня ультразвуком",
    en: "philips zoom 4 whitening andijan, laser teeth whitening, airflow dental prophylaxis, ultrasonic tartar removal",
  },
  xirurgiya: {
    uz: "og'riqsiz tish olish andijon, tish olish narxi, aql tishini oldirish, vosmerka tish olish, flyus davolash andijon, atravmatik jarrohlik",
    ru: "удаление зубов без боли андижан, удаление зуба мудрости восьмерки, сложное удаление, флюс лечение десны",
    en: "painless tooth extraction andijan, wisdom tooth removal cost, atraumatic oral surgery andijan",
  },
  "rentgen-diagnostika": {
    uz: "tish rentgeni andijon, raqamli 3d viziografiya, ildiz kanali rentgeni, yashirin karies diagnostikasi",
    ru: "рентген зуба андижан, цифровая радиовизиография, прицельный снимок зуба, диагностика каналов",
    en: "dental x-ray andijan, digital 3d radiovisiography, low dose dental imaging, root canal diagnostics",
  },
};

export const getPageSeo = (page, lang) => {
  const entry = PAGE_SEO[page];
  if (!entry) return null;
  return entry[lang] || entry.uz;
};

export const getPageKeywords = (page, lang) => {
  const entry = PAGE_KEYWORDS[page];
  if (entry && entry[lang]) return entry[lang];
  if (entry && entry.uz) return entry.uz;
  return PAGE_KEYWORDS[lang] || PAGE_KEYWORDS.uz;
};
