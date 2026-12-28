import React from "react";
import { NavLink } from "../Lang/LocalLink";
import { useTranslation } from "react-i18next";
import { FaInstagram, FaWhatsapp, FaStar } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import "./Footer.css";
import { useContent } from "../../i18n/content";

const Footer = () => {
    const tc = useContent();
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    const paginas = [
        { to: "/", label: t("nav.home") },
        { to: "/tijdlijn", label: t("nav.tijdlijn") },
        { to: "/galerij", label: t("nav.galerij") },
        { to: "/omgeving", label: t("nav.omgeving") },
        { to: "/verblijven", label: t("nav.verblijven") },
        { to: "/ruimtes", label: "De ruimtes" },
        { to: "/verhaal", label: t("nav.overons") },
        { to: "/about", label: t("nav.about") },
        { to: "/in-de-pers", label: t("nav.indepers") },
        { to: "/boek", label: t("nav.boek") },
        { to: "/contact", label: t("nav.contact") },
    ];

    return (
        <footer className="site-footer" aria-label={tc("Sitefooter")}>
            <div className="footer-accent-line" aria-hidden="true" />

            <div className="footer-inner">

                {/* Brand */}
                <div className="footer-brand">
                    <NavLink to="/" aria-label={tc("Villa Vredestein – naar homepage")} className="footer-brand-logo-link">
                        <img src="/VVLogo.png" alt={tc("Villa Vredestein logo")} className="footer-logo" width="72" height="72" />
                    </NavLink>
                    <div className="footer-brand-text">
                        <p className="footer-name">{tc("Villa Vredestein")}</p>
                        <p className="footer-tagline">{t("footer.tagline")}</p>
                        <p className="footer-brand-desc">
                            {tc("Verblijf, restauratie en een open deur.")}
                        </p>
                    </div>
                </div>

                {/* Navigatie */}
                <div className="footer-col">
                    <h3 className="footer-heading">{t("footer.links")}</h3>
                    <ul className="footer-links">
                        {paginas.map((link) => (
                            <li key={link.to}>
                                <NavLink to={link.to} end={link.to === "/"}>{tc(link.label)}</NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div className="footer-col">
                    <h3 className="footer-heading">{t("footer.contactTitle")}</h3>
                    <address className="footer-address">
                        <span className="footer-address-row">
                            <FiMapPin aria-hidden="true" />
                            <span>
                                {tc("Hoofdstraat 147")}<br />
                                {tc("3971 KJ Driebergen-Rijsenburg")}
                            </span>
                        </span>
                        <a
                            href="https://www.instagram.com/villa.vredestein"
                            target="_blank"
                            rel="noreferrer"
                            className="footer-address-row"
                        >
                            <FaInstagram aria-hidden="true" />
                            <span>{tc("@villa.vredestein")}</span>
                        </a>
                        <a
                            href="https://wa.me/31625015299"
                            target="_blank"
                            rel="noreferrer"
                            className="footer-address-row"
                        >
                            <FaWhatsapp aria-hidden="true" />
                            <span>{tc("WhatsApp")}</span>
                        </a>
                        <a
                            href="/review"
                            target="_blank"
                            rel="noreferrer nofollow"
                            className="footer-address-row footer-review-link"
                        >
                            <FaStar aria-hidden="true" />
                            <span>{t("footer.reviewCta")}</span>
                        </a>
                    </address>
                </div>

            </div>

            {/* Bottombar */}
            <div className="footer-bottom">
                <p>© {tc(year)} {tc("Villa Vredestein,")} {t("footer.copyright")}</p>
                <p>
                    <NavLink to="/faq" className="footer-privacy-link">{tc("Veelgestelde vragen")}</NavLink>
                    {" · "}
                    <NavLink to="/privacy" className="footer-privacy-link">{tc("Privacybeleid")}</NavLink>
                    {" · "}
                    {t("footer.madeBy")}{" "}
                    <a href="https://www.manonit.com" target="_blank" rel="noreferrer">
                        {tc("ManonIT")}
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
