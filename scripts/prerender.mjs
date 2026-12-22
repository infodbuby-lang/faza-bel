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

  for (const page of seo.PAGES) {
    const appHtml = render(page.path);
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
    const og = [
      `<meta property="og:type" content="${page.article ? "article" : "website"}" />`,
      `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="https://fazabel.by/images/header.jpg" />`,
      `<meta property="og:locale" content="ru_BY" />`,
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
    console.log(`prerendered ${page.path} (${appHtml.length} chars)`);
  }
} finally {
  await vite.close();
}
