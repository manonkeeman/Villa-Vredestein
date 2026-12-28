import React from "react";
import { Helmet } from "../../Components/Seo/Head";
import { Link } from "../../Components/Lang/LocalLink";
import { useTranslation } from "react-i18next";
import { useContent } from "../../i18n/content";
import Breadcrumbs from "../../Components/Seo/Breadcrumbs";
import "./Faq.css";

// Alleen feiten die ook elders op de site staan (verblijfsopties, omgeving) of
// zijn gemeten (route Hoofdstraat 147 naar de IVA: 260 m, Google Maps, dec 2026).
type Vraag = { v: string; a: string; link?: { to: string; label: string } };

const VRAGEN: Vraag[] = [
    {
        v: "Hoe ver is Villa Vredestein van de IVA?",
        a: "De IVA ligt op ongeveer 260 meter van de villa: circa 4 minuten lopen of 2 minuten fietsen.",
        link: { to: "/verblijven/tijdelijk", label: "Tijdelijk verblijf voor IVA-studenten" },
    },
    {
        v: "Wat kost een kamer in Villa Vredestein?",
        a: "De prijs stemmen we persoonlijk met je af, omdat die afhangt van de kamer en de duur van je verblijf. Vraag vrijblijvend een kamer aan, dan hoor je wat het voor jou wordt. Bij het tijdelijk verblijf zijn internet, een parkeerplaats en toegang tot de tuin altijd inbegrepen.",
        link: { to: "/verblijven", label: "Kamer aanvragen" },
    },
    {
        v: "Wat is de minimale duur van een verblijf?",
        a: "In de logeerkamer kun je vanaf één nacht blijven, tot een langer verblijf. Het tijdelijk verblijf voor IVA-studenten loopt voor de duur van je studie en heeft een flexibele duur. Voor de hele villa stemmen we de periode in overleg af.",
    },
    {
        v: "Kan ik parkeren bij de villa?",
        a: "Ja. Bij de logeerkamer, het tijdelijk verblijf en de hele villa hoort een parkeerplaats op de oprit.",
    },
    {
        v: "Mogen huisdieren mee?",
        a: "Nee, huisdieren zijn niet toegestaan in Villa Vredestein.",
    },
    {
        v: "Wie kan een kamer voor tijdelijk verblijf huren?",
        a: "Alleen studenten van de IVA Driebergen. De kamers zijn gemeubileerd, op de bovenste verdieping, met een gedeelde badkamer, keuken en zitruimte.",
        link: { to: "/ruimtes", label: "Bekijk de plattegrond" },
    },
    {
        v: "Wat is er inbegrepen bij een kamer?",
        a: "Gemeubileerde kamer, internet, een parkeerplaats, toegang tot de tuin en het terras, en het gebruik van de gedeelde badkamer, keuken en zitruimte. Het schoonmaakrooster, de huisregels en betalingsherinneringen regelen we digitaal via een eigen app.",
    },
    {
        v: "Kan ik de hele villa huren?",
        a: "Ja, voor een familie of groep. De villa heeft zeven slaapkamers, drie keukens (twee in aanbouw), drie badkamers (één in aanbouw) en een grote tuin met terras. Dat is ook geschikt voor een langer verblijf, bijvoorbeeld voor expats of tijdens een verbouwing.",
        link: { to: "/verblijven/villa", label: "De volledige villa" },
    },
    {
        v: "Kan ik de villa huren voor een fotoshoot?",
        a: "Ja. Villa Vredestein is te huur als decor voor fotoshoots en kleinschalige producties.",
        link: { to: "/verblijven/fotoproductie", label: "Fotoproducties" },
    },
    {
        v: "Hoe vraag ik een verblijf aan?",
        a: "Via het aanvraagformulier op de pagina Verblijven. Geef je gewenste periode en het type verblijf door, dan nemen we persoonlijk contact met je op.",
        link: { to: "/verblijven", label: "Naar het aanvraagformulier" },
    },
    {
        v: "Waar ligt Villa Vredestein en hoe kom ik er?",
        a: "Villa Vredestein staat aan de Hoofdstraat 147 in Driebergen-Rijsenburg, op de Utrechtse Heuvelrug. Utrecht Centraal is circa 15 minuten met de trein, Schiphol circa 50 minuten.",
        link: { to: "/omgeving", label: "Omgeving en vervoer" },
    },
];

const Faq = () => {
    const tc = useContent();
    const { i18n } = useTranslation();
    const langCode = i18n.language?.split("-")[0] || "nl";
    const url = "https://villavredestein.com/faq";

    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: VRAGEN.map((q) => ({
            "@type": "Question",
            name: tc(q.v),
            acceptedAnswer: { "@type": "Answer", text: tc(q.a) },
        })),
    };

    return (
        <main className="faq-page">
            <Helmet>
                <html lang={langCode} />
                <title>{tc("Veelgestelde vragen, Villa Vredestein")}</title>
                <meta name="description" content={tc("Antwoorden over prijs, duur, parkeren, huisdieren en de afstand tot de IVA: veelgestelde vragen over een kamer huren in Villa Vredestein in Driebergen.")} />
                <link rel="canonical" href={url} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={url} />
                <meta property="og:title" content={tc("Veelgestelde vragen, Villa Vredestein")} />
                <meta property="og:description" content={tc("Antwoorden over prijs, duur, parkeren, huisdieren en de afstand tot de IVA: veelgestelde vragen over een kamer huren in Villa Vredestein in Driebergen.")} />
                <meta property="og:image" content="https://villavredestein.com/og-image.jpg" />
                <meta property="og:site_name" content="Villa Vredestein" />
                <script type="application/ld+json">{JSON.stringify(schema)}</script>
            </Helmet>
            <Breadcrumbs items={[{ name: "Veelgestelde vragen", url }]} />

            <header className="faq-hero">
                <div className="faq-hero-inner">
                    <span className="faq-eyebrow">{tc("Verblijven")}</span>
                    <h1>{tc("Veelgestelde vragen")}</h1>
                    <p>{tc("Prijs, duur, parkeren, huisdieren en de afstand tot de IVA: de antwoorden op een rij.")}</p>
                </div>
            </header>

            <div className="faq-body">
                {VRAGEN.map((q) => (
                    <details key={q.v} className="faq-item">
                        <summary>{tc(q.v)}</summary>
                        <p>{tc(q.a)}</p>
                        {q.link && <Link to={q.link.to} className="faq-link">{tc(q.link.label)} →</Link>}
                    </details>
                ))}
                <p className="faq-footer">
                    {tc("Staat je vraag er niet bij?")} <Link to="/contact">{tc("Neem contact op")}</Link>.
                </p>
            </div>
        </main>
    );
};

export default Faq;
