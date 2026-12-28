import { forwardRef, useCallback } from "react";
import {
    Link as RouterLink,
    NavLink as RouterNavLink,
    useNavigate as useRouterNavigate,
    useLocation,
    type LinkProps,
    type NavLinkProps,
    type NavigateOptions,
    type To,
} from "react-router-dom";
import { langFromPath, localizePath } from "../../Helpers/lang";

// Taalbewuste varianten van Link, NavLink en useNavigate: interne paden
// ("/contact") krijgen automatisch de taalprefix van de pagina waar je op zit
// ("/en/contact"). Alle pagina's importeren deze i.p.v. react-router-dom.

export function useLang() {
    const { pathname } = useLocation();
    return langFromPath(pathname);
}

function lokaal(to: To, lang: string): To {
    if (typeof to === "string") return localizePath(to, lang);
    if (to.pathname) return { ...to, pathname: localizePath(to.pathname, lang) };
    return to;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(props, ref) {
    const lang = useLang();
    return <RouterLink ref={ref} {...props} to={lokaal(props.to, lang)} />;
});

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink(props, ref) {
    const lang = useLang();
    return <RouterNavLink ref={ref} {...props} to={lokaal(props.to, lang)} />;
});

export function useNavigate() {
    const navigate = useRouterNavigate();
    const lang = useLang();
    return useCallback(
        (to: To | number, options?: NavigateOptions) => {
            if (typeof to === "number") navigate(to);
            else navigate(lokaal(to, lang), options);
        },
        [navigate, lang]
    );
}
