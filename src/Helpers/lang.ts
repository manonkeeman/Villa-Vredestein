// Taal in de URL. Nederlands (de hoofdtaal) staat op de gewone URL's
// (/verblijven), de andere talen onder een prefix (/en/verblijven). Zo heeft
// elke taalversie een eigen, crawlbare URL waar hreflang naar kan wijzen.

export const SITE = "https://villavredestein.com";
export const DEFAULT_LANG = "nl";
export const OTHER_LANGS = ["en", "de", "fr", "it", "es"] as const;
export const ALL_LANGS = [DEFAULT_LANG, ...OTHER_LANGS] as const;
export type Lang = (typeof ALL_LANGS)[number];

const PREFIX_RE = /^\/(en|de|fr|it|es)(?=\/|$)/;

/** Taal volgens het pad: "/en/contact" geeft "en", al het andere "nl". */
export function langFromPath(pathname: string): Lang {
    const m = PREFIX_RE.exec(pathname);
    return (m ? m[1] : DEFAULT_LANG) as Lang;
}

/** Pad zonder taalprefix: "/en/contact" geeft "/contact", "/en" geeft "/". */
export function stripLang(pathname: string): string {
    return pathname.replace(PREFIX_RE, "") || "/";
}

/**
 * Zet een intern pad ("/contact", mag ?query en #hash bevatten) in de gevraagde
 * taal. Hash-only links, externe links en al gelokaliseerde paden blijven staan.
 */
export function localizePath(path: string, lang: string): string {
    if (lang === DEFAULT_LANG || !path.startsWith("/") || path.startsWith("//")) return path;
    const m = /^([^?#]*)(.*)$/.exec(path)!;
    const [, pad, rest] = m;
    if (PREFIX_RE.test(pad)) return path;
    return (pad === "/" ? `/${lang}` : `/${lang}${pad}`) + rest;
}

/** Zelfde als localizePath, maar voor absolute URL's van deze site. */
export function localizeUrl(url: string, lang: string): string {
    if (typeof url !== "string" || !url.startsWith(SITE)) return url;
    const rest = url.slice(SITE.length) || "/";
    return SITE + (rest.startsWith("/") ? localizePath(rest, lang) : rest);
}

/** Absolute URL van een (Nederlands) pad in een taal; "/" wordt "/en" enz. */
export function absoluteUrl(basePath: string, lang: string): string {
    const p = localizePath(basePath, lang);
    return SITE + (p === "/" ? "/" : p);
}

const KEUZE_KEY = "vv-lang";

/** Alleen een expliciete keuze via de taalkiezer wordt onthouden. */
export function getChosenLang(): Lang | null {
    try {
        const v = localStorage.getItem(KEUZE_KEY);
        return (ALL_LANGS as readonly string[]).includes(v || "") ? (v as Lang) : null;
    } catch {
        return null;
    }
}

export function setChosenLang(lang: string) {
    try {
        localStorage.setItem(KEUZE_KEY, lang);
    } catch {
        /* geen opslag beschikbaar */
    }
}
