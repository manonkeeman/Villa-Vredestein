import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "../Lang/LocalLink";
import { useContent } from "../../i18n/content";
import type { Model } from "./scene";
import "./Verbouwing3D.css";

const WEERGAVEN = [
    { label: "Het huis", tekst: "Aan de buitenkant blijft de villa zichzelf. Het balkon aan de straat kreeg een open hek in plaats van dichte platen, en aan de achterkant komen openslaande deuren naar de tuin." },
    { label: "Begane grond", tekst: "De slaapkamer achter wordt een open keuken met eiland, in één ruimte met de woonkamer. De voorkamer wordt eetgedeelte met schuifdeuren. De oude keuken wordt slaapkamer, met een eigen badkamer en sauna." },
    { label: "Eerste verdieping", tekst: "De eetkamer wordt een badkamer met bad. Douche, wc en berging worden samen één sportruimte met kitchenette. De wenteltrap verdwijnt, zodat kamer Frankrijk een volle rechthoek wordt." },
    { label: "Tweede verdieping", tekst: "Van vier zit-slaapkamers naar drie, met samen een keuken en zitkamer. De oude wc en berging worden één badkamer." },
];

// Het huis vóór en na de verbouwing in 3D, met dezelfde schuif als de foto's (BeforeAfter).
// three.js wordt pas opgehaald als het model bijna in beeld komt.
export default function Verbouwing3D() {
    const tc = useContent();
    const { i18n } = useTranslation("content");
    const taal = (i18n.language || "nl").split("-")[0];
    const taalKlaar = taal === "nl" || i18n.hasResourceBundle(taal, "content");

    const kader = useRef<HTMLDivElement>(null);
    const vak = useRef<HTMLDivElement>(null);
    const model = useRef<Model | null>(null);
    const [dichtbij, setDichtbij] = useState(false);
    const [status, setStatus] = useState<"laden" | "klaar" | "fout">("laden");
    const [weergave, setWeergave] = useState(0);
    const [pos, setPos] = useState(50);
    const stand = useRef({ weergave, schuif: pos / 100 });
    stand.current = { weergave, schuif: pos / 100 };

    useEffect(() => {
        // niet tijdens het prerenderen
        if (navigator.webdriver || !kader.current) return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setDichtbij(true); io.disconnect(); }
        }, { rootMargin: "400px" });
        io.observe(kader.current);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (!dichtbij || !taalKlaar) return;
        let weg = false;
        (async () => {
            try {
                const [{ maakModel }] = await Promise.all([import("./scene"), document.fonts?.load("600 40px Poppins")]);
                if (weg || !vak.current) return;
                model.current = maakModel(vak.current, tc, stand.current);
                setStatus("klaar");
            } catch {
                if (!weg) setStatus("fout");
            }
        })();
        return () => {
            weg = true;
            model.current?.opruimen();
            model.current = null;
        };
        // tc verandert elke render; het model hoeft alleen opnieuw bij een andere taal
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dichtbij, taal, taalKlaar]);

    useEffect(() => { model.current?.weergave(weergave); }, [weergave]);
    useEffect(() => { model.current?.schuif(pos / 100); }, [pos]);

    const sleep = (e: React.PointerEvent) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId) || !kader.current) return;
        const b = kader.current.getBoundingClientRect();
        setPos(Math.round(Math.min(100, Math.max(0, ((e.clientX - b.left) / b.width) * 100)) * 10) / 10);
    };
    const toets = (e: React.KeyboardEvent) => {
        const stap = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, Home: -100, End: 100 }[e.key];
        if (stap === undefined) return;
        e.preventDefault();
        setPos((p) => Math.min(100, Math.max(0, p + stap)));
    };

    return (
        <section className="v3d" data-no-reveal aria-labelledby="v3d-kop">
            <h2 id="v3d-kop">{tc("De verbouwing in 3D")}</h2>
            <p className="v3d-intro">{tc("Links het huis zoals we het in 2020 kochten, rechts de nieuwe indeling. Versleep de schuif om te vergelijken en draai het model rond.")}</p>

            <div className="v3d-tabs" role="group" aria-label={tc("Kies een verdieping")}>
                {WEERGAVEN.map((w, i) => (
                    <button key={w.label} type="button" aria-pressed={i === weergave} onClick={() => setWeergave(i)}>
                        {tc(w.label)}
                    </button>
                ))}
            </div>

            <div className={`v3d-kader is-${status}`} ref={kader} style={{ "--pos": `${pos}%` } as React.CSSProperties}>
                <div className="v3d-vak" ref={vak} role="img" aria-label={tc("3D-model van Villa Vredestein vóór en na de verbouwing")} />
                {status === "laden" && <p className="v3d-melding">{tc("Het 3D-model wordt geladen")}</p>}
                {status === "fout" && (
                    <p className="v3d-melding">
                        {tc("Het 3D-model werkt niet in deze browser.")}{" "}
                        <Link to="/galerij/plattegrond">{tc("Bekijk de plattegronden")}</Link>
                    </p>
                )}
                {status === "klaar" && (
                    <>
                        <button type="button" className="v3d-jaar v3d-jaar--voor" aria-pressed={pos === 100} onClick={() => setPos(pos === 100 ? 50 : 100)}>2020</button>
                        <button type="button" className="v3d-jaar v3d-jaar--na" aria-pressed={pos === 0} onClick={() => setPos(pos === 0 ? 50 : 0)}>2026</button>
                        <div
                            className="v3d-schuif"
                            role="slider"
                            tabIndex={0}
                            aria-label={tc("Schuif om te vergelijken")}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(pos)}
                            aria-valuetext={`2020: ${Math.round(pos)}%, 2026: ${Math.round(100 - pos)}%`}
                            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
                            onPointerMove={sleep}
                            onKeyDown={toets}
                        >
                            <i aria-hidden="true">⇄</i>
                        </div>
                        <div className="v3d-draai">
                            <button type="button" onClick={() => model.current?.draai(-1)} aria-label={tc("Draai naar links")}>↺</button>
                            <button type="button" onClick={() => model.current?.draai(1)} aria-label={tc("Draai naar rechts")}>↻</button>
                        </div>
                    </>
                )}
            </div>

            <div className="v3d-tekst" aria-live="polite">
                <h3>{tc(WEERGAVEN[weergave].label)}</h3>
                <p>{tc(WEERGAVEN[weergave].tekst)}</p>
            </div>
            <p className="v3d-noot">
                {tc("Naar de plattegronden van 2020 en 2026. Een deel is nog in aanbouw en de meubels zijn een indicatie.")}{" "}
                <Link to="/galerij/plattegrond">{tc("Bekijk de plattegronden")}</Link>
            </p>
        </section>
    );
}
