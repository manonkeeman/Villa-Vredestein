import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import i18n from "./i18n";
import { OTHER_LANGS, getChosenLang, langFromPath, localizePath } from "./Helpers/lang";
import Nav from "./Components/Nav/Nav";
import Footer from "./Components/Footer/Footer";
import { useContent } from "./i18n/content";
import Experience from "./Components/Experience/Experience";
import CookieConsent from "./Components/CookieConsent/CookieConsent";
import Home from "./Pages/Public/Home";
import Contact from "./Pages/Public/Contact";
import NotFound from "./Pages/Public/NotFound";
import About from "./Pages/Public/About";
import Blog from "./Pages/Public/Blog";
import Tijdlijn from "./Pages/Public/Tijdlijn";
import OverOns from "./Pages/Public/OverOns";
import GalerijVilla from "./Pages/Public/GalerijVilla";
import GalerijCategorie from "./Pages/Public/GalerijCategorie";
import Verblijven from "./Pages/Public/Verblijven";
import VerblijfDetail from "./Pages/Public/VerblijfDetail";
import Plattegrond from "./Pages/Public/Plattegrond";
import InDePers from "./Pages/Public/InDePers";
import Boek from "./Pages/Public/Boek";
import Privacy from "./Pages/Public/Privacy";
import Faq from "./Pages/Public/Faq";

// Zware pagina's (kaarten, volledige boektekst) pas ophalen als iemand ze opent
const Omgeving = lazy(() => import("./Pages/Public/Omgeving"));
const BoekLezen = lazy(() => import("./Pages/Public/BoekLezen"));

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
    return null;
}

function TrackPageView() {
    const location = useLocation();
    useEffect(() => {
        if (typeof window.gtag === "function") {
            window.gtag("event", "page_view", {
                page_path: location.pathname + location.search,
                page_location: window.location.href,
            });
        }
    }, [location]);
    return null;
}

// De URL bepaalt de taal: /en/... is Engels, al het andere Nederlands.
function LanguageSync() {
    const { pathname } = useLocation();
    const lang = langFromPath(pathname);
    useEffect(() => {
        if ((i18n.language || "nl").split("-")[0] !== lang) i18n.changeLanguage(lang);
        document.documentElement.lang = lang;
    }, [lang]);
    return null;
}

// Wie eerder zelf een andere taal koos (taalkiezer) en nu op een Nederlandse
// URL binnenkomt, gaat naar dezelfde pagina in die taal. Alleen een expliciete
// keuze telt; de browsertaal niet, zodat zoekmachines en bezoekers op
// een Nederlandse URL ook Nederlands zien.
function GekozenTaal() {
    const navigate = useNavigate();
    const location = useLocation();
    useEffect(() => {
        const gekozen = getChosenLang();
        if (gekozen && gekozen !== "nl" && langFromPath(location.pathname) === "nl") {
            navigate(localizePath(location.pathname, gekozen) + location.search + location.hash, { replace: true });
        }
        // alleen bij het eerste laden
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return null;
}

const ROUTES: { path: string; element: React.ReactElement }[] = [
    { path: "/", element: <Home /> },
    { path: "/contact", element: <Contact /> },
    { path: "/about", element: <About /> },
    { path: "/blog/:slug", element: <Blog /> },
    { path: "/tijdlijn", element: <Tijdlijn /> },
    { path: "/over-ons", element: <OverOns /> },
    { path: "/verhaal", element: <OverOns /> },
    { path: "/in-de-pers", element: <InDePers /> },
    { path: "/boek", element: <Boek /> },
    { path: "/boek/lezen", element: <BoekLezen /> },
    { path: "/galerij", element: <GalerijVilla /> },
    { path: "/galerij-villa", element: <GalerijVilla /> },
    { path: "/galerij/:categorie", element: <GalerijCategorie /> },
    { path: "/omgeving", element: <Omgeving /> },
    { path: "/verblijven", element: <Verblijven /> },
    { path: "/verblijven/:id", element: <VerblijfDetail /> },
    { path: "/ruimtes", element: <Plattegrond /> },
    { path: "/privacy", element: <Privacy /> },
    { path: "/faq", element: <Faq /> },
];

// Elke pagina bestaat op de gewone URL (Nederlands) en onder /en, /de, /fr, /it, /es.
const PREFIXEN = ["", ...OTHER_LANGS.map((l) => `/${l}`)];

function BackToTopBtn() {
    const tc = useContent();
    const [visible, setVisible] = React.useState(false);
    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 300);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    if (!visible) return null;
    return (
        <button
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={tc("Naar boven")}
        >
            ↑
        </button>
    );
}

function App() {
    return (
        <BrowserRouter>
            <LanguageSync />
            <GekozenTaal />
            <ScrollToTop />
            <TrackPageView />
            <BackToTopBtn />
            <Experience />
            <Nav />

            <Suspense fallback={<main style={{ minHeight: "100vh" }} />}>
            <Routes>
                {PREFIXEN.flatMap((prefix) =>
                    ROUTES.map((r) => (
                        <Route
                            key={prefix + r.path}
                            path={r.path === "/" ? prefix || "/" : prefix + r.path}
                            element={r.element}
                        />
                    ))
                )}

                <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>

            <Footer />
            <CookieConsent />
        </BrowserRouter>
    );
}

export default App;