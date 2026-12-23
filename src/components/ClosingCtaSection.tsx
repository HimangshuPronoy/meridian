import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import closingImg from '../assets/meridian-closing.jpg';
import { MeridianArc } from './MeridianBrand';
import { ClosingRibbon } from './AnimatedRibbons';

interface ClosingCtaSectionProps {
  onStartQuote: () => void;
}

export function ClosingCtaSection({ onStartQuote }: ClosingCtaSectionProps) {
  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-6">
      <div className="overflow-hidden rounded-[18px] bg-[#F4F7FB] px-5 py-10 sm:px-10 md:px-14 md:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#946F29]">
              Next Step
            </p>
            <h2 className="mt-3 editorial-serif text-[36px] sm:text-[52px] lg:text-[58px] font-normal leading-[1.06] text-[#0F2D54]">
              Ready to explore
              <br />
              your{' '}
              <span className="relative inline-block italic text-[#1D63B8] pr-1">
                options?
                <MeridianArc
                  tone="gold"
                  inView={false}
                  delay={0.25}
                  className="absolute -bottom-1.5 left-0 w-full h-[10px]"
                />
              </span>
            </h2>

            <p className="mt-5 max-w-[420px] text-[15.5px] leading-[1.58] text-[#465A73]">
              Answer a few quick questions and a licensed rep will text or call with
              your health insurance, private, life, dental, or vision options.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <button
                type="button"
                onClick={onStartQuote}
                className="group inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-[8px] sm:rounded-[6px] bg-[#1D63B8] px-6 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#154F97] hover:shadow-[0_6px_18px_rgba(29,99,184,0.28)]"
              >
                <span>Get Quotes</span>
                <ChevronRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2.4}
                />
              </button>
              <a
                href="tel:+17736476575"
                className="text-center sm:text-left text-[14.5px] font-medium text-[#314761] hover:text-[#1D63B8]"
              >
                or speak with a licensed representative —{' '}
                <strong className="font-semibold text-[#0F2D54] underline decoration-[#C69E52]/80 underline-offset-4 whitespace-nowrap">
                  (773) 647-6575
                </strong>
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[500px] lg:max-w-none aspect-square">
              <div className="h-full w-full overflow-hidden rounded-[14px] shadow-[0_14px_38px_-18px_rgba(15,50,92,0.26)]">
                <img
                  src={closingImg}
                  alt="Smiling young family holding hands on a sunlit tree-lined park pathway"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <ClosingRibbon />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
