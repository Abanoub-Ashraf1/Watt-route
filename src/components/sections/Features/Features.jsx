import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTES } from "../../../constants/routes";
import styles from "./Features.module.css";

// Precision Futuristic Monoline SVG Icons (1.6px uniform stroke)
const IconCharging = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.cardIcon}
    aria-hidden="true"
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const IconPayment = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.cardIcon}
    aria-hidden="true"
  >
    <rect x="2" y="5" width="20" height="14" rx="2.5" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <line x1="6.5" y1="15" x2="9.5" y2="15" />
    <circle cx="17" cy="15" r="1.25" />
  </svg>
);

const IconRealTime = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.cardIcon}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9.5" />
    <polyline points="12 7 12 12 15.5 14" />
    <path d="M18.5 3.5L21 6l-2.5 2.5" />
  </svg>
);

const IconSupport = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.cardIcon}
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const IconReliable = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.cardIcon}
    aria-hidden="true"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const IconMobileApp = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.cardIcon}
    aria-hidden="true"
  >
    <rect x="5" y="2" width="14" height="20" rx="3" />
    <line x1="9.5" y1="6" x2="14.5" y2="6" />
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.4" />
  </svg>
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.featureCheckIcon}
    aria-hidden="true"
  >
    <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.ctaArrow}
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

const iconMap = {
  "smart-charging": IconCharging,
  "unified-payment": IconPayment,
  "real-time-status": IconRealTime,
  "support-24": IconSupport,
  "reliable": IconReliable,
  "mobile-app": IconMobileApp,
};

// Staggered reveal animations
const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const leftColumnVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const Features = () => {
  const { t } = useTranslation();

  const cards = t("features.cards", { returnObjects: true }) || [];

  return (
    <section
      className={styles.section}
      id="features"
      aria-label={t("features.title", "Technical Specifications")}
    >
      <div className={styles.bgGrid} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.layoutGrid}>
          {/* LEFT COLUMN: Large Heading, Supporting Description & CTA */}
          <motion.div
            className={styles.leftColumn}
            variants={leftColumnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              {t("features.eyebrow", "System Architecture")}
            </span>

            <h2 className={styles.heading}>
              {t("features.title", "Technical Specifications")}
            </h2>

            <p className={styles.description}>
              {t(
                "features.subtitle",
                "Engineered to unify Egypt's EV charging infrastructure into one intelligent, reliable, and high-speed platform — built for every driver and every route."
              )}
            </p>

            {/* Primary CTA */}
            <div className={styles.ctaRow}>
              <Link to={ROUTES.DOMEV} className={styles.ctaButton}>
                <span>{t("features.cta", "Explore DOMEv Platform")}</span>
                <ArrowIcon />
              </Link>
            </div>

            {/* Subtle Monoline Technical Schematic Accent */}
            <div className={styles.specLineMeta} aria-hidden="true">
              <span className={styles.specNode} />
              <span className={styles.specRule} />
              <span className={styles.specTag}>OCPP 2.0.1 • CCS2 • 160KW DC</span>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Staggered Grid of Feature Cards */}
          <motion.div
            className={styles.cardsGrid}
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
          >
            {Array.isArray(cards) &&
              cards.map((card, index) => {
                const IconComponent = iconMap[card.id] || IconCharging;
                const featureItems = Array.isArray(card.features)
                  ? card.features
                  : [];

                return (
                  <motion.article
                    key={card.id || index}
                    className={styles.featureCard}
                    variants={cardVariants}
                  >
                    <div className={styles.cardTopRow}>
                      <div className={styles.cardIconWrapper}>
                        <IconComponent />
                      </div>
                      <span className={styles.cardIndex}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className={styles.cardTitle}>{card.title}</h3>
                    <p className={styles.cardDesc}>{card.desc}</p>

                    {featureItems.length > 0 && (
                      <ul className={styles.cardFeatureList}>
                        {featureItems.map((item, idx) => (
                          <li key={idx} className={styles.cardFeatureItem}>
                            <span className={styles.featureCheckWrap}>
                              <CheckIcon />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.article>
                );
              })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;
