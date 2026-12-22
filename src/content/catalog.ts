import servicesJson from "./services.json";
import solutionsJson from "./solutions.json";
import objectsJson from "./objects.json";
import articlesJson from "./articles.json";

export type FaqItem = { q: string; a: string };
export type TextBlock = { title: string; text: string };
export type CopySection = { h2: string; paragraphs: string[] };

export type ServiceContent = {
  slug: string;
  path: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  key: string;
  lead: string;
  prev: string | null;
  next: string | null;
  benefits: string[];
  includes: TextBlock[];
  audience: TextBlock[];
  steps: TextBlock[];
  documents: string[];
  timing: string;
  cost: string;
  advantages: TextBlock[];
  faq: FaqItem[];
  sections: CopySection[];
};

export type SolutionContent = {
  slug: string;
  path: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  key: string;
  lead: string;
  services: string[];
  sections: CopySection[];
  faq: FaqItem[];
};

export type ObjectContent = {
  slug: string;
  path: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  key: string;
  lead: string;
  services: string[];
  solutions: string[];
  sections: CopySection[];
  faq: FaqItem[];
};

export type ArticleContent = {
  slug: string;
  path: string;
  h1: string;
  title: string;
  description: string;
  key: string;
  lead: string;
  service: string;
  solution: string;
  sections: CopySection[];
  faq: FaqItem[];
};

export const SERVICES = servicesJson as ServiceContent[];
export const SOLUTIONS = solutionsJson as SolutionContent[];
export const OBJECTS = objectsJson as ObjectContent[];
export const ARTICLES = articlesJson as ArticleContent[];

export function serviceBySlug(slug: string) {
  return SERVICES.find((item) => item.slug === slug);
}

export function solutionBySlug(slug: string) {
  return SOLUTIONS.find((item) => item.slug === slug);
}

export function objectBySlug(slug: string) {
  return OBJECTS.find((item) => item.slug === slug);
}

export function articleBySlug(slug: string) {
  return ARTICLES.find((item) => item.slug === slug);
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "С чего начинается электроснабжение объекта?",
    a: "Обычно с исходных данных и технических условий. Если документов мало, сначала уточняем задачу и при необходимости проводим предпроектное обследование.",
  },
  {
    q: "Можно ли заказать один этап, а не весь цикл?",
    a: "Да. Каждый этап можно заказать отдельно, если для него уже есть нужные исходные данные.",
  },
  {
    q: "Вы работаете с юридическими лицами?",
    a: "Да. Работы выполняем официально, с договором, документами и гарантией.",
  },
  {
    q: "Где вы работаете?",
    a: "В Минске и Минской области.",
  },
  {
    q: "Можно ли узнать стоимость на сайте?",
    a: "Нет универсальной цены. Расчёт готовим после заявки, когда понятны объект и состав работ.",
  },
  {
    q: "Чем вызов электрика отличается от цикла работ?",
    a: "Вызов электрика закрывает разовую неисправность. Цикл нужен, когда меняются мощность, схема, документы или обслуживание объекта.",
  },
];
