import React from "react";
import { useParams } from "react-router-dom";
import { useNavigate, Link } from "../../Components/Lang/LocalLink";
import { useTranslation } from "react-i18next";
import { Helmet } from "../../Components/Seo/Head";
import Button from "../../Components/Buttons/Button";
import NotFound from "./NotFound";
import "./Blog.css";

import Villa1 from "../../Assets/Images/VillaVredestein2024.jpg";
import Villa2 from "../../Assets/Images/VillaVredestein1910.jpg";
import Villa3 from "../../Assets/Images/VillaVredesteinRestauratie.jpg";
import Villa6 from "../../Assets/Images/DeOmgevingVillaVredestein.jpg";
import Villa7 from "../../Assets/Images/PannenkoekenAvondVillaVredestein.jpg";
import LuchtballonImg from "../../Assets/Images/ext-luchtballon.jpg";
import Villa9 from "../../Assets/Images/BezoekOnsVillaVredestein.jpg";
import CarpeDiemVideo from "../../Assets/Videos/carpe-diem.mp4";
import CafeRacer1 from "../../Assets/Images/cafe-racer-1.jpg";
import { useContent } from "../../i18n/content";
import Breadcrumbs from "../../Components/Seo/Breadcrumbs";

const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
// "15 januari 2024" -> "2024-01-15" (schema.org en Open Graph vragen ISO 8601)
const isoDatum = (d?: string) => {
    const m = /^(\d{1,2}) ([a-z]+) (\d{4})$/.exec((d || "").trim().toLowerCase());
    const maand = m ? MAANDEN.indexOf(m[2]) + 1 : 0;
    return m && maand ? `${m[3]}-${String(maand).padStart(2, "0")}-${m[1].padStart(2, "0")}` : undefined;
};

const imageMap = {
    "villa-vredestein": Villa1,
    "geschiedenis": Villa2,
    "restauratie": Villa3,
    "omgeving": Villa6,
    "carpe-diem-design": Villa7,
    "over-ons": LuchtballonImg,
    "bezoek-inspiratie": Villa9,
    "kamer-huren-driebergen-iva": Villa7,
};

const videoMap: Record<string, string> = {
    "carpe-diem-design": CarpeDiemVideo,
};

const inlineMediaMap: Record<string, { afterParagraph: number; src: string; alt: string }[]> = {
    "carpe-diem-design": [
        { afterParagraph: 2, src: CafeRacer1, alt: "De cafe racer van Maxim, gebouwd van onderdelen uit de hele wereld" },
    ],
};

const Blog = () => {
    const tc = useContent();
    const { slug } = useParams();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const blogs = t("blogs", { returnObjects: true });
    const blog = Array.isArray(blogs) ? blogs.find((b) => b.slug === slug) : null;
    const image = imageMap[slug];

    if (!blog) return <NotFound />;

    const langCode = i18n.language?.split("-")[0] || "nl";
    const canonicalUrl = `https://villavredestein.com/blog/${slug}`;
    const ogImage = image ? `https://villavredestein.com${image}` : `https://villavredestein.com/og-image.jpg`;
    const nlBlogs = t("blogs", { lng: "nl", returnObjects: true });
    const nlBlog = Array.isArray(nlBlogs) ? nlBlogs.find((b) => b.slug === slug) : null;
    const published = isoDatum(nlBlog?.date);
    const video = videoMap[slug] || null;
    const inlineMedia = inlineMediaMap[slug] || [];

    const articleSchema = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": blog.title,
        "description": blog.summary,
        "datePublished": published,
        "inLanguage": langCode,
        "author": { "@type": "Person", "name": "Manon Keeman" },
        "publisher": {
            "@type": "Organization",
            "name": "Villa Vredestein",
            "logo": { "@type": "ImageObject", "url": "https://villavredestein.com/VVLogo.png" }
        },
        "url": canonicalUrl,
        "image": ogImage,
        "mainEntityOfPage": canonicalUrl
    });

    return (
        <main className="blog-page" role="main">
            <Helmet>
                <html lang={langCode} />
                <title>{`${blog.title}, Villa Vredestein`}</title>
                <meta name="description" content={tc(blog.summary)} />
                <link rel="canonical" href={canonicalUrl} />
                <meta property="og:title" content={`${blog.title}, Villa Vredestein`} />
                <meta property="og:description" content={tc(blog.summary)} />
                <meta property="og:image" content={ogImage} />
                <meta property="og:image:alt" content={tc("Villa Vredestein, historische villa uit 1905 in Driebergen-Rijsenburg")} />
                <meta property="og:type" content="article" />
                <meta property="og:url" content={canonicalUrl} />
                {published && <meta property="article:published_time" content={published} />}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={`${blog.title}, Villa Vredestein`} />
                <meta name="twitter:description" content={tc(blog.summary)} />
                <meta name="twitter:image" content={ogImage} />
                <script type="application/ld+json">{articleSchema}</script>
            </Helmet>
            <Breadcrumbs items={[{ name: blog.title, url: canonicalUrl }]} />

            <article className="blog-article">
                <header className="blog-header">
                    <button
                        className="blog-back-btn"
                        onClick={() => navigate(-1)}
                        aria-label={t("about.back")}
                    >
                        {t("about.back")}
                    </button>
                    <h1 className="blog-title">{tc(blog.title)}</h1>
                    <div className="blog-meta">
                        <time dateTime={blog.date}>{t("about.published")} {tc(blog.date)}</time>
                        <span aria-hidden="true"> · </span>
                        <span>{tc(blog.readTime)} {t("about.readTime")}</span>
                    </div>
                </header>

                {video ? (
                    <figure className="blog-hero">
                        <video
                            src={video}
                            className="blog-hero-img"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            poster={image}
                            aria-label={tc(blog.title)}
                        />
                    </figure>
                ) : image ? (
                    <figure className="blog-hero">
                        <img src={image} alt={tc(blog.title)} className="blog-hero-img" loading="lazy" />
                    </figure>
                ) : null}

                <div className="blog-body">
                    {Array.isArray(blog.content) && blog.content.map((paragraph, i) => (
                        <React.Fragment key={i}>
                            <p>{tc(paragraph)}</p>
                            {inlineMedia.filter((m) => m.afterParagraph === i).map((m, j) => (
                                <figure key={j} className="blog-inline-media">
                                    <img src={m.src} alt={tc(m.alt)} loading="lazy" />
                                </figure>
                            ))}
                        </React.Fragment>
                    ))}
                </div>

                <footer className="blog-footer">
                    <nav className="blog-more" aria-label={tc("Meer verhalen")}>
                        <h2>{tc("Meer verhalen")}</h2>
                        <ul>
                            {Array.isArray(blogs) && blogs.filter((b) => b.slug !== slug).map((b) => (
                                <li key={b.slug}>
                                    <Link to={`/blog/${b.slug}`}>{tc(b.title)}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <Button
                        text={t("about.back")}
                        variant="primary"
                        onClick={() => navigate(-1)}
                    />
                </footer>
            </article>
        </main>
    );
};

export default Blog;