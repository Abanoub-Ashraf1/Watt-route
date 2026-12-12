import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import AsyncImage from "../../common/AsyncImage/AsyncImage";
import { useScroll } from "../../../hooks/useScroll";
import { useLanguage } from "../../../hooks/useLanguage";
import { NAV_ITEMS, ROUTES } from "../../../constants/routes";
import styles from "./Navbar.module.css";

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const Navbar = () => {
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const scrolled = useScroll(36);

  const translatedNavItems = NAV_ITEMS.map((item) => ({
    ...item,
    translatedName: t(`navbar.${item.translationKey}`),
  }));

  const isItemActive = (path) => {
    if (path === ROUTES.HOME) {
      return location.pathname === ROUTES.HOME;
    }
    if (path === ROUTES.SUPPORT) {
      return (
        location.pathname === ROUTES.SUPPORT ||
        location.pathname.startsWith("/help")
      );
    }
    return location.pathname === path;
  };

  return (
    <header
      className={`${styles.navWrapper} ${scrolled ? styles.wrapperScrolled : ""}`}
    >
      <nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : styles.unscrolled}`}
        aria-label="Primary Navigation"
      >
        <div className={styles.container}>
          {/* Left Group: Logo (Icon + smoothly collapsible Brand Name) + Nav Links */}
          <div className={styles.leftGroup}>
            <Link
              to="/"
              className={styles.logo}
              onClick={scrollToTop}
              aria-label="Watt Route Home"
            >
              <AsyncImage
                src="/images/logo.webp"
                alt="Watt Route Logo"
                className={styles.logoImage}
              />
              <span
                className={`${styles.logoText} ${scrolled ? styles.logoTextHidden : ""}`}
                aria-hidden={scrolled}
              >
                Watt Route
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <ul className={styles.navMenu}>
              {translatedNavItems.map((item) => {
                const active = isItemActive(item.path);
                return (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className={`${styles.navLink} ${active ? styles.active : ""}`}
                      onClick={item.path === ROUTES.HOME ? scrollToTop : undefined}
                    >
                      {item.translatedName}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Group: Language Switcher + CTA + Mobile Menu Toggle */}
          <div className={styles.rightActions}>
            <div
              className={styles.languageSwitcher}
              role="group"
              aria-label="Language Switcher"
            >
              <button
                onClick={() => changeLanguage("en")}
                className={`${styles.langButton} ${
                  currentLanguage === "en" ? styles.active : ""
                }`}
                aria-label="Switch to English"
                title="English"
              >
                EN
              </button>
              <span className={styles.langSeparator} aria-hidden="true">
                /
              </span>
              <button
                onClick={() => changeLanguage("ar")}
                className={`${styles.langButton} ${
                  currentLanguage === "ar" ? styles.active : ""
                }`}
                aria-label="Switch to Arabic"
                title="العربية"
              >
                AR
              </button>
            </div>

            <Link to={ROUTES.DOWNLOAD_APP} className={styles.ctaButton}>
              <span>{t("navbar.downloadApp")}</span>
            </Link>

            <button
              className={styles.menuToggle}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span
                className={`${styles.burger} ${menuOpen ? styles.open : ""}`}
              ></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {translatedNavItems.map((item) => {
              const active = isItemActive(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`${styles.mobileNavLink} ${active ? styles.mobileActive : ""}`}
                  onClick={() => {
                    setMenuOpen(false);
                    if (item.path === ROUTES.HOME) scrollToTop();
                  }}
                >
                  {item.translatedName}
                </Link>
              );
            })}

            <Link
              to={ROUTES.DOWNLOAD_APP}
              className={styles.mobileCtaButton}
              onClick={() => setMenuOpen(false)}
            >
              {t("navbar.downloadApp")}
            </Link>

            <div className={styles.mobileLangSwitcher}>
              <button
                onClick={() => {
                  changeLanguage("en");
                  setMenuOpen(false);
                }}
                className={`${styles.mobileLangButton} ${
                  currentLanguage === "en" ? styles.active : ""
                }`}
              >
                English (EN)
              </button>
              <button
                onClick={() => {
                  changeLanguage("ar");
                  setMenuOpen(false);
                }}
                className={`${styles.mobileLangButton} ${
                  currentLanguage === "ar" ? styles.active : ""
                }`}
              >
                العربية (AR)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
