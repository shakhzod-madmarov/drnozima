import { SITE_ORIGIN } from "../constants/seo";
import { localizePath } from "./language";

/**
 * Ensures trailing slash on canonical routes for consistent indexing
 */
export const withTrailingSlash = (path) => (path.endsWith("/") ? path : `${path}/`);

export const urlFor = (path = "/", lang = "uz") =>
  `${SITE_ORIGIN}${withTrailingSlash(localizePath(path, lang))}`;

/**
 * Generate Schema.org BreadcrumbList
 * @param {Array<{ name: string, path: string }>} crumbs
 * @param {string} lang
 */
export const buildBreadcrumbSchema = (crumbs, lang = "uz") => ({
  "@type": "BreadcrumbList",
  "itemListElement": crumbs.map((crumb, idx) => ({
    "@type": "ListItem",
    "position": idx + 1,
    "name": crumb.name,
    "item": urlFor(crumb.path, lang),
  })),
});

/**
 * Generate Schema.org FAQPage for Google & Search Engine Rich Snippets
 * @param {Array<{ q: Record<string, string>, a: Record<string, string> }>} faqItems
 * @param {string} lang
 */
export const buildFaqSchema = (faqItems, lang = "uz") => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${urlFor("/", lang)}#faq`,
  "mainEntity": faqItems.map((item) => ({
    "@type": "Question",
    "name": item.q[lang] || item.q.uz,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": item.a[lang] || item.a.uz,
    },
  })),
});

/**
 * Generate Schema.org MedicalProcedure for a specific treatment
 * @param {object} service
 * @param {string} lang
 * @param {Array<{ name: string, path: string }>} breadcrumbs
 */
export const buildMedicalProcedureSchema = (service, lang = "uz", breadcrumbs = []) => {
  const serviceUrl = urlFor(`/services/${service.id}`, lang);
  const breadcrumbObj = breadcrumbs.length > 0 ? buildBreadcrumbSchema(breadcrumbs, lang) : null;

  const procedure = {
    "@type": "MedicalProcedure",
    "@id": `${serviceUrl}#procedure`,
    "name": service.title[lang] || service.title.uz,
    "description": service.shortDesc[lang] || service.shortDesc.uz,
    "procedureType": service.id === "xirurgiya" || service.id === "implantatsiya"
      ? "https://schema.org/SurgicalProcedure"
      : "https://schema.org/NoninvasiveProcedure",
    "bodyLocation": "https://en.wikipedia.org/wiki/Human_mouth",
    "relevantSpecialty": {
      "@type": "MedicalSpecialty",
      "name": "Dentistry",
    },
    "provider": {
      "@id": `${SITE_ORIGIN}/#dentist`,
    },
    "performer": {
      "@id": `${SITE_ORIGIN}/#doctor`,
    },
    "offers": {
      "@type": "Offer",
      "url": serviceUrl,
      "availability": "https://schema.org/InStock",
      "itemOffered": {
        "@type": "Service",
        "name": service.title[lang] || service.title.uz,
        "description": service.shortDesc[lang] || service.shortDesc.uz,
      },
      "seller": {
        "@id": `${SITE_ORIGIN}/#dentist`,
      },
    },
  };

  const graph = [];
  if (breadcrumbObj) graph.push(breadcrumbObj);
  graph.push(procedure);

  if (service.serviceFaq && service.serviceFaq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${serviceUrl}#faq`,
      "mainEntity": service.serviceFaq.map((item) => ({
        "@type": "Question",
        "name": item.q[lang] || item.q.uz,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a[lang] || item.a.uz,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

/**
 * Generate Schema.org Services Catalog (OfferCatalog + Breadcrumbs)
 * @param {Array<object>} services
 * @param {string} lang
 * @param {Array<{ name: string, path: string }>} breadcrumbs
 */
export const buildServicesCatalogSchema = (services, lang = "uz", breadcrumbs = []) => {
  const catalogUrl = urlFor("/services", lang);
  const breadcrumbObj = breadcrumbs.length > 0 ? buildBreadcrumbSchema(breadcrumbs, lang) : null;

  const catalogTitle = {
    uz: "Stomatologik Xizmatlar Katalogi — Dr. Nozima Baxtiyarovna",
    ru: "Каталог Стоматологических Услуг — Д-р Нозима Бахтияровна",
    en: "Dental Services Catalog — Dr. Nozima Baxtiyarovna",
  }[lang] || "Stomatologik Xizmatlar";

  const catalogObj = {
    "@type": "ItemList",
    "@id": `${catalogUrl}#catalog`,
    "name": catalogTitle,
    "description": {
      uz: "Andijon shahrida 100% og'riqsiz tish davolash, tsirkoniy karonka, E-max vinirlar va implantatsiya xizmatlari.",
      ru: "Полный спектр стоматологических услуг в Андижане: лечение без боли, циркониевые коронки, виниры и имплантация.",
      en: "Comprehensive dental services in Andijan: painless therapy, zirconia crowns, E-max veneers, and dental implants.",
    }[lang],
    "numberOfItems": services.length,
    "itemListElement": services.map((svc, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": svc.title[lang] || svc.title.uz,
      "url": urlFor(`/services/${svc.id}`, lang),
    })),
  };

  const graph = [];
  if (breadcrumbObj) graph.push(breadcrumbObj);
  graph.push(catalogObj);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

/**
 * Generate Schema.org About Page Schema (AboutPage + Physician + Breadcrumbs)
 */
export const buildAboutPageSchema = (lang = "uz", breadcrumbs = []) => {
  const pageUrl = urlFor("/about", lang);
  const breadcrumbObj = breadcrumbs.length > 0 ? buildBreadcrumbSchema(breadcrumbs, lang) : null;

  const aboutPage = {
    "@type": "AboutPage",
    "@id": `${pageUrl}#webpage`,
    "url": pageUrl,
    "name": {
      uz: "Dr. Nozima Baxtiyarovna Haqida — Ayol Stomatolog va Ortoped Andijon",
      ru: "О Докторе Нозиме Бахтияровне — Врач-Стоматолог Женщина в Андижане",
      en: "About Dr. Nozima Baxtiyarovna — Female Dentist & Prosthodontist in Andijan",
    }[lang],
    "mainEntity": {
      "@id": `${SITE_ORIGIN}/#doctor`,
    },
  };

  const doctorCredentials = [
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Composite Veneers — Frontal Tishlar Estetik Restavratsiyasi",
      "credentialCategory": "Certificate",
      "recognizedBy": {
        "@type": "Organization",
        "name": "Leksion-amaliy malaka kursi (Lektor: Ilxom Abbosov)",
      },
      "dateCreated": "2022-11-27",
    },
    {
      "@type": "EducationalOccupationalCredential",
      "name": "Tishni To'liq Koronka Uchun Charxlash (Crown Preparation)",
      "credentialCategory": "Certificate",
      "recognizedBy": {
        "@type": "EducationalOrganization",
        "name": "MARVA UNIVERSAL ACADEMY & Toshkent Davlat Stomatologiya Instituti",
      },
      "dateCreated": "2022-12-24",
    },
  ];

  const doctorEntity = {
    "@type": ["Person", "Physician"],
    "@id": `${SITE_ORIGIN}/#doctor`,
    "name": "Dr. Nozima Baxtiyarovna",
    "alternateName": [
      "Dr. Nozima",
      "Dr. Nozima Baxtiyarovna",
      "Stomatolog Nozima",
      "Stomatolog Nozima Baxtiyarovna",
      "Nozima stomatolog",
      "Ayol stomatolog Nozima",
      "Стоматолог Нозима",
      "Стоматолог Нозима Бахтияровна",
      "Нозима стоматолог",
      "Женщина-стоматолог Нозима",
      "Dentist Nozima",
      "Dentist Dr. Nozima Baxtiyarovna",
      "Kozimova Nozimabonu Baxtiyarovna",
      "Kozimova Nozimabonu",
      "Kozimova Nozima",
      "Nozimabonu Kozimova",
      "Козимова Нозима",
      "Козимова Нозимабону",
    ],
    "gender": "https://schema.org/Female",
    "jobTitle": {
      uz: "Vrach-stomatolog, ayol stomatolog-terapevt va ortoped",
      ru: "Врач-стоматолог, терапевт и ортопед (женщина-стоматолог)",
      en: "Dentist, Restorative Therapist & Prosthodontist (Female Dentist)",
    }[lang],
    "telephone": "+998916199500",
    "email": "drnozima.medinson@gmail.com",
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Andijon davlat tibbiyot instituti (ADTI)",
    },
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Composite Veneers — Frontal Tishlar Estetik Restavratsiyasi",
        "credentialCategory": "Certificate",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Leksion-amaliy malaka kursi (Lektor: Ilxom Abbosov)",
        },
        "dateCreated": "2022-11-27",
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Tishni To'liq Koronka Uchun Charxlash (Crown Preparation)",
        "credentialCategory": "Certificate",
        "recognizedBy": {
          "@type": "EducationalOrganization",
          "name": "MARVA UNIVERSAL ACADEMY & Toshkent Davlat Stomatologiya Instituti",
        },
        "dateCreated": "2022-12-24",
      },
    ],
      "worksFor": {
      "@type": ["Dentist", "MedicalClinic"],
      "@id": `${SITE_ORIGIN}/#dentist`,
      "name": "Sevdo Denta",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "A.Fitrat 251B",
        "addressLocality": "Andijon",
        "addressRegion": "Andijon viloyati",
        "postalCode": "170100",
        "addressCountry": "UZ",
      },
    },
    "sameAs": [
      "https://t.me/Miss_Dentist_95",
      "https://www.instagram.com/sevdo_denta/",
      "https://g.page/r/CRxeAqgDMAj8EBM",
      "https://g.page/r/CRxeAqgDMAj8EBM/review",
      "https://maps.app.goo.gl/Ez79FP1W4oTHGGLn9",
      "https://yandex.uz/maps/org/48640986136/",
      "https://yandex.uz/maps/org/48640986136/reviews/",
    ],
  };

  const graph = [];
  if (breadcrumbObj) graph.push(breadcrumbObj);
  graph.push(aboutPage);
  graph.push(doctorEntity);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

/**
 * Generate Schema.org Contact Page Schema (ContactPage + Dentist + Breadcrumbs)
 */
export const buildContactPageSchema = (lang = "uz", breadcrumbs = []) => {
  const pageUrl = urlFor("/contact", lang);
  const breadcrumbObj = breadcrumbs.length > 0 ? buildBreadcrumbSchema(breadcrumbs, lang) : null;

  const contactPage = {
    "@type": "ContactPage",
    "@id": `${pageUrl}#webpage`,
    "url": pageUrl,
    "name": {
      uz: "Aloqa va Manzil: A.Fitrat 251B — Dr. Nozima Baxtiyarovna (Sevdo Denta)",
      ru: "Контакты и Адрес: ул. А. Фитрата 251Б — Д-р Нозима Бахтияровна (Sevdo Denta)",
      en: "Contact & Location: 251B A. Fitrat St — Dr. Nozima Baxtiyarovna (Sevdo Denta)",
    }[lang],
    "mainEntity": {
      "@id": `${SITE_ORIGIN}/#dentist`,
    },
  };

  const clinicEntity = {
    "@type": ["Dentist", "MedicalClinic", "LocalBusiness"],
    "@id": `${SITE_ORIGIN}/#dentist`,
    "name": "Dr. Nozima Baxtiyarovna — Sevdo Denta",
    "telephone": "+998916199500",
    "email": "drnozima.medinson@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "A.Fitrat 251B",
      "addressLocality": "Andijon",
      "addressRegion": "Andijon viloyati",
      "postalCode": "170100",
      "addressCountry": "UZ",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.783390,
      "longitude": 72.350664,
    },
    "hasMap": [
      "https://g.page/r/CRxeAqgDMAj8EBM",
      "https://maps.app.goo.gl/Ez79FP1W4oTHGGLn9",
      "https://yandex.uz/maps/org/48640986136/",
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "18:00",
      },
    ],
    "sameAs": [
      "https://t.me/Miss_Dentist_95",
      "https://www.instagram.com/sevdo_denta/",
      "https://g.page/r/CRxeAqgDMAj8EBM",
      "https://g.page/r/CRxeAqgDMAj8EBM/review",
      "https://maps.app.goo.gl/Ez79FP1W4oTHGGLn9",
      "https://yandex.uz/maps/org/48640986136/",
      "https://yandex.uz/maps/org/48640986136/reviews/",
    ],
  };

  const graph = [];
  if (breadcrumbObj) graph.push(breadcrumbObj);
  graph.push(contactPage);
  graph.push(clinicEntity);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

/**
 * Generate Breadcrumb-only schema wrapper for secondary pages like Booking
 */
export const buildPageWithBreadcrumbs = (pageType, pagePath, pageName, lang = "uz", breadcrumbs = []) => {
  const pageUrl = urlFor(pagePath, lang);
  const breadcrumbObj = breadcrumbs.length > 0 ? buildBreadcrumbSchema(breadcrumbs, lang) : null;

  const pageObj = {
    "@type": pageType,
    "@id": `${pageUrl}#webpage`,
    "url": pageUrl,
    "name": pageName,
  };

  const graph = [];
  if (breadcrumbObj) graph.push(breadcrumbObj);
  graph.push(pageObj);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

/**
 * Generate comprehensive Schema.org Graph for the Homepage.
 * Interconnects WebSite, Dentist/MedicalClinic/LocalBusiness, Physician,
 * FAQPage, and MedicalWebPage, fully localized for uz, ru, and en.
 */
export const buildHomepageSchema = (lang = "uz", faqItems = [], services = []) => {
  const pageUrl = urlFor("/", lang);

  const websiteName = {
    uz: "Dr. Nozima Baxtiyarovna — Ayol Stomatolog va Ortoped Andijon | Sevdo Denta",
    ru: "Д-р Нозима Бахтияровна — Женщина-Стоматолог и Ортопед в Андижане | Sevdo Denta",
    en: "Dr. Nozima Baxtiyarovna — Female Dentist & Prosthodontist in Andijan | Sevdo Denta",
  }[lang] || "Dr. Nozima Baxtiyarovna";

  const clinicName = {
    uz: "Sevdo Denta — Dr. Nozima Baxtiyarovna Stomatologiya Klinikasi",
    ru: "Sevdo Denta — Стоматологическая Клиника Д-ра Нозимы Бахтияровны",
    en: "Sevdo Denta — Dr. Nozima Baxtiyarovna Dental Clinic",
  }[lang];

  const clinicAlternateNames = {
    uz: [
      "Sevdo Denta",
      "Sevdo denta stomatologiya",
      "Sevdo Denta Andijon",
      "SEVDO DENTA MCHJ",
      "Stomatolog Nozima Baxtiyarovna",
      "Stomatolog Nozima",
      "Nozima stomatolog",
      "Dr. Nozima Baxtiyarovna",
      "Ayol stomatolog Dr. Nozima",
      "A.Fitrat 251B stomatologiya",
      "Eski Shahar stomatologiya",
    ],
    ru: [
      "Севдо Дента",
      "Севдо Дента Андижан",
      "Севдо Дента стоматология",
      "ООО SEVDO DENTA",
      "Sevdo Denta",
      "Стоматолог Нозима Бахтияровна",
      "Стоматолог Нозима",
      "Нозима стоматолог",
      "Д-р Нозима Бахтияровна",
      "Врач-стоматолог женщина Нозима Бахтияровна",
      "Женский стоматолог Андижан",
      "Стоматология ул. Фитрата 251Б",
    ],
    en: [
      "Sevdo Denta",
      "Sevdo Denta Dental Clinic",
      "Sevdo Denta Andijan",
      "SEVDO DENTA LLC",
      "Dentist Dr. Nozima Baxtiyarovna",
      "Dentist Nozima",
      "Dr. Nozima Baxtiyarovna",
      "Female Dentist Dr. Nozima",
      "Dental Clinic 251B A. Fitrat St",
    ],
  }[lang];

  const clinicDesc = {
    uz: "Andijon shahri A.Fitrat 251B «Sevdo Denta» klinikasida asoschi va yetakchi ayol stomatolog-terapevt va ortoped Dr. Nozima Baxtiyarovna (Kozimova Nozimabonu). 7 yillik tajriba, ADTI bitiruvchisi, 100% og'riqsiz tish davolash, tsirkoniy karonka, E-max vinirlar va estetik restavratsiya. Tel: +998 (91) 619-95-00, +998 (99) 197-50-01.",
    ru: "Стоматологическая клиника «Sevdo Denta» в Андижане (ул. А. Фитрата, 251Б) — основатель и ведущий врач-стоматолог женщина Д-р Нозима Бахтияровна (Козимова Нозимабону). 7 лет опыта, выпускница АГМИ, 100% безболезненное лечение кариеса и каналов, циркониевые коронки, виниры E-max. Тел: +998 (91) 619-95-00, +998 (99) 197-50-01.",
    en: "«Sevdo Denta» Dental Clinic in Andijan (251B A. Fitrat St) — founded and led by certified female dentist Dr. Nozima Baxtiyarovna (Kozimova Nozimabonu). 7 years of clinical excellence, ADTI graduate, 100% painless restorative dental care, zirconia crowns, and E-max veneers. Tel: +998 (91) 619-95-00, +998 (99) 197-50-01.",
  }[lang];

  const addressLocality = {
    uz: "Andijon",
    ru: "Андижан",
    en: "Andijan",
  }[lang];

  const addressRegion = {
    uz: "Andijon viloyati",
    ru: "Андижанская область",
    en: "Andijan Region",
  }[lang];

  const doctorJobTitle = {
    uz: "Vrach-stomatolog, ayol stomatolog-terapevt va ortoped",
    ru: "Врач-стоматолог, терапевт и ортопед (женщина-стоматолог)",
    en: "Dentist, Restorative Therapist & Prosthodontist (Female Dentist)",
  }[lang];

  const doctorDesc = {
    uz: "Andijon shahrida 7 yillik amaliy klinik tajribaga ega ayol stomatolog-terapevt va ortoped (Sevdo Denta klinikasi, A.Fitrat 251B).",
    ru: "Врач-стоматолог женщина в Андижане с 7-летним стажем, специалист по терапевтической и ортопедической стоматологии (клиника «Sevdo Denta», ул. А. Фитрата 251Б).",
    en: "Certified female dentist and prosthodontist in Andijan with 7 years of clinical excellence (Sevdo Denta Clinic, 251B A. Fitrat St).",
  }[lang];

  const availableServices = services.map((svc) => ({
    "@type": "MedicalProcedure",
    "name": svc.title[lang] || svc.title.uz,
    "description": svc.shortDesc[lang] || svc.shortDesc.uz,
    "url": urlFor(`/services/${svc.id}`, lang),
  }));

  const websiteObj = {
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    "url": `${SITE_ORIGIN}/`,
    "name": websiteName,
    "inLanguage": ["uz-UZ", "ru-RU", "en-US"],
    "publisher": {
      "@id": `${SITE_ORIGIN}/#dentist`,
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${urlFor("/services", lang)}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const clinicObj = {
    "@type": ["Dentist", "MedicalClinic", "LocalBusiness", "MedicalBusiness"],
    "@id": `${SITE_ORIGIN}/#dentist`,
    "name": clinicName,
    "legalName": "\"SEVDO DENTA\" MCHJ",
    "taxID": "311570124",
    "alternateName": clinicAlternateNames,
    "description": clinicDesc,
    "url": pageUrl,
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE_ORIGIN}/logo.png`,
      "width": 512,
      "height": 512,
    },
    "image": [
      `${SITE_ORIGIN}/dr_nozima_workplace.webp`,
      `${SITE_ORIGIN}/dr_nozima_branded.webp`,
      `${SITE_ORIGIN}/dr_nozima_portrait.webp`,
      `${SITE_ORIGIN}/dr_nozima_clinic.webp`,
      `${SITE_ORIGIN}/certificate_composite_veneers.webp`,
      `${SITE_ORIGIN}/certificate_crown_preparation.webp`,
    ],
    "telephone": ["+998916199500", "+998991975001"],
    "email": "drnozima.medinson@gmail.com",
    "priceRange": "$$",
    "currenciesAccepted": "UZS",
    "paymentAccepted": "Cash, Uzcard, Humo, Visa, Mastercard, Payme, Click",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "A.Fitrat 251B",
      "addressLocality": addressLocality,
      "addressRegion": addressRegion,
      "postalCode": "170100",
      "addressCountry": "UZ",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.783390,
      "longitude": 72.350664,
    },
    "hasMap": [
      "https://g.page/r/CRxeAqgDMAj8EBM",
      "https://maps.app.goo.gl/Ez79FP1W4oTHGGLn9",
      "https://yandex.uz/maps/org/48640986136/",
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "18:00",
      },
    ],
    "areaServed": [
      {
        "@type": "City",
        "name": "Andijan",
        "sameAs": [
          "https://en.wikipedia.org/wiki/Andijan",
          "https://www.wikidata.org/wiki/Q485292",
        ],
      },
      {
        "@type": "AdministrativeArea",
        "name": "Andijan Region",
        "sameAs": [
          "https://en.wikipedia.org/wiki/Andijan_Region",
          "https://www.wikidata.org/wiki/Q487532",
        ],
      },
    ],
    "medicalSpecialty": [
      {
        "@type": "MedicalSpecialty",
        "name": "Dentistry",
        "sameAs": "https://en.wikipedia.org/wiki/Dentistry",
      },
      {
        "@type": "MedicalSpecialty",
        "name": "Prosthodontics",
        "sameAs": "https://en.wikipedia.org/wiki/Prosthodontics",
      },
      {
        "@type": "MedicalSpecialty",
        "name": "Endodontics",
        "sameAs": "https://en.wikipedia.org/wiki/Endodontics",
      },
      {
        "@type": "MedicalSpecialty",
        "name": "CosmeticDentistry",
        "sameAs": "https://en.wikipedia.org/wiki/Cosmetic_dentistry",
      },
    ],
    "knowsAbout": [
      {
        "@type": "Thing",
        "name": "Dentistry",
        "sameAs": "https://en.wikipedia.org/wiki/Dentistry",
      },
      {
        "@type": "Thing",
        "name": "Dental clinic",
        "sameAs": "https://www.wikidata.org/wiki/Q258380",
      },
      {
        "@type": "Thing",
        "name": "Dental implant",
        "sameAs": "https://en.wikipedia.org/wiki/Dental_implant",
      },
      {
        "@type": "Thing",
        "name": "Veneer",
        "sameAs": "https://en.wikipedia.org/wiki/Veneer_(dentistry)",
      },
      {
        "@type": "Thing",
        "name": "Crown (dentistry)",
        "sameAs": "https://en.wikipedia.org/wiki/Crown_(dentistry)",
      },
      {
        "@type": "Thing",
        "name": "Tooth whitening",
        "sameAs": "https://en.wikipedia.org/wiki/Tooth_bleaching",
      },
      {
        "@type": "Thing",
        "name": "Root canal treatment",
        "sameAs": "https://en.wikipedia.org/wiki/Root_canal_treatment",
      },
      {
        "@type": "Thing",
        "name": "Dental restoration",
        "sameAs": "https://en.wikipedia.org/wiki/Dental_restoration",
      },
      {
        "@type": "Thing",
        "name": "Tooth extraction",
        "sameAs": "https://en.wikipedia.org/wiki/Tooth_extraction",
      },
      {
        "@type": "Thing",
        "name": "Dental radiography",
        "sameAs": "https://en.wikipedia.org/wiki/Dental_radiography",
      },
      "Stomatologiya",
      "Andijonda stomatologiya",
      "Andijon stomatolog",
      "Stomatolog Andijon",
      "Ayol stomatolog Andijon",
      "Ayollar stomatologi Andijon",
      "Qizlar uchun stomatolog Andijon",
      "Og'riqsiz tish davolash",
      "Karies va pulpit davolash",
      "Fotopolimer plomba 3M Filtek",
      "Tokuyama Estelite plomba",
      "Ildiz kanallarini tozalash",
      "Tish asabini olish og'riqsiz",
      "Tsirkoniy karonka va ko'priklar",
      "Monolit tsirkoniy CAD/CAM",
      "E-max keramik vinirlar",
      "Gollivud tabassumi Andijon",
      "Diastema va trema yopish",
      "Charxlamasdan vinir o'rnatish",
      "Badiiy restavratsiya",
      "Tish implantatsiyasi Andijon",
      "Osstem implant Janubiy Koreya",
      "Straumann implant Shveysariya",
      "Philips ZOOM 4 tish oqartirish",
      "AirFlow tish tozalash",
      "Ultratovushli tish toshini tozalash",
      "Atravmatik tish olish",
      "Aql tishini olish (vosmerka)",
      "Raqamli rentgen viziografiya",
      "2 bosqichli og'riqsiz anesteziya",
      "Yevropa B-klass avtoklav sterilizatsiya",
      "Kraft-paket sterilizatsiya",
      "Eski shahar stomatologiya",
      "A.Fitrat 251B",
      "Old Town binosi stomatologiya",
      "Sevdo Denta",
      "Стоматология Андижан",
      "Стоматология в Андижане",
      "Стоматолог Андижан",
      "Женский стоматолог Андижан",
      "Женщина стоматолог Андижан",
      "Лечение зубов Андижан",
      "Лечение кариеса и пульпита без боли",
      "Циркониевые коронки Андижан",
      "Керамические виниры E-max",
      "Имплантация зубов Osstem Straumann",
      "Лазерное отбеливание зубов",
      "Чистка AirFlow Андижан",
      "Удаление зуба мудрости без боли",
      "Визиограф цифровой рентген",
      "Dentist in Andijan",
      "Dental clinic Andijan",
      "Female dentist Andijan",
      "Painless dentistry Andijan",
      "Zirconia crowns Andijan",
      "Porcelain veneers Andijan",
      "Dental implants Andijan",
      "Tishim qattiq og'riyapti (O'tkir tish og'rig'i)",
      "Tish og'rig'ini qoldirish",
      "Kechasi tish og'rib qolishi",
      "Issiq va sovuqqa tish qaqshashi",
      "Milk shishishi va flyus davolash",
      "Milkdan qon kelishi va yallig'lanish",
      "Plomba tushib ketishi va tiklash",
      "Tish sinib qolishi va darz ketishi",
      "Old tish estetik restavratsiyasi",
      "Tishdagi qora dog' va karies kavagi",
      "Tish asabi va ildiz kanali og'rig'i",
      "Aql tishi og'rishi va shishishi",
      "Og'riqsiz aql tishi oldirish",
      "Tish oldirishdan va ukoldan qo'rqish",
      "Homiladorlik va emizikli davrda tish davolash",
      "Andijonda arzon va sifatli stomatolog",
      "Tish davolash narxlari Andijon",
      "Острая зубная боль лечение Андижан",
      "Зуб реагирует на холодное и горячее",
      "Опухла десна и щека (флюс лечение)",
      "Кровоточивость десен лечение",
      "Выпала пломба что делать",
      "Откололся зуб восстановление",
      "Болит зуб мудрости удаление",
      "Лечение зубов без страха и боли",
      "Лечение зубов при беременности Андижан",
      "Цены на лечение зубов в Андижане",
      "Severe toothache relief Andijan",
      "Emergency dentist in Andijan",
      "Swollen gum and tooth infection treatment",
      "Lost filling replacement Andijan",
      "Chipped front tooth repair",
      "Painless wisdom tooth extraction",
      "Gentle dental care for dental phobia",
      "Pregnancy safe dentistry",
    ],
    "isAcceptingNewPatients": true,
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Class-B Autoclave Hospital Sterilization",
        "value": true,
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Digital 3D Radiovisiography X-Ray",
        "value": true,
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "100% Painless Two-Step Anesthesia",
        "value": true,
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Air-Conditioned Clinical Operatory",
        "value": true,
      },
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": {
        uz: "Stomatologik Xizmatlar Ro'yxati — Sevdo Denta",
        ru: "Каталог Стоматологических Услуг — Sevdo Denta",
        en: "Dental Services Catalog — Sevdo Denta",
      }[lang] || "Stomatologik Xizmatlar Ro'yxati",
      "itemListElement": services.map((svc, idx) => ({
        "@type": "Offer",
        "position": idx + 1,
        "url": urlFor(`/services/${svc.id}`, lang),
        "availability": "https://schema.org/InStock",
        "itemOffered": {
          "@type": "Service",
          "name": svc.title[lang] || svc.title.uz,
          "description": svc.shortDesc[lang] || svc.shortDesc.uz,
        },
        "seller": {
          "@id": `${SITE_ORIGIN}/#dentist`,
        },
      })),
    },
    "availableService": availableServices,
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+998916199500",
        "email": "drnozima.medinson@gmail.com",
        "contactType": "reservations",
        "areaServed": "UZ",
        "availableLanguage": ["uz", "ru", "en"],
      },
      {
        "@type": "ContactPoint",
        "telephone": "+998991975001",
        "contactType": "customer service",
        "areaServed": "UZ",
        "availableLanguage": ["uz", "ru"],
      },
    ],
    "founder": {
      "@id": `${SITE_ORIGIN}/#doctor`,
    },
    "employee": [
      {
        "@id": `${SITE_ORIGIN}/#doctor`,
      },
    ],
    "sameAs": [
      "https://t.me/Miss_Dentist_95",
      "https://www.instagram.com/sevdo_denta/",
      "https://g.page/r/CRxeAqgDMAj8EBM",
      "https://g.page/r/CRxeAqgDMAj8EBM/review",
      "https://maps.app.goo.gl/Ez79FP1W4oTHGGLn9",
      "https://yandex.uz/maps/org/48640986136/",
      "https://yandex.uz/maps/org/48640986136/reviews/",
    ],
  };

  const doctorObj = {
    "@type": ["Person", "Physician"],
    "@id": `${SITE_ORIGIN}/#doctor`,
    "name": "Dr. Nozima Baxtiyarovna",
    "alternateName": [
      "Dr. Nozima",
      "Dr. Nozima Baxtiyarovna",
      "Stomatolog Nozima",
      "Stomatolog Nozima Baxtiyarovna",
      "Nozima stomatolog",
      "Ayol stomatolog Nozima",
      "Стоматолог Нозима",
      "Стоматолог Нозима Бахтияровна",
      "Нозима стоматолог",
      "Женщина-стоматолог Нозима",
      "Dentist Nozima",
      "Dentist Dr. Nozima Baxtiyarovna",
      "Kozimova Nozimabonu Baxtiyarovna",
      "Kozimova Nozimabonu",
      "Kozimova Nozima",
      "Nozimabonu Kozimova",
      "Козимова Нозима",
      "Козимова Нозимабону",
    ],
    "gender": "https://schema.org/Female",
    "jobTitle": doctorJobTitle,
    "description": doctorDesc,
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "Andijon davlat tibbiyot instituti (ADTI)",
    },
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Composite Veneers — Frontal Tishlar Estetik Restavratsiyasi",
        "credentialCategory": "Certificate",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Leksion-amaliy malaka kursi (Lektor: Ilxom Abbosov)",
        },
        "dateCreated": "2022-11-27",
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "Tishni To'liq Koronka Uchun Charxlash (Crown Preparation)",
        "credentialCategory": "Certificate",
        "recognizedBy": {
          "@type": "EducationalOrganization",
          "name": "MARVA UNIVERSAL ACADEMY & Toshkent Davlat Stomatologiya Instituti",
        },
        "dateCreated": "2022-12-24",
      },
    ],
    "medicalSpecialty": ["Dentistry", "Prosthodontics", "Endodontics", "CosmeticDentistry"],
    "worksFor": {
      "@id": `${SITE_ORIGIN}/#dentist`,
    },
    "founderOf": {
      "@id": `${SITE_ORIGIN}/#dentist`,
    },
    "owns": {
      "@id": `${SITE_ORIGIN}/#dentist`,
    },
    "knowsLanguage": ["uz", "ru", "en"],
    "knowsAbout": [
      "Dentistry",
      "Prosthodontics",
      "Endodontics",
      "Cosmetic Dentistry",
      "Zirconia crowns",
      "E-max veneers",
      "Composite restorations",
      "100% painless anesthesia",
      "Tish og'rig'i va asabini og'riqsiz davolash",
      "Milk kasalliklari va flyusni davolash",
      "Badiiy tish restavratsiyasi va plombalash",
      "Atravmatik og'riqsiz tish olish",
      "Homilador ayollar stomatologiyasi",
      "Лечение острой зубной боли без страха",
      "Реставрация сколотых зубов",
      "Безопасная анестезия для беременных",
      "Emergency toothache relief",
    ],
    "telephone": "+998916199500",
    "email": "drnozima.medinson@gmail.com",
    "sameAs": [
      "https://t.me/Miss_Dentist_95",
      "https://www.instagram.com/sevdo_denta/",
      "https://g.page/r/CRxeAqgDMAj8EBM",
      "https://g.page/r/CRxeAqgDMAj8EBM/review",
      "https://maps.app.goo.gl/Ez79FP1W4oTHGGLn9",
      "https://yandex.uz/maps/org/48640986136/",
      "https://yandex.uz/maps/org/48640986136/reviews/",
    ],
  };

  const faqObj =
    faqItems.length > 0
      ? {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          "mainEntity": faqItems.map((item) => ({
            "@type": "Question",
            "name": item.q[lang] || item.q.uz,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.a[lang] || item.a.uz,
            },
          })),
        }
      : null;

  const webpageObj = {
    "@type": "MedicalWebPage",
    "@id": `${pageUrl}#webpage`,
    "url": pageUrl,
    "name": websiteName,
    "about": {
      "@id": `${SITE_ORIGIN}/#dentist`,
    },
    "mainEntity": {
      "@id": `${SITE_ORIGIN}/#dentist`,
    },
    "specialty": "https://schema.org/Dentistry",
  };

  const navItems = {
    uz: [
      { name: "Stomatologik Xizmatlar", description: "Barcha davolash yo'nalishlari", path: "/services" },
      { name: "Og'riqsiz Tish Davolash", description: "3M Filtek va Estelite plombalar", path: "/services/tish-davolash" },
      { name: "Tsirkoniy Karonkalar", description: "CAD/CAM karonka va ko'priklar", path: "/services/ortopediya" },
      { name: "E-max Keramik Vinirlar", description: "Gollivud tabassumi va estetika", path: "/services/estetik-stomatologiya" },
      { name: "Dr. Nozima Haqida", description: "7 yillik tajriba va sertifikatlar", path: "/about" },
      { name: "Qabulga Yozilish", description: "Onlayn navbatsiz vaqt tanlash", path: "/booking" },
    ],
    ru: [
      { name: "Стоматологические Услуги", description: "Все направления лечения", path: "/services" },
      { name: "Лечение Кариеса и Каналов", description: "Безболезненные пломбы 3M и Estelite", path: "/services/tish-davolash" },
      { name: "Циркониевые Коронки", description: "Коронки CAD/CAM и протезирование", path: "/services/ortopediya" },
      { name: "Виниры E-max", description: "Голливудская улыбка и эстетика", path: "/services/estetik-stomatologiya" },
      { name: "О Враче Нозиме", description: "7 лет опыта и сертификаты", path: "/about" },
      { name: "Онлайн-Запись", description: "Выбрать свободное время приёма", path: "/booking" },
    ],
    en: [
      { name: "Dental Services", description: "Complete restorative catalog", path: "/services" },
      { name: "Painless Tooth Therapy", description: "3M Filtek & Estelite fillings", path: "/services/tish-davolash" },
      { name: "Zirconia Crowns", description: "CAD/CAM crowns & prosthodontics", path: "/services/ortopediya" },
      { name: "E-max Veneers", description: "Porcelain veneers & smile design", path: "/services/estetik-stomatologiya" },
      { name: "About Dr. Nozima", description: "7+ years experience & credentials", path: "/about" },
      { name: "Book Appointment", description: "Reserve your time slot online", path: "/booking" },
    ],
  }[lang] || [];

  const navElements = navItems.map((item) => ({
    "@type": "SiteNavigationElement",
    "name": item.name,
    "description": item.description,
    "url": urlFor(item.path, lang),
  }));

  const homeBreadcrumb = buildBreadcrumbSchema(
    [
      {
        name: lang === "ru" ? "Главная" : lang === "en" ? "Home" : "Bosh sahifa",
        path: "/",
      },
    ],
    lang
  );

  const graph = [websiteObj, clinicObj, doctorObj, webpageObj, homeBreadcrumb, ...navElements];
  if (faqObj) graph.push(faqObj);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
};

