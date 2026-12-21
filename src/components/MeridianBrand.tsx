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
  light = false,
}: {
  compact?: boolean;
  light?: boolean;
}) {
  return (
    <img
      src={light ? lockupWhite : lockupNavy}
      alt="Meridian Coverage Group"
      className={`block w-auto select-none ${
        compact ? 'h-[40px] sm:h-[44px]' : 'h-[44px] sm:h-[48px]'
      }`}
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
 * Used sparingly on hero & closing focal phrases so it reads distinctly Meridian.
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
 * Animated continuous single-line blue ribbon icons for the 3-step How It Works flow.
 */
export function ProcessStepIcon({
  icon,
  index,
}: {
  icon: 'questions' | 'review' | 'enroll';
  index: number;
}) {
  const delay = 0.12 + index * 0.15;
  const strokeTransition = {
    pathLength: { duration: 1.0, delay, ease: [0.22, 1, 0.36, 1] as const },
    opacity: { duration: 0.25, delay },
  };

  if (icon === 'questions') {
    return (
      <svg viewBox="0 0 92 84" fill="none" className="w-[74px] h-[68px]" aria-hidden="true">
        <motion.path
          d="M22 66V18C22 14.7 24.7 12 28 12H62C65.3 12 68 14.7 68 18V54C68 57.3 65.3 60 62 60H32L22 68ZM33 27H57M33 38H52M33 49H44C49 49 52 52 56 46C59.2 41.2 66 43 68 47"
          stroke="#1D63B8"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={strokeTransition}
        />
        <motion.circle
          cx="68"
          cy="14"
          r="3.2"
          fill="#C69E52"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, delay: delay + 0.55 }}
        />
      </svg>
    );
  }

  if (icon === 'review') {
    return (
      <svg viewBox="0 0 92 84" fill="none" className="w-[74px] h-[68px]" aria-hidden="true">
        <motion.path
          d="M46 13C37.2 13 30 20 30 28.8C30 37.5 37.2 44.6 46 44.6C54.8 44.6 62 37.5 62 28.8C62 20 54.8 13 46 13ZM18 71C19.8 56.2 31.4 46.8 46 46.8C60.6 46.8 72.2 56.2 74 71M56 59L61 64L72 52"
          stroke="#1D63B8"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={strokeTransition}
        />
        <motion.circle
          cx="72"
          cy="52"
          r="3.2"
          fill="#C69E52"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, delay: delay + 0.55 }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 98 84" fill="none" className="w-[82px] h-[68px]" aria-hidden="true">
      <motion.path
        d="M36 16C20 16 10 25 10 36.5C10 43.2 13.8 49.2 20 53L18.5 64L30.2 57.2C32 57.5 34 57.6 36 57.6C52 57.6 62 48.6 62 36.8C62 25 52 16 36 16ZM42 36.8C42 47.6 51.5 55.6 65.2 55.6C67 55.6 68.8 55.4 70.5 55.1L81.5 62L79.8 51.4C85 48 88 42.8 88 36.8C88 26.2 78.2 18.2 64.8 18.2C51.4 18.2 42 26.2 42 36.8Z"
        stroke="#1D63B8"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={strokeTransition}
      />
      <motion.circle
        cx="84"
        cy="20"
        r="3.2"
        fill="#C69E52"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.35, delay: delay + 0.55 }}
      />
    </svg>
  );
}
