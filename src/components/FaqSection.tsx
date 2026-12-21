import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1120px] px-4 sm:px-8 py-12 md:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-[660px] text-center">
        <h2 className="editorial-serif text-[34px] sm:text-[50px] md:text-[54px] font-normal leading-[1.08] text-[#10243E]">
          Frequently asked questions.
        </h2>
        <p className="mt-4 text-[15px] leading-[1.55] text-[#465A73]">
          Straight answers about ACA health, private options, life, dental, vision, and
          how Meridian Coverage Group LLC protects your privacy.
        </p>
      </div>

      <div className="mt-12 space-y-4">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="rounded-[12px] border border-[#E6EEF7] bg-[#F4F7FB] transition-colors hover:bg-[#EDF3FB]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 sm:gap-6 px-5 py-5 sm:px-9 sm:py-7 text-left"
              >
                <span className="font-sans text-[16.5px] sm:text-[21px] font-semibold leading-snug tracking-[-0.015em] text-[#10243E]">
                  {item.question}
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F325C] text-white">
                  {isOpen ? (
                    <Minus className="h-4 w-4" strokeWidth={2.5} />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-[820px] px-5 pb-6 sm:px-9 sm:pb-8 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#314761]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
