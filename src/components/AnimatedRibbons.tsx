import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Meridian dual-thread hero ribbon (Royal Blue primary + delicate Antique Gold echo).
 * Sweeps cleanly across the top header boundary and the seam between the left copy
 * column and right living-room photo — keeping all faces completely unobstructed.
 */
export function HeroRibbon() {
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 120, damping: 24, mass: 0.4 });
  const driftY = useTransform(smoothScrollY, [0, 700], [0, 24]);
  const topOverlayOpacity = useTransform(scrollY, [0, 44], [1, 0]);

  // Sweeps from above header (x=545, y=-90) -> graceful meridian loop straddling the split seam
  // -> curves down through empty sunlit window/wall left of sofa (x=580..625, y=140..360)
  // -> flows along the bottom cream rug behind the floating bar!
  const bluePath = [
    'M 548 -90',
    'C 582 -26 626 14 668 10',
    'C 708 6 704 -32 666 -26',
    'C 626 -20 578 52 586 142',
    'C 594 226 622 292 612 372',
    'C 602 448 532 486 436 502',
    'C 320 520 218 526 122 544',
  ].join(' ');

  const goldPath = [
    'M 556 -90',
    'C 590 -24 634 18 676 14',
    'C 716 10 712 -24 674 -18',
    'C 634 -12 588 60 595 148',
    'C 602 232 630 296 620 376',
    'C 610 456 540 494 446 510',
  ].join(' ');

  return (
    <>
      <motion.svg
        viewBox="0 -84 1280 680"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        style={{ y: driftY }}
        className="pointer-events-none absolute inset-x-0 -top-[84px] z-[15] hidden h-[calc(100%+84px)] w-full overflow-visible lg:block"
      >
        <motion.path
          d={goldPath}
          stroke="#C69E52"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.65"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={bluePath}
          stroke="#1D63B8"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.svg>

      {/* Upper clipped layer crossing header boundary at scrollY=0, fading on scroll */}
      <motion.svg
        viewBox="0 -84 1280 680"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        style={{
          y: driftY,
          opacity: topOverlayOpacity,
          clipPath: 'inset(0 0 calc(100% - 84px) 0)',
        }}
        className="pointer-events-none absolute inset-x-0 -top-[84px] z-[42] hidden h-[calc(100%+84px)] w-full overflow-visible lg:block"
      >
        <motion.path
          d={goldPath}
          stroke="#C69E52"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.65"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={bluePath}
          stroke="#1D63B8"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.svg>
    </>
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
