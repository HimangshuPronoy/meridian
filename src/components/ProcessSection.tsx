import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';
import { ProcessStepIcon } from './MeridianBrand';

interface ProcessSectionProps {
  onStartQuote: () => void;
}

export function ProcessSection({ onStartQuote }: ProcessSectionProps) {
  return (
    <section id="how-it-works" className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-6 scroll-mt-24">
      <div className="rounded-[18px] bg-[#F4F7FB] px-5 py-11 sm:px-10 md:px-14 md:py-20">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#946F29]">
            How it works
          </p>
          <h2 className="mt-2 editorial-serif text-[34px] sm:text-[50px] md:text-[54px] font-normal leading-[1.08] text-[#0F2D54]">
            Three simple steps to <span className="italic text-[#1D63B8]">clarity</span>.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.55] text-[#465A73]">
            Skip endless call centers and confusing plan jargon. Here is how comparing
            coverage works with Meridian Coverage Group LLC.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.5,
                delay: index * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col rounded-[14px] border border-[#DCE6F2] bg-white p-6 sm:p-8 shadow-[0_2px_10px_rgba(15,50,92,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-16px_rgba(15,50,92,0.18)]"
            >
              <div className="mb-7 flex h-[88px] items-center justify-center">
                <ProcessStepIcon icon={step.icon} index={index} />
              </div>

              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0F325C] ring-2 ring-[#C69E52]/40 text-[14px] font-semibold text-white">
                {step.number}
              </span>

              <h3 className="mt-4 editorial-serif text-[28px] leading-[1.12] text-[#0F2D54]">
                {step.title}
              </h3>

              <p className="mt-3 text-[14.5px] leading-[1.56] text-[#465A73]">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-11 flex justify-center">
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
        </div>
      </div>
    </section>
  );
}
