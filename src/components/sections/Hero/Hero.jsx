import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import gsap from "gsap";
import { ROUTES } from "../../../constants/routes";
import styles from "./Hero.module.css";

const DownloadIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.arrowIcon}
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

const Hero = () => {
  const { t } = useTranslation();

  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const subheadlineRef = useRef(null);
  const ctaRowRef = useRef(null);
  const trustFooterRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      const elements = [
        badgeRef.current,
        title1Ref.current,
        title2Ref.current,
        subheadlineRef.current,
        ctaRowRef.current,
        trustFooterRef.current,
      ].filter(Boolean);

      tl.from(elements, {
        opacity: 0,
        y: 26,
        duration: 0.7,
        stagger: 0.08,
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.heroSection}
      aria-label="Hero Section"
    >
      {/* Full-bleed Futuristic Monoline Illustration Background */}
      <div className={styles.heroBgArt} aria-hidden="true" />
      {/* Atmospheric readability scrim preserving the monoline illustration */}
      <div className={styles.heroScrim} aria-hidden="true" />
      {/* Subtle geometric corner HUD framing lines */}
      <div className={styles.heroHudLines} aria-hidden="true" />

      {/* Hero Body */}
      <div className={styles.heroBody}>
        <div className={styles.heroLeft}>
          {/* Monoline Eyebrow Status Badge */}
          <div ref={badgeRef} className={styles.statusBadge}>
            <span className={styles.pulseDot} aria-hidden="true" />
            <span>{t("products.badge")}</span>
          </div>

          {/* Bold Futuristic Monoline Headline */}
          <h1 className={styles.headline}>
            <span ref={title1Ref} className={styles.headlineLine1}>
              {t("hero.redesignHeadline1")}
            </span>
            <span ref={title2Ref} className={styles.headlineLine2}>
              {t("hero.redesignHeadline2")}
            </span>
          </h1>

          {/* Supporting Paragraph */}
          <p ref={subheadlineRef} className={styles.subheadline}>
            {t("hero.redesignSubtext")}
          </p>

          {/* Action Buttons Row */}
          <div ref={ctaRowRef} className={styles.ctaRow}>
            <Link to={ROUTES.DOMEV} className={styles.primaryCta}>
              <span>{t("hero.exploreDomev")}</span>
              <ArrowRightIcon />
            </Link>

            <Link to={ROUTES.DOWNLOAD_APP} className={styles.secondaryCta}>
              <DownloadIcon />
              <span>{t("navbar.downloadApp")}</span>
            </Link>
          </div>

          {/* Global Goals Trust Marks */}
          <div ref={trustFooterRef} className={styles.trustFooter}>
            <span className={styles.trustLabel}>
              {t("hero.globalGoalsHeading")}
            </span>
            <div className={styles.trustLogos}>
              <div className={styles.trustItem}>
                <img
                  src="/images/Global Goals/Egypt Vision 2030.png"
                  alt="Egypt Vision 2030"
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
                />
                <span>Egypt Vision 2030</span>
              </div>
              <div className={styles.trustItem}>
                <img
                  src="/images/Global Goals/Goal-07.png"
                  alt="UN SDG 7"
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
                />
                <span>UN SDG 7</span>
              </div>
              <div className={styles.trustItem}>
                <img
                  src="/images/Global Goals/SDG 13.png"
                  alt="UN SDG 13"
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
                />
                <span>UN SDG 13</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
