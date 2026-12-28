import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "../../Components/Seo/Head";
import { useParams } from "react-router-dom";
import { useNavigate, Link } from "../../Components/Lang/LocalLink";
import { useTranslation } from "react-i18next";
import { OPTIES } from "../../Data/verblijfOpties";
import NotFound from "./NotFound";
import "./VerblijfDetail.css";
import Breadcrumbs from "../../Components/Seo/Breadcrumbs";
import { useContent } from "../../i18n/content";
import Lightbox from "../../Components/Lightbox/Lightbox";

const VerblijfDetail = () => {
    const tc = useContent();
    const { id } = useParams();
    const navigate = useNavigate();
    const { i18n } = useTranslation();
    const langCode = i18n.language?.split("-")[0] || "nl";
    const revealRefs = useRef([]);
    const addRef = (el) => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el); };

    const optie = OPTIES.find((o) => o.id === id);
    const [groot, setGroot] = useState<number | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")),
            { threshold: 0.08 }
        );
        revealRefs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, [optie]);

    if (!optie) return <NotFound />;

    const canonicalUrl = `https://villavredestein.com/verblijven/${optie.id}`;
    const [hero, ...rest] = optie.afbeeldingen;

    const vraagBeschikbaarheid = () => {
        navigate("/verblijven", { state: { optie: optie.id, scrollTo: "formulier" } });
    };

    return (
        <main className="vd-page">
            <Helmet>
                <html lang={langCode} />
                <title>{`${tc(optie.titel)}, ${tc("Verblijven")}, Villa Vredestein`}</title>
                <meta name="description" content={tc(optie.beschrijving)} />
                <link rel="canonical" href={canonicalUrl} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:title" content={`${tc(optie.titel)}, Villa Vredestein`} />
                <meta property="og:description" content={tc(optie.beschrijving)} />
                <meta property="og:image" content={`https://villavredestein.com${hero.src}`} />
                <meta property="og:site_name" content="Villa Vredestein" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={`${tc(optie.titel)}, Villa Vredestein`} />
                <meta name="twitter:description" content={tc(optie.beschrijving)} />
                <meta name="twitter:image" content={`https://villavredestein.com${hero.src}`} />
            </Helmet>
            <Breadcrumbs items={[
                { name: "Verblijven en verhuur", url: "https://villavredestein.com/verblijven" },
                { name: optie.titel, url: canonicalUrl },
            ]} />

            {/* Hero */}
            <header className="vd-hero">
                <div
                    className="vd-hero-bg"
                    style={{ backgroundImage: `url(${hero.src})`, backgroundPosition: hero.pos || "center" }}
                />
                <div className="vd-hero-overlay" />
                <div className="vd-hero-content">
                    <Link to="/verblijven" className="vd-back">{tc("← Alle verblijfsopties")}</Link>
                    <span className="vd-eyebrow">{tc(optie.icon)} {tc(optie.sub)}</span>
                    <h1>{tc(optie.titel)}</h1>
                    <p>{tc(optie.beschrijving)}</p>
                </div>
            </header>

            {/* Inhoud */}
            <section className="vd-body reveal-section" ref={addRef}>
                <div className="vd-inner vd-body-grid">
                    <div className="vd-tekst">
                        <h2 className="vd-section-title">{tc("Over dit verblijf")}</h2>
                        {optie.langeBeschrijving.map((p, i) => (
                            <p key={i}>{tc(p)}</p>
                        ))}

                        <h3 className="vd-kenmerken-titel">{tc("Wat is inbegrepen")}</h3>
                        <ul className="vd-kenmerken">
                            {optie.kenmerken.map((k) => (
                                <li key={k}>
                                    <span aria-hidden="true">✓</span> {tc(k)}
                                </li>
                            ))}
                        </ul>

                        {optie.reviews && optie.reviews.length > 0 && (
                            <section className="vd-reviews" aria-label={tc("Reviews van bewoners")}>
                                <h3 className="vd-kenmerken-titel">{tc("Wat bewoners zeggen")}</h3>
                                {optie.reviews.map((r) => (
                                    <figure className="vd-review" key={r.naam}>
                                        <div className="vd-review-sterren" role="img" aria-label={`${r.sterren} / 5`}>
                                            {"★".repeat(r.sterren)}
                                        </div>
                                        <blockquote lang="nl">{r.tekst}</blockquote>
                                        <figcaption>
                                            {r.naam}, {tc("oud-bewoner")} · <a href={r.url} target="_blank" rel="noreferrer nofollow">{tc(r.bron)}</a>
                                        </figcaption>
                                    </figure>
                                ))}
                            </section>
                        )}
                    </div>

                    <aside className="vd-sidebar">
                        <div className="vd-prijs-kaart">
                            <span className="vd-prijs-label">{tc("Prijs")}</span>
                            <strong className="vd-prijs-waarde">{tc(optie.vanaf)}</strong>
                            <button className="vd-cta-btn" onClick={vraagBeschikbaarheid}>
                                {tc("Vraag beschikbaarheid aan")}
                            </button>
                            <p className="vd-prijs-note">{tc("Persoonlijk antwoord binnen 24 uur.")}</p>
                        </div>
                    </aside>
                </div>
            </section>

            {/* Galerij */}
            {rest.length > 0 && (
                <section className="vd-galerij reveal-section" ref={addRef}>
                    <div className="vd-inner">
                        <h2 className="vd-section-title">{tc("Foto's")}</h2>
                        <div className={`vd-galerij-grid${optie.galerijStaand ? " vd-galerij-staand" : ""}`}>
                            {rest.map((img, i) => (
                                <figure key={img.src} className="vd-galerij-fig">
                                    <button
                                        type="button"
                                        className={`vd-galerij-item${img.fit === "contain" ? " vd-galerij-contain" : img.fit === "hele" ? " vd-galerij-hele" : ""}`}
                                        onClick={() => setGroot(i)}
                                        aria-label={`${tc("Vergroot foto")}: ${tc(img.alt)}`}
                                    >
                                        <img
                                            src={img.src}
                                            alt={tc(img.alt)}
                                            loading="lazy"
                                            style={img.pos ? { objectPosition: img.pos } : undefined}
                                        />
                                        <span className="vd-galerij-zoom" aria-hidden="true">⤢</span>
                                    </button>
                                    {img.cap && <figcaption className="vd-galerij-cap">{tc(img.cap)}</figcaption>}
                                </figure>
                            ))}
                        </div>
                        <p className="vd-galerij-hint">{tc("Klik op een foto om hem te vergroten en in te zoomen.")}</p>
                    </div>
                </section>
            )}

            {groot !== null && (
                <Lightbox
                    items={rest.map((img) => ({ src: img.src, alt: tc(img.alt) }))}
                    index={groot}
                    onIndex={setGroot}
                    onClose={() => setGroot(null)}
                    labels={{ close: tc("Sluiten"), prev: tc("Vorige"), next: tc("Volgende"), zoomIn: tc("Inzoomen"), zoomOut: tc("Uitzoomen") }}
                />
            )}
        </main>
    );
};

export default VerblijfDetail;
