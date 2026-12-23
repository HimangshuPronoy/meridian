import { motion } from 'framer-motion';
import lockupNavy from '../assets/meridian-lockup-navy.png';
import lockupWhite from '../assets/meridian-lockup-white.png';
import markNavy from '../assets/meridian-mark-navy.png';
import markWhite from '../assets/meridian-mark-white.png';

/**
 * Official cleaned Meridian Coverage Group horizontal lockup (transparent PNG).
 */
export function MeridianLogo({
  compact = false,
  header = false,
  light = false,
}: {
  compact?: boolean;
  header?: boolean;
  light?: boolean;
}) {
  const sizeClass = header
    ? 'h-[44px] sm:h-[52px] lg:h-[58px]'
    : compact
    ? 'h-[40px] sm:h-[46px]'
    : 'h-[48px] sm:h-[52px]';

  return (
    <img
      src={light ? lockupWhite : lockupNavy}
      alt="Meridian Coverage Group"
      className={`block w-auto select-none ${sizeClass}`}
      draggable={false}
    />
  );
}

/**
 * Official cleaned Meridian Coverage Group compass-M emblem (transparent PNG).
 */
export function MeridianMark({
  light = false,
  className = 'h-12 w-12',
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <img
      src={light ? markWhite : markNavy}
      alt="Meridian Coverage Group mark"
      className={`block select-none object-contain ${className}`}
      draggable={false}
    />
  );
}

/**
 * Refined single-arc meridian underline echoing the compass logo's longitude line.
 */
export function MeridianArc({
  delay = 0.45,
  inView = true,
  tone = 'gold',
  className = '',
}: {
  delay?: number;
  inView?: boolean;
  tone?: 'gold' | 'blue' | 'light-gold';
  className?: string;
}) {
  const stroke =
    tone === 'blue' ? '#1D63B8' : tone === 'light-gold' ? '#DEC07C' : '#C69E52';

  return (
    <svg
      viewBox="0 0 180 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      <motion.path
        d="M2 9.5C56 2.5 124 2.5 178 9"
        stroke={stroke}
        strokeWidth="2.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : undefined}
        whileInView={!inView ? { pathLength: 1, opacity: 1 } : undefined}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          pathLength: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.2, delay },
        }}
      />
    </svg>
  );
}

/**
 * Crisp static vector icons for all 3 How It Works steps (zero scroll stutter,
 * every graphic immediately visible including Step 3).
 */
export function ProcessStepIcon({
  icon,
}: {
  icon: 'questions' | 'review' | 'enroll';
}) {
  if (icon === 'questions') {
    return (
      <svg viewBox="0 0 72 64" fill="none" className="h-[52px] w-[58px]" aria-hidden="true">
        <rect
          x="14"
          y="9"
          width="38"
          height="46"
          rx="6"
          fill="#FFFFFF"
          stroke="#1D63B8"
          strokeWidth="2.4"
        />
        <path d="M23 22H43M23 31H43M23 40H35" stroke="#1D63B8" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="52" cy="14" r="6" fill="#C69E52" />
        <path d="M49.5 14L51.3 15.8L54.8 12.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (icon === 'review') {
    return (
      <svg viewBox="0 0 72 64" fill="none" className="h-[52px] w-[58px]" aria-hidden="true">
        <circle cx="31" cy="21" r="9.5" fill="#FFFFFF" stroke="#1D63B8" strokeWidth="2.4" />
        <path
          d="M14 52C15.5 40.5 22.5 34.5 31 34.5C39.5 34.5 46.5 40.5 48 52"
          fill="#FFFFFF"
          stroke="#1D63B8"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="51" cy="40" r="10.5" fill="#EEF5FC" stroke="#C69E52" strokeWidth="2.4" />
        <path
          d="M46.5 40L49.8 43.2L55.8 36.8"
          stroke="#0F325C"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 80 64" fill="none" className="h-[52px] w-[66px]" aria-hidden="true">
      {/* Back speech bubble */}
      <path
        d="M32 22C32 15.4 39.2 10 48 10C56.8 10 64 15.4 64 22C64 28.6 56.8 34 48 34C46.3 34 44.6 33.8 43 33.4L36 37L37.4 31.2C34 28.9 32 25.6 32 22Z"
        fill="#FFFFFF"
        stroke="#C69E52"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Front speech bubble */}
      <path
        d="M12 31C12 24.4 19.6 19 29 19C38.4 19 46 24.4 46 31C46 37.6 38.4 43 29 43C27 43 25 42.7 23.2 42.3L15.5 47L17.2 40.3C14 37.9 12 34.6 12 31Z"
        fill="#FFFFFF"
        stroke="#1D63B8"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="31" r="1.9" fill="#1D63B8" />
      <circle cx="29" cy="31" r="1.9" fill="#1D63B8" />
      <circle cx="35.5" cy="31" r="1.9" fill="#1D63B8" />
      {/* Tiny phone-check badge */}
      <circle cx="62" cy="44" r="9.5" fill="#0F325C" />
      <path
        d="M58 44L60.8 46.8L66.3 41.2"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
