export const SITE = "https://fazabel.by";
export const UPDATED = "2026-12-18";

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  service?: string;
};

export const PAGES: PageSeo[] = [
  {
    path: "/",
    title: "ФАЗА.БЕЛ — электроснабжение и инженерные системы под ключ",
    description:
      "Электроснабжение, монтаж и обслуживание электроустановок под ключ в Минске и по всей Беларуси. Проект, допуск, акты и гарантия.",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    path: "/uslugi",
    title: "Услуги по электроснабжению и электромонтажу — ФАЗА.БЕЛ",
    description:
      "Семь этапов полного цикла: технические условия, проект и смета, монтаж, наладка, ввод в эксплуатацию, обслуживание и ремонт.",
    changefreq: "monthly",
    priority: "0.9",
    service: "Электроснабжение и электромонтаж под ключ",
  },
  {
    path: "/elektrosnabzhenie",
    title: "Монтаж и обслуживание систем электроснабжения — ФАЗА.БЕЛ",
    description:
      "Электрощитовые, силовые и осветительные сети, ответственный за электрохозяйство. Работы по ПУЭ и ТКП с разрешительной документацией.",
    changefreq: "monthly",
    priority: "0.9",
    service: "Монтаж и обслуживание систем электроснабжения",
  },
  {
    path: "/vyzov-elektrika",
    title: "Вызов электрика в Минске и Минской области — ФАЗА.БЕЛ",
    description:
      "Выезд электрика в квартиры, дома, офисы и жилые комплексы. Диагностика, устранение неисправности на месте и акт выполненных работ.",
    changefreq: "monthly",
    priority: "0.8",
    service: "Вызов электрика",
  },
  {
    path: "/predproekt",
    title: "Предпроектное обследование объекта — ФАЗА.БЕЛ",
    description:
      "Выезд инженера, фиксация исходных данных и предварительное техническое решение до проектирования и монтажа.",
    changefreq: "monthly",
    priority: "0.7",
    service: "Предпроектное обследование",
  },
  {
    path: "/konkurentnoe",
    title: "Конкурентное предложение на электромонтаж — ФАЗА.БЕЛ",
    description:
      "Пришлите коммерческое предложение другого подрядчика. Сравним решение и подготовим прозрачную цену без потери качества и легальности.",
    changefreq: "monthly",
    priority: "0.7",
    service: "Конкурентное предложение на электромонтаж",
  },
  {
    path: "/contacts",
    title: "Контакты ФАЗА.БЕЛ — Минск, выезд по Беларуси",
    description:
      "Телефон +375 (29) 10-60-170, info@fazabel.by. Офис в Минске, работы по всей Беларуси. Пн–Пт 9:00–18:00, аварийный выезд по договору 24/7.",
    changefreq: "monthly",
    priority: "0.6",
  },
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
  url: `${SITE}/`,
  email: "info@fazabel.by",
  telephone: "+375291060170",
  image: `${SITE}/images/header.jpg`,
  logo: `${SITE}/favicon-48.png`,
  description:
    "Инженерные системы и электроснабжение под ключ. Работаем по всей Беларуси.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Минск",
    addressCountry: "BY",
  },
  areaServed: {
    "@type": "Country",
    name: "Беларусь",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export function jsonLd(path: string) {
  const page = pageByPath(path);
  const graph: Record<string, unknown>[] = [organization];
  if (page.service) {
    graph.push({
      "@type": "Service",
      name: page.service,
      description: page.description,
      url: canonicalUrl(page.path),
      provider: { "@id": `${SITE}/#organization` },
      areaServed: "Беларусь",
    });
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
