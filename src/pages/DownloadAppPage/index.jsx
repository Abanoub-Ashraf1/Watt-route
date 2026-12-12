import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import styles from "./DownloadAppPage.module.css";

const DownloadAppPage = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.page}>
      {/* Background Futuristic Monoline Illustration & Scrim */}
      <div className={styles.bgWrapper}>
        <img
          src="/images/Futuristic%20Monoline%20Illustration.jpeg"
          alt=""
          aria-hidden="true"
          className={styles.bgImage}
          fetchPriority="high"
          decoding="sync"
          loading="eager"
          width="2720"
          height="1530"
        />
        <div className={styles.bgOverlay} />
      </div>

      {/* Content */}
      <div className={styles.contentContainer}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          {/* DOMEv White Logo on Dark Glass Card */}
          <motion.div
            className={styles.logoWrapper}
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/images/domev-logo remove.png"
              alt="DOMEv Logo"
              className={styles.logo}
            />
          </motion.div>

          {/* Coming Soon heading */}
          <motion.h1
            className={styles.comingSoonTitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
          >
            {t("downloadAppPage.comingSoonTitle", "Coming Soon")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className={styles.comingSoonText}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.6 }}
          >
            {t(
              "downloadAppPage.comingSoonText",
              "We're putting the finishing touches on something amazing. The DOMEv app is launching soon — stay tuned."
            )}
          </motion.p>

          <motion.a
            href="https://forms.gle/XZUDvYsu9Kk9NmeY6"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.registerInterestCta}
            id="domev-register-interest-btn"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.46, duration: 0.55 }}
          >
            <span className={styles.ctaButtonInner}>
              {t("products.ctaButton", "Register Your Interest")}
            </span>
          </motion.a>

          <motion.div
            className={styles.divider}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.54, duration: 0.5 }}
          />

          <motion.div
            className={styles.storeButtons}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.64, duration: 0.55 }}
          >
            <div className={styles.storeButtonWrapper}>
              <img
                src="/images/app-store.webp"
                alt="App Store"
                className={styles.storeImage}
              />
              <span className={styles.storeComingTag}>
                {t("downloadAppPage.soon", "Soon")}
              </span>
            </div>
            <div className={styles.storeButtonWrapper}>
              <img
                src="/images/google-play.webp"
                alt="Google Play"
                className={styles.storeImage}
              />
              <span className={styles.storeComingTag}>
                {t("downloadAppPage.soon", "Soon")}
              </span>
            </div>
          </motion.div>

          <motion.div
            className={styles.homeAction}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.74, duration: 0.55 }}
          >
            <Link
              to="/"
              className={styles.homeButton}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              {t("downloadAppPage.returnHome", "Return to Home")}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default DownloadAppPage;
