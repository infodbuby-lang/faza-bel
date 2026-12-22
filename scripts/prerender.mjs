import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function revealForCrawlers(html) {
  return html
    .replace(/opacity:\s*0(?![.\d])/g, "opacity:1")
    .replace(/transform:\s*translateY\([^)]*\)/g, "transform:none")
    .replace(/transform:\s*translateX\([^)]*\)/g, "transform:none");
}

function pageText(html) {
  const root = html.split('<div id="root">')[1] ?? html;
  return root
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|h1|h2|h3|h4|li|summary|figcaption|blockquote)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function llmsIndex(pages, canonicalUrl) {
  const lines = [
    "# ФАЗА.БЕЛ",
    "",
    "> Электроснабжение и электромонтаж под ключ. Работаем в Минске и Минской области.",
    "> Юридическое лицо: ООО «СоюзДронСтрой», УНП 691703359.",
    "> Телефон +375 (29) 10-60-170, почта info@fazabel.by.",
    "> Адрес для клиентов: г. Минск, пр. Победителей 57, офис 8Н.",
    "> Юридический адрес: 222210, Республика Беларусь, Особая экономическая зона Китайско-Белорусский индустриальный парк «Великий камень».",
    "",
    "Полный текст всех страниц: https://fazabel.by/llms-full.txt",
    "Карта сайта: https://fazabel.by/sitemap.xml",
    "",
    "## Страницы",
    "",
  ];
  for (const page of pages) {
    lines.push(`- [${page.title}](${canonicalUrl(page.path)}): ${page.description}`);
  }
  lines.push("");
  return lines.join("\n");
}

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const seo = await vite.ssrLoadModule("/src/lib/seo.ts");
  const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

  if (!template.includes('<div id="root"></div>')) {
    throw new Error("Built index.html has no empty #root");
  }

  const fullText = [
    "# ФАЗА.БЕЛ — полный текст сайта",
    "",
    "Электроснабжение и электромонтаж. Работаем в Минске и Минской области.",
    "ООО «СоюзДронСтрой», УНП 691703359. Телефон +375 (29) 10-60-170. Почта info@fazabel.by.",
    "",
  ];

  for (const page of seo.PAGES) {
    const appHtml = revealForCrawlers(render(page.path));
    const url = seo.canonicalUrl(page.path);
    const ld = JSON.stringify(seo.jsonLd(page.path)).replaceAll("<", "\\u003c");
    let html = template.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    );
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(page.description)}" />`,
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${url}" />`,
    );
    html = html.replace(
      /<link rel="alternate" hreflang="ru" href="[^"]*"\s*\/>/,
      `<link rel="alternate" hreflang="ru" href="${url}" />`,
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    );
    html = html.replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${seo.OG_IMAGE}" />`,
    );
    const og = [
      `<meta property="og:type" content="${page.article ? "article" : "website"}" />`,
      `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${seo.OG_IMAGE}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${escapeHtml(seo.OG_IMAGE_ALT)}" />`,
      `<meta property="og:locale" content="ru_BY" />`,
      `<meta name="twitter:image:alt" content="${escapeHtml(seo.OG_IMAGE_ALT)}" />`,
    ].join("\n    ");
    html = html.replace("</head>", `    ${og}\n  </head>`);
    html = html.replace(
      "</head>",
      `    <script type="application/ld+json">${ld}</script>\n  </head>`,
    );

    const outfile =
      page.path === "/"
        ? path.join(dist, "index.html")
        : path.join(dist, page.path.slice(1), "index.html");
    fs.mkdirSync(path.dirname(outfile), { recursive: true });
    fs.writeFileSync(outfile, html);
    if (!html.includes(page.title) || appHtml.length < 500) {
      throw new Error(`Prerender looks empty for ${page.path}`);
    }
    fullText.push(`## ${seo.canonicalUrl(page.path)}`, "", page.title, "", pageText(html), "");
    console.log(`prerendered ${page.path} (${appHtml.length} chars)`);
  }

  const indexText = llmsIndex(seo.PAGES, seo.canonicalUrl);
  const full = `${fullText.join("\n")}\n`;
  fs.writeFileSync(path.join(dist, "llms.txt"), indexText);
  fs.writeFileSync(path.join(dist, "llms-full.txt"), full);
  fs.writeFileSync(path.join(root, "public", "llms.txt"), indexText);
  fs.writeFileSync(path.join(root, "public", "llms-full.txt"), full);
  console.log(`wrote llms.txt and llms-full.txt (${full.length} chars)`);
} finally {
  await vite.close();
}
