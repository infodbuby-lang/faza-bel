import type { LucideIcon } from "lucide-react";
import { ShieldCheck, Layers, Smartphone, Headset } from "lucide-react";

export const CLIENT_ADDRESS = "г. Минск, пр. Победителей 57, офис 8Н";

export const PAGE_PHOTOS: Record<string, { src: string; alt: string }> = {
  "tehnicheskie-usloviya": {
    src: "/images/works/facade-night-front.jpg",
    alt: "Подсвеченный фасад здания ночью",
  },
  "proekt-i-smeta": {
    src: "/images/works/cable-trays.jpg",
    alt: "Кабельные трассы и светильники на потолке",
  },
  "akt-razgranicheniya": {
    src: "/images/works/panels.jpg",
    alt: "Собранные электрические щиты",
  },
  "postavka-i-montazh": {
    src: "/images/works/belexpo-lift.jpg",
    alt: "Монтажные работы у фасада BELEXPO",
  },
  "naladka-i-efi": {
    src: "/images/works/panels.jpg",
    alt: "Собранные электрические щиты",
  },
  "ispolnitelnaya-dokumentaciya": {
    src: "/images/works/panels.jpg",
    alt: "Собранные электрические щиты",
  },
  "vvod-v-ekspluataciyu": {
    src: "/images/works/facade-night.jpg",
    alt: "Ночная подсветка фасада здания",
  },
  "tehnicheskoe-obsluzhivanie": {
    src: "/images/works/panels.jpg",
    alt: "Собранные электрические щиты",
  },
  "podgotovka-k-zime": {
    src: "/images/works/facade-night.jpg",
    alt: "Ночная подсветка фасада здания",
  },
  "remont-i-modernizaciya": {
    src: "/images/works/cable-trays.jpg",
    alt: "Кабельные трассы и светильники на потолке",
  },
  ofis: {
    src: "/images/works/hall-lights.jpg",
    alt: "Освещение потолка в большом зале",
  },
  magazin: {
    src: "/images/works/hall-chandeliers.jpg",
    alt: "Светильники и подсветка в интерьере",
  },
  "sklad-proizvodstvo": {
    src: "/images/works/cable-trays.jpg",
    alt: "Кабельные трассы и светильники на потолке",
  },
  zastrojshchikam: {
    src: "/images/works/belexpo-lift.jpg",
    alt: "Монтажные работы у фасада BELEXPO",
  },
  "podklyuchit-elektrichestvo": {
    src: "/images/works/facade-night-front.jpg",
    alt: "Подсвеченный фасад здания ночью",
  },
  "elektrosnabzhenie-pod-klyuch": {
    src: "/images/works/belexpo-lift.jpg",
    alt: "Монтажные работы у фасада BELEXPO",
  },
  "sdat-obekt-v-ekspluataciyu": {
    src: "/images/works/panels.jpg",
    alt: "Собранные электрические щиты",
  },
  "otvetstvennyj-za-elektrohozyajstvo": {
    src: "/images/works/panels.jpg",
    alt: "Собранные электрические щиты",
  },
};

export const ORANGE = "#f47a20";
export const PURPLE = "#6155F5";
export const DARK = "#15171b";

export const IMG = {
  hero: "/images/header.jpg",
  substation:
    "https://images.pexels.com/photos/25537595/pexels-photo-25537595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  camera:
    "https://images.pexels.com/photos/5650141/pexels-photo-5650141.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  board: "https://images.pexels.com/photos/37426135/pexels-photo-37426135.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  solder:
    "https://images.pexels.com/photos/7286004/pexels-photo-7286004.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  trading:
    "https://images.pexels.com/photos/38412413/pexels-photo-38412413.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  museum: "/images/museum.jpg",
  expo: "/images/expo.jpg",
  exchange: "/images/exchange.jpg",
};

export type NavItem = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};

export const NAV: NavItem[] = [
  {
    label: "Услуги",
    href: "/uslugi",
    dropdown: [
      { label: "Все услуги", href: "/uslugi" },
      { label: "Технические условия", href: "/uslugi/tehnicheskie-usloviya" },
      { label: "Проект и смета", href: "/uslugi/proekt-i-smeta" },
      { label: "Монтаж", href: "/uslugi/postavka-i-montazh" },
      { label: "Наладка и ЭФИ", href: "/uslugi/naladka-i-efi" },
      { label: "Ввод в эксплуатацию", href: "/uslugi/vvod-v-ekspluataciyu" },
    ],
  },
  {
    label: "Решения",
    href: "/resheniya",
    dropdown: [
      { label: "Все решения", href: "/resheniya" },
      { label: "Подключить электричество", href: "/resheniya/podklyuchit-elektrichestvo" },
      { label: "Электроснабжение под ключ", href: "/resheniya/elektrosnabzhenie-pod-klyuch" },
      { label: "Сдать объект в эксплуатацию", href: "/resheniya/sdat-obekt-v-ekspluataciyu" },
      { label: "Ответственный за электрохозяйство", href: "/resheniya/otvetstvennyj-za-elektrohozyajstvo" },
    ],
  },
  {
    label: "Объекты",
    href: "/obekty",
    dropdown: [
      { label: "Все объекты", href: "/obekty" },
      { label: "Частный дом", href: "/obekty/chastnyj-dom" },
      { label: "Офис", href: "/obekty/ofis" },
      { label: "Магазин", href: "/obekty/magazin" },
      { label: "Склад и производство", href: "/obekty/sklad-proizvodstvo" },
      { label: "Застройщикам", href: "/obekty/zastrojshchikam" },
    ],
  },
  {
    label: "Блог",
    href: "/blog",
    dropdown: [
      { label: "Все статьи", href: "/blog" },
      { label: "Технические условия", href: "/blog/tehnicheskie-usloviya-chto-eto" },
      { label: "Что такое ЭФИ", href: "/blog/chto-takoe-efi" },
      { label: "Документы для допуска", href: "/blog/dokumenty-dlya-dopuska" },
    ],
  },
  { label: "О компании", href: "/o-kompanii" },
  { label: "Контакты", href: "/contacts" },
];

export const USLUGI_FAMILY = [
  "/uslugi",
  "/uslugi/tehnicheskie-usloviya",
  "/uslugi/proekt-i-smeta",
  "/uslugi/akt-razgranicheniya",
  "/uslugi/postavka-i-montazh",
  "/uslugi/naladka-i-efi",
  "/uslugi/ispolnitelnaya-dokumentaciya",
  "/uslugi/vvod-v-ekspluataciyu",
  "/uslugi/tehnicheskoe-obsluzhivanie",
  "/uslugi/podgotovka-k-zime",
  "/uslugi/remont-i-modernizaciya",
];

export const SUBNAV = [
  { label: "Технические условия", href: "/uslugi/tehnicheskie-usloviya" },
  { label: "Проект и смета", href: "/uslugi/proekt-i-smeta" },
  { label: "Поставка и монтаж", href: "/uslugi/postavka-i-montazh" },
  { label: "Ввод в эксплуатацию", href: "/uslugi/vvod-v-ekspluataciyu" },
  { label: "Техническое обслуживание", href: "/uslugi/tehnicheskoe-obsluzhivanie" },
];

export type WhyItem = {
  icon: LucideIcon;
  category: string;
  title: string;
  desc: string;
  image: string;
};

export const WHY: WhyItem[] = [
  {
    icon: ShieldCheck,
    category: "Лицензия",
    title: "Официально и по лицензии",
    desc: "Работаем по договору, все виды лицензируемых работ выполняем легально, с актами и гарантией.",
    image: "/images/why-license.png",
  },
  {
    icon: Layers,
    category: "Под ключ",
    title: "Полный цикл под ключ",
    desc: "От обследования объекта и проекта до монтажа, пусконаладки и сдачи в эксплуатацию.",
    image: "/images/why-fullcycle.png",
  },
  {
    icon: Smartphone,
    category: "Приложение",
    title: "Статус работ онлайн",
    desc: "Отслеживаем статус работ и параметры проектов в мобильном приложении и в кабинете на сайте.",
    image: "/images/why-tracking.png",
  },
  {
    icon: Headset,
    category: "Сервис",
    title: "Поддержка 24/7",
    desc: "Сервисное сопровождение объектов и аварийные выезды по договору обслуживания.",
    image: "/images/why-support.png",
  },
];

export const STEPS = [
  {
    n: "01",
    title: "Заявка и обследование",
    desc: "Обсуждаем задачу, выезжаем на объект, фиксируем условия и требования.",
  },
  {
    n: "02",
    title: "Проект и смета",
    desc: "Готовим техническое решение, спецификацию оборудования и прозрачную смету.",
  },
  {
    n: "03",
    title: "Монтаж и наладка",
    desc: "Выполняем работы силами штатных инженеров, проводим пусконаладку.",
  },
  {
    n: "04",
    title: "Сдача и сервис",
    desc: "Оформляем документы, обучаем персонал, берём объект на обслуживание.",
  },
];

export const WORK_PHOTOS = [
  {
    src: "/images/works/belexpo-lift.jpg",
    alt: "Монтажные работы у фасада BELEXPO",
    caption: "Работы у фасада BELEXPO",
  },
  {
    src: "/images/works/facade-night.jpg",
    alt: "Ночная подсветка фасада здания",
    caption: "Подсветка фасада",
  },
  {
    src: "/images/works/facade-night-front.jpg",
    alt: "Подсвеченный фасад здания ночью",
    caption: "Фасадное освещение",
  },
  {
    src: "/images/works/hall-lights.jpg",
    alt: "Освещение потолка в большом зале",
    caption: "Освещение зала",
  },
  {
    src: "/images/works/hall-chandeliers.jpg",
    alt: "Светильники и подсветка в интерьере",
    caption: "Интерьерное освещение",
  },
  {
    src: "/images/works/cable-trays.jpg",
    alt: "Кабельные трассы и светильники на потолке",
    caption: "Кабельные трассы и освещение",
  },
  {
    src: "/images/works/panels.jpg",
    alt: "Собранные электрические щиты",
    caption: "Электрические щиты",
  },
  {
    src: "/images/works/employee-hardhat.jpg",
    alt: "Сотрудница компании в каске на объекте",
    caption: "Сотрудница на объекте",
    portrait: true,
  },
  {
    src: "/images/works/lighting-install.jpg",
    alt: "Монтаж кольцевых светильников",
    caption: "Монтаж освещения",
    portrait: true,
  },
];

export const OBJECTS = [
  {
    title: "Национальный музей истории Беларуси",
    desc: "Система управления освещением DALI, монтаж систем освещения",
    img: IMG.museum,
  },
  {
    title: "Минский международный выставочный центр",
    desc: "Монтаж и наладка архитектурно-художественной подсветки",
    img: IMG.expo,
  },
  {
    title: "Белорусская валютно-фондовая биржа",
    desc: "Электроснабжение · видеонаблюдение · контроль и управление доступом · адресная охранная и пожарная сигнализация",
    img: IMG.exchange,
  },
];

export const ELEKTRO_STEPS = [
  "ПРОИЗВОДИМ РАСЧЕТ МОЩНОСТИ И ПОЛУЧАЕМ ТЕХНИЧЕСКИЕ УСЛОВИЯ",
  "РАЗРАБАТЫВАЕМ ПРОЕКТНУЮ И СМЕТНУЮ ДОКУМЕНТАЦИЮ С СОГЛАСОВАНИЕМ",
  "ПОЛУЧАЕМ АКТ ГРАНИЦ БАЛАНСОВОЙ ПРИНАДЛЕЖНОСТИ",
  "ПРОИЗВОДИМ ПОДБОР, ПОСТАВКУ, МОНТАЖ ЭЛЕКТРООБОРУДОВАНИЯ",
  "ПРОИЗВОДИМ НАЛАДКУ И ЭЛЕКТРОФИЗИЧЕСКИЕ ИЗМЕРЕНИЯ",
  "ГОТОВИМ ИСПОЛНИТЕЛЬНУЮ ТЕХНИЧЕСКУЮ ДОКУМЕНТАЦИЮ (ВКЛЮЧАЯ ПАСПОРТА, АКТ ТЕХНИЧЕСКОЙ ГОТОВНОСТИ)",
  "ПОЛУЧАЕМ АКТ ОСМОТРА (ДОПУСКА) ЭЛЕКТРОУСТАНОВОК В ГОСЭНЕРГОГАЗНАДЗОРЕ",
  "ЗАКЛЮЧАЕМ ДОГОВОР ЭЛЕКТРОСНАБЖЕНИЯ В ФИЛИАЛАХ ЭНЕРГОСБЫТА",
  "ПРОВОДИМ ТЕХНИЧЕСКОЕ ОБСЛУЖИВАНИЕ (НАЗНАЧАЕМ ОТВЕТСТВЕННОГО ЗА ЭЛЕКТРОХОЗЯЙСТВО)",
  "ПРОВОДИМ ЕЖЕГОДНУЮ ПОДГОТОВКУ К ОСЕННЕ-ЗИМНЕМУ ПЕРИОДУ",
  "ПРОИЗВОДИМ ТЕКУЩИЙ РЕМОНТ ИЛИ ИНИЦИИРУЕМ МОДЕРНИЗАЦИЮ СЕТЕЙ",
];

export const USLUGI_TABS: { id: string; label: string; items: string[] }[] = [
  {
    id: "tu",
    label: "Технические условия",
    items: [
      "Расчёт электрических нагрузок",
      "Получение технических условий на присоединение",
      "Согласование точки подключения",
      "Оформление акта разграничения балансовой принадлежности",
    ],
  },
  {
    id: "proekt",
    label: "Проект и смета",
    items: [
      "Разработка проектной документации",
      "Разработка сметной документации",
      "Согласование проекта в инстанциях",
      "Экспертиза проектных решений",
    ],
  },
  {
    id: "montazh",
    label: "Монтаж",
    items: [
      "Монтаж электрощитового оборудования",
      "Прокладка силовых и слаботочных сетей",
      "Монтаж систем освещения",
      "Монтаж систем безопасности",
    ],
  },
  {
    id: "nalad",
    label: "Наладка и ЭФИ",
    items: [
      "Пусконаладочные работы",
      "Электрофизические измерения",
      "Проверка устройств защитного отключения",
      "Испытание изоляции кабельных линий",
    ],
  },
  {
    id: "vvod",
    label: "Ввод в эксплуатацию",
    items: [
      "Подготовка исполнительной документации",
      "Получение акта допуска Госэнергогазнадзора",
      "Заключение договора электроснабжения",
      "Назначение ответственного за электрохозяйство",
    ],
  },
  {
    id: "obsl",
    label: "Обслуживание",
    items: [
      "Плановое техническое обслуживание",
      "Аварийный выезд по договору",
      "Подготовка к осенне-зимнему периоду",
      "Диагностика и измерения",
    ],
  },
  {
    id: "remont",
    label: "Текущий ремонт",
    items: [
      "Замена и ремонт электрооборудования",
      "Модернизация сетей",
      "Устранение аварийных ситуаций",
      "Ремонт систем освещения",
    ],
  },
];

export const CALLOUT_ITEMS = [
  "Поиск и устранение короткого замыкания",
  "Замена автоматов и УЗО в щите",
  "Устранение перегрева и искрения проводки",
  "Монтаж и замена розеток и выключателей",
  "Подключение бытовой техники",
  "Диагностика электропроводки",
];

export const DISTRICTS = [
  "Малиновка",
  "Каменная Горка",
  "Юго-Запад",
  "Веснянка",
  "Серебрянка",
  "Уручье",
  "Зелёный Луг",
  "Лошица",
  "Новая Боровая",
  "Сухарево",
];

export const PREPROEKT_ITEMS = [
  "Выезд инженера на объект",
  "Фиксация исходных данных и нагрузок",
  "Фотофиксация и обмеры",
  "Предварительное техническое решение",
  "Предварительная смета работ",
  "Рекомендации по этапности работ",
];

export const PREPROEKT_STEPS = [
  { n: "01", title: "Заявка", desc: "Обсуждаем задачу и согласовываем дату выезда инженера." },
  { n: "02", title: "Выезд на объект", desc: "Фиксируем исходные данные, нагрузки и особенности объекта." },
  { n: "03", title: "Решение", desc: "Готовим техническое решение и предварительную стоимость." },
  { n: "04", title: "Передача", desc: "Передаём отчёт и согласуем дальнейшие этапы." },
];

export const KONKURENT_BENEFITS = [
  { icon: "BadgeCheck", title: "Честное сравнение", desc: "Разбираем предложение конкурента пункт за пунктом." },
  { icon: "ShieldCheck", title: "Та же легальность", desc: "Все работы — по договору, с актами и гарантией." },
  { icon: "Layers", title: "Равное качество", desc: "Используем аналогичные или лучшие материалы и решения." },
  { icon: "Cpu", title: "Выгодная цена", desc: "За счёт собственного производства снижаем стоимость узлов." },
] as const;

export const KONKURENT_STEPS = [
  { n: "01", title: "Присылаете КП", desc: "Делитесь предложением конкурента любым удобным способом." },
  { n: "02", title: "Анализ", desc: "Инженер разбирает смету и техническое решение." },
  { n: "03", title: "Встречное предложение", desc: "Готовим альтернативный расчёт с выгодными условиями." },
  { n: "04", title: "Решение", desc: "Сравниваете и принимаете решение без обязательств." },
];

export const STATS = [
  { value: 180, suffix: "+", label: "реализованных объектов" },
  { value: 24, suffix: "/7", label: "аварийная поддержка" },
  { value: 11, suffix: "", label: "этапов полного цикла" },
  { value: 5, suffix: " лет", label: "на рынке Беларуси" },
];