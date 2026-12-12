import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ROUTES } from "../constants/routes";

export const SITE_URL = "https://wattrouteapp.com";
const SITE_NAME = "Watt Route";
const DEFAULT_DESCRIPTION =
  "Watt Route - Smart charging that empowers movement. Your intelligent companion for electric vehicle charging and navigation.";

// Per-route metadata (English; the site content language is user-selectable at runtime).
const ROUTE_META = {
  [ROUTES.HOME]: { title: `${SITE_NAME} - Smart EV Charging Solutions` },
  [ROUTES.ABOUT]: { title: `About | ${SITE_NAME}` },
  [ROUTES.DOMEV]: { title: `DOMEv | ${SITE_NAME}` },
  [ROUTES.SUPPORT]: { title: `Support | ${SITE_NAME}` },
  [ROUTES.HELP_USER_GUIDE]: { title: `User Guide | ${SITE_NAME}` },
  [ROUTES.HELP_VIDEO_TUTORIALS]: { title: `Video Tutorials | ${SITE_NAME}` },
  [ROUTES.HELP_COMMUNITY_FORUM]: { title: `Community Forum | ${SITE_NAME}` },
  [ROUTES.DOWNLOAD_APP]: { title: `Download the App | ${SITE_NAME}` },
  [ROUTES.PRIVACY_POLICY]: { title: `Privacy Policy | ${SITE_NAME}` },
  [ROUTES.TERMS_AND_CONDITIONS]: {
    title: `Terms and Conditions | ${SITE_NAME}`,
  },
};

const NOT_FOUND_META = { title: `Page not found | ${SITE_NAME}`, noindex: true };

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/**
 * Keeps <title>, description, canonical, OG/Twitter and robots tags in sync
 * with the current route (SPA without a head manager).
 */
export const useDocumentMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized =
      pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const meta = ROUTE_META[normalized] || NOT_FOUND_META;
    const url = `${SITE_URL}${normalized === "/" ? "/" : normalized}`;

    document.title = meta.title;
    setMeta('meta[name="description"]', "content", DEFAULT_DESCRIPTION);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[name="twitter:title"]', "content", meta.title);

    if (!meta.noindex) {
      setMeta('meta[property="og:url"]', "content", url);
      setMeta('link[rel="canonical"]', "href", url);
    }

    let robots = document.head.querySelector('meta[name="robots"]');
    if (meta.noindex) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.setAttribute("name", "robots");
        document.head.appendChild(robots);
      }
      robots.setAttribute("content", "noindex, follow");
    } else if (robots) {
      robots.remove();
    }
  }, [pathname]);
};
