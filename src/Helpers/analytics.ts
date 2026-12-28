const GA_MEASUREMENT_ID = "G-39YSKD0JSH";
const CONSENT_KEY = "cookie-consent";

export type ConsentChoice = "accepted" | "declined";

export function getStoredConsent(): ConsentChoice | null {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "accepted" || value === "declined" ? value : null;
}

export function storeConsent(choice: ConsentChoice) {
    localStorage.setItem(CONSENT_KEY, choice);
}

export function clearConsent() {
    localStorage.removeItem(CONSENT_KEY);
}

const OWN_VISIT_KEY = "eigen-bezoek";

/**
 * Eigen bezoeken niet meetellen in Google Analytics. Open de site een keer per
 * apparaat en browser met ?eigen-bezoek=aan; met ?eigen-bezoek=uit telt het weer mee.
 */
export function isOwnVisit(): boolean {
    const keuze = new URLSearchParams(window.location.search).get(OWN_VISIT_KEY);
    if (keuze === "aan") localStorage.setItem(OWN_VISIT_KEY, "aan");
    if (keuze === "uit") localStorage.removeItem(OWN_VISIT_KEY);
    return localStorage.getItem(OWN_VISIT_KEY) === "aan";
}

let gaLoaded = false;

export function loadGoogleAnalytics() {
    if (gaLoaded || isOwnVisit()) return;
    gaLoaded = true;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    // gtag.js verwerkt alleen `arguments`-objecten in de dataLayer, geen gewone arrays
    window.gtag = function () {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    // config stuurt zelf de page_view van de huidige pagina; latere routewissels
    // worden door TrackPageView (App.tsx) verstuurd
    window.gtag("config", GA_MEASUREMENT_ID);
}

/**
 * Meet een formulierinzending in Google Analytics. Doet niets zolang er geen
 * toestemming is gegeven (dan is gtag niet geladen). Stuurt nooit
 * persoonsgegevens mee: alleen welk formulier en welke optie.
 * - generate_lead: aanvraag gelukt (contact, verblijven)
 * - form_error: versturen mislukt
 */
export function trackForm(
    gelukt: boolean,
    formulier: "contact" | "verblijven" | "boek-bestelling",
    extra: Record<string, string> = {}
) {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", gelukt ? "generate_lead" : "form_error", {
        form_name: formulier,
        page_path: window.location.pathname,
        ...extra,
    });
}
