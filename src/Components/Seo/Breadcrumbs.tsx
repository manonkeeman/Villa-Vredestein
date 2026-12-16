import { Helmet } from "react-helmet-async";

// Kruimelpad als structured data (BreadcrumbList) voor Google en AI-zoekmachines.
// Alleen voor onderliggende pagina's; de url's zijn absoluut.
type Crumb = { name: string; url: string };

const Breadcrumbs = ({ items }: { items: Crumb[] }) => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", url: "https://villavredestein.com/" }, ...items].map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: c.url,
        })),
    };
    return (
        <Helmet>
            <script type="application/ld+json">{JSON.stringify(schema)}</script>
        </Helmet>
    );
};

export default Breadcrumbs;
