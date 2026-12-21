import { motion } from 'framer-motion';

const HIGHLIGHTS = [
  {
    title: 'Independent',
    subtitle: 'Brokerage comparing multiple options',
  },
  {
    title: 'ACA & Private',
    subtitle: 'Marketplace & off-exchange health',
  },
  {
    title: 'Full Family',
    subtitle: 'Life, dental & vision coverage',
  },
  {
    title: 'Text or Call',
    subtitle: 'Real licensed reps, zero hassle',
  },
];

export function TrustBar() {
  return (
    <section
      aria-label="Brokerage highlights"
      className="mx-auto max-w-[1320px] px-4 sm:px-10 py-9 md:py-13"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 lg:gap-6 items-start lg:items-center"
      >
        {HIGHLIGHTS.map((item) => (
          <div key={item.title} className="flex flex-col items-center text-center min-w-0">
            <div className="editorial-serif text-[25px] min-[390px]:text-[28px] sm:text-[34px] leading-tight text-[#0F325C]">
              {item.title}
            </div>
            <p className="mt-1.5 text-[12.5px] sm:text-[14px] font-medium leading-snug text-[#465A73]">
              {item.subtitle}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
