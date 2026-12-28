import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { Helmet as RHelmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { ALL_LANGS, DEFAULT_LANG, absoluteUrl, langFromPath, localizeUrl, stripLang } from "../../Helpers/lang";

// Drop-in vervanger voor Helmet. De pagina's schrijven hun canonical en
// og:url met de Nederlandse URL; hier wordt dat de URL van de taal waarin de
// pagina nu staat, en komen de hreflang-verwijzingen naar alle taalversies
// erbij. Zo verwijst elke taalversie naar zichzelf en naar de andere.
// Pagina's zonder canonical (bv. de 404) krijgen geen hreflang.

type Props = { children?: ReactNode } & Record<string, unknown>;

export function Helmet({ children, ...rest }: Props) {
    const { pathname } = useLocation();
    const lang = langFromPath(pathname);
    const basePath = stripLang(pathname);
    let heeftCanonical = false;

    const kinderen = Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<Record<string, string>>;
        if (el.type === "link" && el.props.rel === "canonical") {
            heeftCanonical = true;
            return cloneElement(el, { href: localizeUrl(el.props.href, lang) });
        }
        if (el.type === "meta" && el.props.property === "og:url") {
            return cloneElement(el, { content: localizeUrl(el.props.content, lang) });
        }
        return child;
    });

    const alternates = heeftCanonical
        ? [
              ...ALL_LANGS.map((l) => (
                  <link key={`hl-${l}`} rel="alternate" hrefLang={l} href={absoluteUrl(basePath, l)} />
              )),
              <link key="hl-x" rel="alternate" hrefLang="x-default" href={absoluteUrl(basePath, DEFAULT_LANG)} />,
          ]
        : null;

    return (
        <RHelmet {...rest}>
            {kinderen}
            {alternates}
        </RHelmet>
    );
}
