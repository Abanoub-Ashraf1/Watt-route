import { motion } from "framer-motion";
import styles from "./LineArtDecor.module.css";

/**
 * MonolineCircuitDivider
 * Futuristic monoline circuit trace with glowing circular telemetry nodes
 * matching the aesthetic of Futuristic Monoline Illustration.jpeg.
 */
export const MonolineCircuitDivider = ({
  theme = "dark",
  className = "",
}) => {
  const isDark = theme === "dark";
  const strokeMain = isDark ? "#38c6f4" : "#1e4552";
  const strokeAccent = isDark ? "#6ab87a" : "#569166";
  const bgClass = isDark ? styles.darkBg : styles.lightBg;

  return (
    <div
      className={`${styles.dividerContainer} ${bgClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.dividerSvg}
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 28 H 470 L 496 14 H 676 L 700 28 H 740 L 764 42 H 944 L 970 28 H 1440"
          stroke={strokeMain}
          strokeOpacity={isDark ? "0.42" : "0.24"}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <circle
          cx="496"
          cy="14"
          r="3.5"
          fill={isDark ? "#03070a" : "#f7f9f8"}
          stroke={strokeAccent}
          strokeWidth="1.5"
        />
        <circle
          cx="720"
          cy="28"
          r="5"
          fill={isDark ? "#03070a" : "#f7f9f8"}
          stroke={strokeMain}
          strokeWidth="1.5"
        />
        <circle cx="720" cy="28" r="2" fill={strokeAccent} />
        <circle
          cx="944"
          cy="42"
          r="3.5"
          fill={isDark ? "#03070a" : "#f7f9f8"}
          stroke={strokeAccent}
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

/**
 * DarkToLightTransition
 * Architectural futuristic monoline transition bridge moving seamlessly
 * from the dark blueprint sections into the clean light Technical Specifications section.
 */
export const DarkToLightTransition = ({ className = "" }) => (
  <div
    className={`${styles.transitionBridge} ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.bridgeSvg}
      preserveAspectRatio="none"
    >
      {/* Top dark obsidian fill */}
      <rect width="1440" height="88" fill="#060e13" />
      {/* Clean light rising architectural platform */}
      <path
        d="M0 88 V 52 H 340 L 388 18 H 1052 L 1100 52 H 1440 V 88 Z"
        fill="#f7f9f8"
      />
      {/* Crisp futuristic monoline glowing trace along the geometric seam */}
      <path
        d="M0 52 H 340 L 388 18 H 1052 L 1100 52 H 1440"
        stroke="url(#bridgeStroke)"
        strokeWidth="1.5"
      />
      <circle cx="388" cy="18" r="3.5" fill="#060e13" stroke="#38c6f4" strokeWidth="1.5" />
      <circle cx="1052" cy="18" r="3.5" fill="#060e13" stroke="#6ab87a" strokeWidth="1.5" />
      <defs>
        <linearGradient id="bridgeStroke" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38c6f4" stopOpacity="0.15" />
          <stop offset="30%" stopColor="#38c6f4" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#6ab87a" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#38c6f4" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#38c6f4" stopOpacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

/**
 * MonolineGridHorizon
 * Minimal futuristic wireframe EV grid horizon accent for the Footer.
 */
export const MonolineGridHorizon = ({ className = "" }) => (
  <svg
    viewBox="0 0 1440 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${styles.horizonSvg} ${className}`}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M0 44 H 520 L 552 22 H 640 L 664 44 H 776 L 800 22 H 888 L 920 44 H 1440"
      stroke="rgba(56, 198, 244, 0.35)"
      strokeWidth="1.25"
    />
    <circle cx="552" cy="22" r="3" fill="#050c10" stroke="#38c6f4" strokeWidth="1.5" />
    <circle cx="720" cy="44" r="4" fill="#050c10" stroke="#6ab87a" strokeWidth="1.5" />
    <circle cx="888" cy="22" r="3" fill="#050c10" stroke="#38c6f4" strokeWidth="1.5" />
  </svg>
);
