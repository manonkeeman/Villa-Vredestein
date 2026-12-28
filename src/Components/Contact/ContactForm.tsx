import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiMail, FiUser, FiMessageCircle } from "react-icons/fi";
import Button from "../Buttons/Button";
import { useContent } from "../../i18n/content";
import { trackForm } from "../../Helpers/analytics";

const ContactForm = ({ onSuccess }) => {
    const tc = useContent();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        const form = e.target;
        const data = new FormData(form);

        fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
        })
            .then((res) => {
                // Netlify antwoordt ook bij een fout (404/500): dan geen bedankmelding tonen
                if (!res.ok) throw new Error(`Formulier niet verstuurd: ${res.status}`);
                trackForm(true, "contact");
                form.reset();
                onSuccess();
            })
            .catch(() => {
                trackForm(false, "contact");
                setError(t("contact.form.error"));
            })
            .finally(() => setLoading(false));
    };

    return (
        <form
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            className="contact-form"
            onSubmit={handleSubmit}
        >
            {/* Netlify vereiste velden */}
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="subject" value={t("footer.subject")} />
            <p style={{ display: "none" }} aria-hidden="true"><label>{tc("Niet invullen:")} <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>

            <div className="input-icon-wrapper">
                <label htmlFor="cf-naam" className="visually-hidden">{t("contact.form.name")}</label>
                <input
                    id="cf-naam"
                    type="text"
                    name="naam"
                    placeholder={t("contact.form.name")}
                    required
                    autoComplete="name"
                />
                <FiUser className="input-icon" aria-hidden="true" />
            </div>

            <div className="input-icon-wrapper">
                <label htmlFor="cf-email" className="visually-hidden">{t("contact.form.email")}</label>
                <input
                    id="cf-email"
                    type="email"
                    name="email"
                    placeholder={t("contact.form.email")}
                    required
                    autoComplete="email"
                />
                <FiMail className="input-icon" aria-hidden="true" />
            </div>

            <div className="textarea-icon-wrapper">
                <label htmlFor="cf-bericht" className="visually-hidden">{t("contact.form.message")}</label>
                <textarea
                    id="cf-bericht"
                    name="bericht"
                    rows={5}
                    placeholder={t("contact.form.message")}
                    required
                />
                <FiMessageCircle className="input-icon textarea-icon" aria-hidden="true" />
            </div>

            <Button
                type="submit"
                text={loading ? "..." : t("contact.form.submit")}
                variant="primary"
                disabled={loading}
            />

            {error && <p className="error-message" role="alert">❌ {tc(error)}</p>}
        </form>
    );
};

export default ContactForm;
