// Prerendert elke route uit public/sitemap.xml, in elke taal, naar statische
// HTML in dist/, zodat elke pagina zijn eigen (react-helmet-async) title/
// canonical/hreflang/og-tags al in de ruwe HTML heeft staan: nodig voor
// crawlers die geen JS uitvoeren (WhatsApp, Facebook, X, LinkedIn) en om
// dubbele/tegenstrijdige canonical-signalen voor Google te voorkomen.
//
// Talen: Nederlands staat op de gewone URL (/verblijven), de andere talen
// onder een prefix (/en/verblijven). public/sitemap.xml bevat alleen de
// Nederlandse URL's; dit script schrijft daaruit dist/sitemap.xml met alle
// taalversies en hreflang-verwijzingen.

import { preview } from "vite";
import puppeteer from "puppeteer";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const distDir = join(root, "dist");

const SITE = "https://villavredestein.com";
const DEFAULT_LANG = "nl";
const OTHER_LANGS = ["en", "de", "fr", "it", "es"];
const ALL_LANGS = [DEFAULT_LANG, ...OTHER_LANGS];
const CONCURRENCY = 4;

const localPath = (route, lang) =>
    lang === DEFAULT_LANG ? route : route === "/" ? `/${lang}` : `/${lang}${route}`;

function readSitemapEntries() {
    const xml = readFileSync(join(root, "public/sitemap.xml"), "utf-8");
    return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
        const pick = (tag) => (m[1].match(new RegExp(`<${tag}>([^<]*)</${tag}>`)) || [])[1];
        const loc = pick("loc");
        return {
            route: new URL(loc).pathname,
            lastmod: pick("lastmod"),
            changefreq: pick("changefreq"),
            priority: pick("priority"),
        };
    });
}

// Sitemap met alle taalversies; elke versie verwijst naar alle andere.
function buildSitemap(entries) {
    const urls = entries.flatMap((e) => {
        const alternates = [
            ...ALL_LANGS.map(
                (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${localPath(e.route, l)}" />`
            ),
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${e.route}" />`,
        ].join("\n");
        return ALL_LANGS.map((l) =>
            [
                "  <url>",
                `    <loc>${SITE}${localPath(e.route, l)}</loc>`,
                e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : "",
                e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : "",
                e.priority ? `    <priority>${e.priority}</priority>` : "",
                alternates,
                "  </url>",
            ]
                .filter(Boolean)
                .join("\n")
        );
    });
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n\n")}
</urlset>
`;
}

// Routes die bewust niet in de sitemap staan (noindex), maar wel hun eigen
// statische HTML nodig hebben: anders serveert de fallback de home-HTML
// met canonical "/" en zonder noindex. "/404" rendert de NotFound-route naar
// dist/404.html: de fallback in _redirects serveert die met status 404.
// De 404 bestaat alleen in het Nederlands.
const EXTRA_ROUTES = [
    { route: "/privacy", langs: ALL_LANGS },
    { route: "/404", langs: [DEFAULT_LANG] },
];

async function main() {
    const entries = readSitemapEntries();
    const tasks = [
        ...entries.flatMap((e) => ALL_LANGS.map((lang) => ({ route: e.route, lang }))),
        ...EXTRA_ROUTES.flatMap((e) => e.langs.map((lang) => ({ route: e.route, lang }))),
    ];
    // dubbele taken (bv. /privacy in sitemap én extra) voorkomen
    const uniek = [...new Map(tasks.map((t) => [`${t.lang} ${t.route}`, t])).values()];
    console.log(`Prerendering ${uniek.length} pagina's (${ALL_LANGS.length} talen)...`);

    const server = await preview({
        root,
        preview: { port: 4173, strictPort: false },
    });
    const base = server.resolvedUrls.local[0].replace(/\/$/, "");

    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    // De taal komt uit de URL, dus de browsertaal doet er niet meer toe.
    async function newPage() {
        const p = await browser.newPage();
        await p.evaluateOnNewDocument(() => {
            // Geen laadscherm (en dus geen overflow:hidden) in de geprerenderde HTML.
            sessionStorage.setItem("vv-preloader-seen", "1");
        });
        return p;
    }

    const failed = [];
    // Eerst alles in het geheugen opbouwen, pas na de hele crawl wegschrijven.
    // Anders overschrijft route "/" halverwege dist/index.html, en Vite's
    // SPA-fallback serveert die (al gerenderde) versie als basisdocument aan
    // nog te bezoeken routes: waardoor hun react-helmet-async-tags zich
    // opstapelen bovenop de allang aanwezige tags van "/".
    const rendered = [];
    let volgende = 0;

    async function worker() {
        let page = await newPage();
        while (volgende < uniek.length) {
            const { route, lang } = uniek[volgende++];
            const pad = localPath(route, lang);
            try {
                // "domcontentloaded" i.p.v. "networkidle0": pagina's met veel/grote
                // afbeeldingen (bv. /galerij) houden het netwerk lang bezig, terwijl
                // React (en dus react-helmet-async) allang klaar is met renderen.
                await page.goto(base + pad, { waitUntil: "domcontentloaded", timeout: 20000 });

                await page
                    .waitForFunction(() => document.querySelector('link[rel="canonical"]') !== null, { timeout: 10000 })
                    .catch(() => {});

                // Wacht tot zowel het AANTAL <title>-tags als de TEKST ervan een
                // paar metingen op rij gelijk blijven: react-helmet-async + de
                // taalwissel renderen na de eerste commit nog een paar keer opnieuw.
                let lastSignature = null;
                let stableChecks = 0;
                for (let i = 0; i < 20 && stableChecks < 3; i++) {
                    const signature = await page.evaluate(() => {
                        const titles = [...document.querySelectorAll("title")].map((t) => t.textContent);
                        return JSON.stringify([titles, document.documentElement.lang]);
                    });
                    stableChecks = signature === lastSignature ? stableChecks + 1 : 0;
                    lastSignature = signature;
                    await new Promise((r) => setTimeout(r, 150));
                }

                const html = await page.content();
                rendered.push({ route, lang, html });
                console.log(`  ✓ ${lang} ${pad}`);
            } catch (err) {
                console.error(`  ✗ ${lang} ${pad}: ${err.message}`);
                failed.push(`${lang} ${pad}`);
                // pagina/frame kan corrupt zijn na een crash: begin vers voor de
                // volgende route zodat één kapotte pagina de rest niet meesleurt
                await page.close().catch(() => {});
                page = await newPage();
            }
        }
        await page.close().catch(() => {});
    }

    await Promise.all(Array.from({ length: CONCURRENCY }, worker));

    await browser.close();
    await new Promise((resolve, reject) => {
        server.httpServer.close((err) => (err ? reject(err) : resolve()));
    });

    // Platte .html-bestanden i.p.v. dist/<route>/index.html: Netlify's
    // "Pretty URLs" (staat aan voor dit project) serveert /contact.html
    // rechtstreeks op /contact, zonder redirect. Een map met index.html
    // (dist/contact/index.html) triggert daarentegen datzelfde Pretty-URLs-
    // mechanisme om automatisch 301 te sturen naar /contact/: en Google
    // raadt af om canonical te laten wijzen naar een URL die zelf redirect.
    // De home van een taal is dist/en.html (URL /en).
    for (const { route, lang, html } of rendered) {
        if (route === "/" && lang === DEFAULT_LANG) {
            writeFileSync(join(distDir, "index.html"), html, "utf-8");
            continue;
        }
        const filePath = join(distDir, `${localPath(route, lang)}.html`);
        mkdirSync(dirname(filePath), { recursive: true });
        writeFileSync(filePath, html, "utf-8");
    }

    writeFileSync(join(distDir, "sitemap.xml"), buildSitemap(entries), "utf-8");

    if (failed.length > 0) {
        console.error(`\nPrerendering klaar met ${failed.length} fout(en): ${failed.join(", ")}`);
        process.exit(1);
    }

    console.log(`Prerendering klaar: ${rendered.length} pagina's weggeschreven.`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
