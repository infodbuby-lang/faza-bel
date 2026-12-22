import { ARTICLES, HOME_FAQ, OBJECTS, SERVICES, SOLUTIONS } from "@/content/catalog";

export const SITE = "https://fazabel.by";
export const UPDATED = "2026-12-22";
export const OG_IMAGE = `${SITE}/images/og-preview.jpg`;
export const OG_IMAGE_ALT =
  "ФАЗА.БЕЛ: электроснабжение под ключ в Минске и Минской области";

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  service?: string;
  faq?: { q: string; a: string }[];
  crumbs?: { name: string; path: string }[];
  article?: boolean;
};

const staticPages: PageSeo[] = [
  {
    path: "/",
    title: "Электроснабжение под ключ в Минске и Минской области — ФАЗА.БЕЛ",
    description:
      "Электроснабжение под ключ в Минске и Минской области: технические условия, проект, монтаж, допуск и обслуживание. Офис на пр. Победителей, 57.",
    changefreq: "weekly",
    priority: "1.0",
    faq: HOME_FAQ,
    crumbs: [{ name: "Главная", path: "/" }],
  },
  {
    path: "/uslugi",
    title: "Услуги по электроснабжению в Минске — ФАЗА.БЕЛ",
    description:
      "Услуги электроснабжения в Минске и Минской области: технические условия, проект, монтаж, ЭФИ, допуск и обслуживание.",
    changefreq: "monthly",
    priority: "0.9",
    service: "Услуги по электроснабжению",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Услуги", path: "/uslugi" },
    ],
  },
  {
    path: "/resheniya",
    title: "Решения по электроснабжению в Минске",
    description:
      "Решения для объектов в Минске и Минской области: подключение, полный цикл, сдача и обслуживание электроустановки.",
    changefreq: "monthly",
    priority: "0.8",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Решения", path: "/resheniya" },
    ],
  },
  {
    path: "/obekty",
    title: "Электроснабжение объектов в Минске",
    description:
      "Электроснабжение частного дома, офиса, магазина, склада и объектов застройщика в Минске и Минской области.",
    changefreq: "monthly",
    priority: "0.8",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Объекты", path: "/obekty" },
    ],
  },
  {
    path: "/blog",
    title: "Блог об электроснабжении — ФАЗА.БЕЛ",
    description:
      "Статьи об электроснабжении в Минске и Минской области: технические условия, ЭФИ, допуск, обслуживание и стоимость.",
    changefreq: "monthly",
    priority: "0.7",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Блог", path: "/blog" },
    ],
  },
  {
    path: "/vyzov-elektrika",
    title: "Вызов электрика в Минске и Минской области",
    description:
      "Выезд электрика в квартиры, дома, офисы и жилые комплексы. Диагностика, устранение неисправности на месте и акт выполненных работ.",
    changefreq: "monthly",
    priority: "0.8",
    service: "Вызов электрика",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Вызов электрика", path: "/vyzov-elektrika" },
    ],
  },
  {
    path: "/o-kompanii",
    title: "О компании ФАЗА.БЕЛ — Минск и область",
    description:
      "ФАЗА.БЕЛ: электроснабжение и электромонтаж в Минске и Минской области. Офис на пр. Победителей, 57. Официально, с гарантией на работы.",
    changefreq: "monthly",
    priority: "0.6",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "О компании", path: "/o-kompanii" },
    ],
  },
  {
    path: "/predproekt",
    title: "Предпроектное обследование объекта — ФАЗА.БЕЛ",
    description:
      "Выезд инженера, фиксация исходных данных и предварительное техническое решение до проектирования и монтажа.",
    changefreq: "monthly",
    priority: "0.7",
    service: "Предпроектное обследование",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Предпроект", path: "/predproekt" },
    ],
  },
  {
    path: "/konkurentnoe",
    title: "Конкурентное предложение на электромонтаж",
    description:
      "Пришлите коммерческое предложение другого подрядчика. Сравним решение и подготовим прозрачную цену без потери качества и легальности.",
    changefreq: "monthly",
    priority: "0.7",
    service: "Конкурентное предложение на электромонтаж",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Конкурентное предложение", path: "/konkurentnoe" },
    ],
  },
  {
    path: "/contacts",
    title: "Контакты ФАЗА.БЕЛ — Минск и Минская область",
    description:
      "Телефон +375 (29) 10-60-170, info@fazabel.by. Адрес для клиентов: г. Минск, пр. Победителей 57, офис 8Н. Пн–Пт 9:00–18:00.",
    changefreq: "monthly",
    priority: "0.6",
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Контакты", path: "/contacts" },
    ],
  },
];

export const PAGES: PageSeo[] = [
  ...staticPages,
  ...SERVICES.map((service) => ({
    path: service.path,
    title: service.title,
    description: service.description,
    changefreq: "monthly" as const,
    priority: "0.8",
    service: service.name,
    faq: service.faq,
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Услуги", path: "/uslugi" },
      { name: service.name, path: service.path },
    ],
  })),
  ...SOLUTIONS.map((solution) => ({
    path: solution.path,
    title: solution.title,
    description: solution.description,
    changefreq: "monthly" as const,
    priority: "0.8",
    service: solution.name,
    faq: solution.faq,
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Решения", path: "/resheniya" },
      { name: solution.name, path: solution.path },
    ],
  })),
  ...OBJECTS.map((item) => ({
    path: item.path,
    title: item.title,
    description: item.description,
    changefreq: "monthly" as const,
    priority: "0.7",
    service: item.name,
    faq: item.faq,
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Объекты", path: "/obekty" },
      { name: item.name, path: item.path },
    ],
  })),
  ...ARTICLES.map((item) => ({
    path: item.path,
    title: item.title,
    description: item.description,
    changefreq: "monthly" as const,
    priority: "0.6",
    faq: item.faq,
    article: true,
    crumbs: [
      { name: "Главная", path: "/" },
      { name: "Блог", path: "/blog" },
      { name: item.h1, path: item.path },
    ],
  })),
];

export function canonicalUrl(path: string) {
  if (path === "/") return `${SITE}/`;
  return `${SITE}${path}`;
}

export function pageByPath(path: string) {
  const clean = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  return PAGES.find((page) => page.path === clean) ?? PAGES[0];
}

const organization = {
  "@type": ["Organization", "LocalBusiness", "Electrician"],
  "@id": `${SITE}/#organization`,
  name: "ФАЗА.БЕЛ",
  legalName: "Общество с ограниченной ответственностью «СоюзДронСтрой»",
  taxID: "691703359",
  url: `${SITE}/`,
  email: "info@fazabel.by",
  telephone: "+375291060170",
  sameAs: ["https://www.instagram.com/fazabel.by/", "https://t.me/Fazabel"],
  image: OG_IMAGE,
  logo: `${SITE}/favicon-192.png`,
  description:
    "Электроснабжение под ключ в Минске и Минской области: технические условия, проект, монтаж, допуск и обслуживание.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "пр. Победителей 57, офис 8Н",
    addressLocality: "Минск",
    addressCountry: "BY",
  },
  areaServed: "Минск и Минская область",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export function jsonLd(path: string) {
  const page = pageByPath(path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "ФАЗА.БЕЛ",
      inLanguage: "ru",
      publisher: { "@id": `${SITE}/#organization` },
    },
    organization,
  ];
  if (page.article) {
    graph.push({
      "@type": "Article",
      headline: page.title,
      description: page.description,
      dateModified: UPDATED,
      inLanguage: "ru",
      mainEntityOfPage: canonicalUrl(page.path),
      author: { "@id": `${SITE}/#organization` },
      publisher: { "@id": `${SITE}/#organization` },
    });
  }
  if (page.service) {
    graph.push({
      "@type": "Service",
      name: page.service,
      description: page.description,
      url: canonicalUrl(page.path),
      provider: { "@id": `${SITE}/#organization` },
      areaServed: "Минск и Минская область",
    });
  }
  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }
  if (page.crumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: page.crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: canonicalUrl(crumb.path),
      })),
    });
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
