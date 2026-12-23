import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Meridian dual-thread hero ribbon (Royal Blue primary + delicate Antique Gold echo).
 * Stays cleanly below the header edge inside the hero card so it never crosses nav tabs.
 */
export function HeroRibbon() {
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 120, damping: 24, mass: 0.4 });
  const driftY = useTransform(smoothScrollY, [0, 700], [0, 18]);

  // Starts strictly at y=-4 (clipped flush under the top edge of the hero card, well below header),
  // curls a refined loop inside the bright sunlit living-room wall left of the sofa,
  // and tucks cleanly behind the bottom quick-select bar!
  const bluePath = [
    'M 612 -4',
    'C 620 42 648 76 680 70',
    'C 708 64 704 28 672 34',
    'C 634 42 586 102 592 184',
    'C 598 258 622 318 612 390',
    'C 602 458 532 492 436 508',
    'C 320 526 218 532 122 548',
  ].join(' ');

  const goldPath = [
    'M 620 -4',
    'C 628 44 656 80 688 74',
    'C 716 68 712 34 680 40',
    'C 642 48 596 108 601 190',
    'C 606 264 630 322 620 394',
    'C 610 464 540 500 446 516',
  ].join(' ');

  return (
    <motion.svg
      viewBox="0 0 1280 596"
      fill="none"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      style={{ y: driftY }}
      className="pointer-events-none absolute inset-0 z-[12] hidden h-full w-full lg:block"
    >
      <motion.path
        d={goldPath}
        stroke="#C69E52"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.65"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d={bluePath}
        stroke="#1D63B8"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.svg>
  );
}

/**
 * Scroll-linked sky-blue & subtle gold meridian curve framing meridian-guidance.jpg
 * (sweeps across upper window/wall and along the marble island front — zero faces crossed).
 */
export function GuidanceRibbon() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 95%', 'center 52%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const ribbonPath = [
    'M -18 92',
    'C 58 68 122 52 174 62',
    'C 214 70 218 28 184 22',
    'C 148 16 144 68 206 76',
    'C 298 88 418 46 538 78',
  ].join(' ');

  return (
    <div ref={wrapperRef} className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[14px]">
      <svg
        viewBox="0 0 520 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="h-full w-full"
      >
        <motion.path
          d={ribbonPath}
          stroke="#D2AE66"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.85"
          transform="translate(0, 7)"
          style={{ pathLength: smoothProgress }}
        />
        <motion.path
          d={ribbonPath}
          stroke="#64B5F6"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: smoothProgress }}
        />
      </svg>
    </div>
  );
}

/**
 * Scroll-linked sweeping meridian curve across the open golden meadow on the right side
 * of meridian-closing.jpg — keeping the strolling family completely unobstructed.
 */
export function ClosingRibbon() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 95%', 'center 52%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const ribbonPath = [
    'M 544 176',
    'C 464 188 414 236 376 286',
    'C 346 326 392 344 416 308',
    'C 442 268 386 246 326 292',
    'C 276 330 294 418 338 542',
  ].join(' ');

  return (
    <div ref={wrapperRef} className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[14px]">
      <svg
        viewBox="0 0 520 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="h-full w-full"
      >
        <motion.path
          d={ribbonPath}
          stroke="#C69E52"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.8"
          transform="translate(-6, 6)"
          style={{ pathLength: smoothProgress }}
        />
        <motion.path
          d={ribbonPath}
          stroke="#1D63B8"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: smoothProgress }}
        />
      </svg>
    </div>
  );
}
