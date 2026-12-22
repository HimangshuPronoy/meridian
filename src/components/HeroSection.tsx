import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, HeartHandshake, Smile, Layers } from 'lucide-react';
import heroImg from '../assets/meridian-hero.jpg';
import { MeridianArc } from './MeridianBrand';
import { HeroRibbon } from './AnimatedRibbons';
import type { CoverageInterest } from '../data/siteData';

const QUICK_OPTIONS: {
  id: CoverageInterest;
  label: string;
  Icon: typeof ShieldCheck;
}[] = [
  { id: 'aca-health', label: 'Health Insurance', Icon: ShieldCheck },
  { id: 'private-health', label: 'Private Health', Icon: HeartHandshake },
  { id: 'life', label: 'Life Coverage', Icon: Layers },
  { id: 'dental-vision', label: 'Dental & Vision', Icon: Smile },
];

interface HeroSectionProps {
  onSelectInterest: (interest?: CoverageInterest) => void;
  onSeeHowItWorks: () => void;
}

export function HeroSection({ onSelectInterest, onSeeHowItWorks }: HeroSectionProps) {
  return (
    <section
      id="coverage"
      className="relative mx-auto max-w-[1360px] px-3.5 sm:px-8 lg:px-10 pt-2 sm:pt-3 pb-3 sm:pb-4 scroll-mt-24"
    >
      <div className="relative">
        {/* Desktop dual blue + antique-gold meridian ribbon straddling header & split hero */}
        <HeroRibbon />

        {/* Asymmetric editorial hero card */}
        <div className="relative overflow-hidden rounded-[18px] sm:rounded-[20px] border border-[#DCE6F2] bg-[#F4F7FB]">
          {/* Subtle animated meridian accent curve on mobile/tablet */}
          <svg
            viewBox="0 0 420 26"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[16px] w-full lg:hidden"
          >
            <motion.path
              d="M-10 4 C 95 22, 210 -4, 315 14 C 365 22, 400 10, 430 4"
              stroke="#C69E52"
              strokeWidth="1.6"
              strokeOpacity="0.65"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M-10 2 C 95 19, 210 -7, 315 11 C 365 19, 400 7, 430 1"
              stroke="#1D63B8"
              strokeWidth="3.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left copy column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 px-5 pt-6 pb-4 sm:px-9 sm:pt-9 sm:pb-6 lg:col-span-5 lg:py-14 lg:pr-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5D4AF] bg-[#FBF6EB] px-3 py-1 text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#8A6520]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C69E52]" />
                Independent Brokerage
              </span>

              <h1 className="mt-3.5 sm:mt-5 editorial-serif text-[32px] min-[390px]:text-[36px] sm:text-[48px] xl:text-[58px] font-normal leading-[1.06] text-[#0F2D54]">
                Clear coverage for{' '}
                <span className="relative inline-block italic text-[#1D63B8] pr-1">
                  every chapter
                  <MeridianArc
                    tone="gold"
                    delay={0.4}
                    className="absolute -bottom-1 left-0 w-full h-[9px] sm:h-[10px]"
                  />
                </span>{' '}
                ahead.
              </h1>

              <p className="mt-3 sm:mt-5 max-w-[440px] text-[14.5px] sm:text-[16.5px] leading-[1.52] sm:leading-[1.58] text-[#465A73]">
                Compare health insurance, private options, life, dental, and vision with a
                licensed Meridian representative — by text or quick call.
              </p>

              <div className="mt-4 sm:mt-7 hidden sm:flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onSelectInterest(undefined)}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-[6px] bg-[#1D63B8] px-6 py-3 text-[15px] font-semibold text-white shadow-[0_4px_14px_rgba(29,99,184,0.26)] transition-all hover:bg-[#154F97] active:scale-[0.985]"
                >
                  <span>Get Quotes</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.4}
                  />
                </button>
                <button
                  type="button"
                  onClick={onSeeHowItWorks}
                  className="inline-flex min-h-[44px] items-center text-[14.5px] font-semibold text-[#0F325C] underline decoration-[#C69E52]/80 underline-offset-4 hover:text-[#1D63B8]"
                >
                  See how it works
                </button>
              </div>
            </motion.div>

            {/* Right framed family photo */}
            <div className="px-3 pb-0 sm:px-8 sm:pb-0 lg:col-span-7 lg:p-6 lg:pb-32 xl:pb-28">
              <div className="relative overflow-hidden rounded-[14px] sm:rounded-[16px] aspect-[16/10] sm:aspect-[16/10.5] lg:aspect-[16/11] shadow-[0_16px_40px_-22px_rgba(15,50,92,0.28)]">
                <img
                  src={heroImg}
                  alt="Smiling parents and two young children relaxing together on a sunlit living room sofa"
                  className="h-full w-full object-cover object-[center_24%]"
                />
                {/* Soft subtle lower fade on mobile so the overlapping card pops crisply */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B2444]/22 to-transparent lg:hidden"
                />
              </div>
            </div>
          </div>

          {/* Quick-select bar: overlaps bottom of photo on mobile/tablet so it is immediately above the fold */}
          <div className="relative z-20 -mt-10 mx-2.5 mb-3 rounded-[13px] border border-[#DCE6F2] bg-white p-3.5 shadow-[0_14px_34px_-12px_rgba(15,50,92,0.24)] sm:-mt-14 sm:mx-10 sm:mb-6 sm:p-5 lg:mt-0 lg:absolute lg:inset-x-7 lg:bottom-5 lg:mx-auto lg:mb-0 lg:max-w-[1200px] lg:px-6 lg:py-4 lg:shadow-[0_14px_38px_-14px_rgba(15,50,92,0.18)]">
            <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center xl:justify-between xl:gap-3">
              <p className="shrink-0 text-[14px] sm:text-[16px] font-semibold tracking-[-0.01em] text-[#0F2D54]">
                Which coverage fits your household?
              </p>

              <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 xl:flex xl:flex-nowrap xl:items-center xl:gap-2.5">
                {QUICK_OPTIONS.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectInterest(id)}
                    className="group flex w-full min-w-0 min-h-[44px] items-center justify-between gap-1.5 rounded-[9px] border border-[#DCE6F2] bg-[#F8FAFD] px-2.5 py-2 text-[12.5px] min-[390px]:text-[13px] sm:px-3.5 sm:text-[14px] font-medium text-[#10243E] transition-all hover:border-[#1D63B8] hover:bg-[#EEF5FC] active:bg-[#E3EEF9] xl:w-auto xl:px-3.5 xl:gap-2.5"
                  >
                    <span className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                      <Icon
                        className="h-4 w-4 shrink-0 text-[#1D63B8]"
                        strokeWidth={2}
                      />
                      <span className="truncate">{label}</span>
                    </span>
                    <ChevronRight
                      className="hidden min-[420px]:block h-3.5 w-3.5 shrink-0 text-[#64778F] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1D63B8]"
                      strokeWidth={2.2}
                    />
                  </button>
                ))}
              </div>

              {/* Compact mobile primary action right inside the card */}
              <div className="flex items-center gap-3 pt-1 sm:hidden">
                <button
                  type="button"
                  onClick={() => onSelectInterest(undefined)}
                  className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[#1D63B8] px-4 py-2.5 text-[14px] font-semibold text-white shadow-[0_4px_12px_rgba(29,99,184,0.25)] active:bg-[#154F97]"
                >
                  <span>Get Quotes</span>
                  <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2.4} />
                </button>
                <button
                  type="button"
                  onClick={onSeeHowItWorks}
                  className="shrink-0 px-2 py-2 text-[13px] font-semibold text-[#0F325C] underline decoration-[#C69E52]/80 underline-offset-4"
                >
                  How it works
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
