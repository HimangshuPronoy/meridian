import { motion } from 'framer-motion';
import { Check, ChevronRight, Shield, Smile, Eye } from 'lucide-react';
import guidanceImg from '../assets/meridian-guidance.jpg';
import {
  HEALTH_OPTIONS,
  SUPPLEMENTAL_OPTIONS,
  type CoverageInterest,
} from '../data/siteData';
import { MeridianMark } from './MeridianBrand';
import { GuidanceRibbon } from './AnimatedRibbons';

interface CoverageSectionsProps {
  onSelectInterest: (interest: CoverageInterest) => void;
}

export function HealthCoverageSection({ onSelectInterest }: CoverageSectionsProps) {
  return (
    <section id="health" className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-6 scroll-mt-24">
      <div className="rounded-[18px] bg-[#F4F7FB] px-5 py-11 sm:px-10 md:px-14 md:py-20">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#946F29]">
            Health Coverage
          </p>
          <h2 className="mt-2 editorial-serif text-[34px] sm:text-[48px] md:text-[52px] font-normal leading-[1.08] text-[#0F2D54]">
            ACA &amp; <span className="italic text-[#1D63B8]">Private</span> health options.
          </h2>
          <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.58] text-[#465A73]">
            Every household is different. Compare subsidized ACA Marketplace plans
            alongside private alternatives so you can pick what fits your doctors and
            budget.
          </p>
        </div>

        <div className="mt-11 grid grid-cols-1 gap-6 md:grid-cols-2">
          {HEALTH_OPTIONS.map((plan, idx) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-[14px] border border-[#DCE6F2] border-t-[3px] border-t-[#C69E52] bg-white p-7 sm:p-9 shadow-[0_2px_10px_rgba(15,50,92,0.03)]"
            >
              <div>
                <span className="inline-flex rounded-full bg-[#EEF5FC] px-3 py-1 text-[12px] font-semibold text-[#1D63B8]">
                  {plan.badge}
                </span>
                <h3 className="mt-4 editorial-serif text-[32px] leading-[1.12] text-[#0F2D54]">
                  {plan.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#465A73]">
                  {plan.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {plan.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#243952]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF5FC] text-[#1D63B8]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onSelectInterest(plan.id === 'aca' ? 'aca-health' : 'private-health')
                  }
                  className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#1D63B8] hover:text-[#154F97]"
                >
                  <span>Check {plan.id === 'aca' ? 'Health Insurance' : 'private'} options</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Deep Meridian Navy Band with Kitchen Guidance Photo + Scroll-linked Meridian Ribbon */}
      <div className="mt-8 overflow-hidden rounded-[18px] bg-[#0F325C] px-6 py-12 sm:px-10 md:px-14 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[430px] lg:max-w-none aspect-square">
              <div className="relative h-full w-full overflow-hidden rounded-[14px] shadow-[0_18px_42px_-16px_rgba(0,0,0,0.35)]">
                <img
                  src={guidanceImg}
                  alt="Smiling couple reviewing health coverage options on a tablet in a sunlit kitchen"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <GuidanceRibbon />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-white"
          >
            <MeridianMark light className="h-14 w-14 mb-5 opacity-95" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#DEC07C]">
              Why Meridian
            </p>
            <h2 className="mt-2 editorial-serif text-[38px] sm:text-[48px] xl:text-[54px] font-normal leading-[1.08] text-white">
              Independent <span className="italic text-[#93C5FD]">guidance</span>
              <br />
              built around your household.
            </h2>

            <p className="mt-5 max-w-[580px] text-[15.5px] leading-[1.62] text-white/86">
              Meridian Coverage Group is an independent insurance brokerage — not tied
              to a single carrier. We check your state&apos;s plan availability, explain
              deductibles and benefits in plain language, and communicate by text or call
              on your schedule.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-6 sm:grid-cols-3 border-t border-white/15 pt-7">
              <div>
                <div className="editorial-serif text-[32px] leading-none text-white">
                  4 Lines
                </div>
                <p className="mt-1.5 text-[13.5px] text-white/80">
                  Health, Life, Dental &amp; Vision
                </p>
              </div>
              <div>
                <div className="editorial-serif text-[32px] leading-none text-white">
                  3 Steps
                </div>
                <p className="mt-1.5 text-[13.5px] text-white/80">
                  From quick form to enrollment
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="editorial-serif text-[32px] leading-none text-white">
                  Private
                </div>
                <p className="mt-1.5 text-[13.5px] text-white/80">
                  No data-broker selling
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function LifeSupplementalSection({ onSelectInterest }: CoverageSectionsProps) {
  const iconMap = {
    life: Shield,
    dental: Smile,
    vision: Eye,
  };

  return (
    <section
      id="life-supplemental"
      className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-6 scroll-mt-24"
    >
      <div className="rounded-[18px] bg-white border border-[#DCE6F2] px-5 py-11 sm:px-10 md:px-14 md:py-18">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[600px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#946F29]">
              Life &amp; Supplemental
            </p>
            <h2 className="mt-2 editorial-serif text-[32px] sm:text-[46px] font-normal leading-[1.08] text-[#0F2D54]">
              Round out your family&apos;s <span className="italic text-[#1D63B8]">protection</span>.
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-relaxed text-[#465A73]">
            Add standalone life, dental, or vision options alongside your health plan in
            one straightforward conversation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SUPPLEMENTAL_OPTIONS.map((item, idx) => {
            const Icon = iconMap[item.id];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-[14px] bg-[#F4F7FB] p-7 transition-all hover:-translate-y-1 hover:bg-[#EDF3FB]"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-white text-[#1D63B8] border border-[#DCE6F2] shadow-sm">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-5 editorial-serif text-[28px] leading-tight text-[#0F2D54]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] font-semibold text-[#946F29]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-[14.5px] leading-[1.58] text-[#465A73]">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectInterest(item.id === 'life' ? 'life' : 'dental-vision')
                  }
                  className="mt-5 group inline-flex min-h-[44px] items-center gap-1 text-[14.5px] font-semibold text-[#0F2D54] hover:text-[#1D63B8]"
                >
                  <span>Include in my quote</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
