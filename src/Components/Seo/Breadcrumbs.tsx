import { useLocation } from "react-router-dom";
import { Helmet } from "../Seo/Head";
import { useContent } from "../../i18n/content";
import { langFromPath, localizeUrl } from "../../Helpers/lang";

// Kruimelpad als structured data (BreadcrumbList) voor Google en AI-zoekmachines.
// Alleen voor onderliggende pagina's; de url's zijn absoluut.
type Crumb = { name: string; url: string };

const Breadcrumbs = ({ items }: { items: Crumb[] }) => {
    const tc = useContent();
    const lang = langFromPath(useLocation().pathname);
    const schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", url: "https://villavredestein.com/" }, ...items].map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: tc(c.name),
            item: localizeUrl(c.url, lang),
        })),
    };
    return (
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(schema)}</script>
        </Helmet>
    );
};

export default Breadcrumbs;
