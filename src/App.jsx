import React, { Suspense, lazy, useLayoutEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/layout/Footer/Footer";
import ErrorBoundary from "./components/common/ErrorBoundary/ErrorBoundary";
import LoadingFallback from "./components/common/LoadingFallback/LoadingFallback";
import { ROUTES } from "./constants/routes";
import { useDocumentMeta } from "./hooks/useDocumentMeta";
import "./App.css";

// Home is the landing route, so it stays in the main bundle for LCP.
import Home from "./pages/Home/index.jsx";

// Every other page is code-split and loaded on demand.
const DomevPage = lazy(() => import("./pages/DomevPage/index.jsx"));
const SupportPage = lazy(() => import("./pages/SupportPage/index.jsx"));
const DownloadAppPage = lazy(() => import("./pages/DownloadAppPage/index.jsx"));
const UserGuidePage = lazy(() => import("./pages/UserGuidePage/index.jsx"));
const VideoTutorialsPage = lazy(
  () => import("./pages/VideoTutorialsPage/index.jsx")
);
const CommunityForumPage = lazy(
  () => import("./pages/CommunityForumPage/index.jsx")
);
const AboutPage = lazy(() => import("./pages/About/index.jsx"));
const PrivacyPolicyPage = lazy(
  () => import("./pages/PrivacyPolicyPage/index.jsx")
);
const TermsAndConditionsPage = lazy(
  () => import("./pages/TermsAndConditionsPage/index.jsx")
);
const NotFoundPage = lazy(() => import("./pages/NotFound/index.jsx"));

const PAGE_ROUTES = [
  { path: ROUTES.HOME, Component: Home },
  { path: ROUTES.ABOUT, Component: AboutPage },
  { path: ROUTES.DOMEV, Component: DomevPage },
  { path: ROUTES.SUPPORT, Component: SupportPage },
  { path: ROUTES.HELP_USER_GUIDE, Component: UserGuidePage },
  { path: ROUTES.HELP_VIDEO_TUTORIALS, Component: VideoTutorialsPage },
  { path: ROUTES.HELP_COMMUNITY_FORUM, Component: CommunityForumPage },
  { path: ROUTES.DOWNLOAD_APP, Component: DownloadAppPage },
  { path: ROUTES.PRIVACY_POLICY, Component: PrivacyPolicyPage },
  { path: ROUTES.TERMS_AND_CONDITIONS, Component: TermsAndConditionsPage },
  { path: "*", Component: NotFoundPage },
];

// Backwards-compatible redirects for removed routes
const LEGACY_REDIRECTS = ["/ev-solutions", "/products"];
gsap.registerPlugin(ScrollTrigger);

function ScrollManager() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    ScrollTrigger.getAll().forEach((st) => st.kill());
    ScrollTrigger.clearScrollMemory();
    gsap.set("body", { clearProps: "all" });
    gsap.set("html", { clearProps: "all" });

    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    ScrollTrigger.refresh(true);
  }, [pathname]);

  return null;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <ErrorBoundary key={location.pathname}>
      <Suspense fallback={<LoadingFallback />}>
        <Routes location={location}>
          {LEGACY_REDIRECTS.map((path) => (
            <Route
              key={path}
              path={path}
              element={<Navigate to={ROUTES.DOMEV} replace />}
            />
          ))}
          {PAGE_ROUTES.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

function Layout() {
  const { t } = useTranslation();
  useDocumentMeta();

  return (
    <div className="app">
      <a href="#main-content" className="skip-link">
        {t("common.skipToContent")}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollManager />
      <Layout />
    </Router>
  );
}

export default App;
