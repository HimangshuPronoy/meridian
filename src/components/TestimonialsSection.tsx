import { TESTIMONIALS, type TestimonialItem } from '../data/siteData';

/**
 * Clean, photo-free editorial review grid with quotes and customer names only.
 */
export function TestimonialsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-6">
      <div className="rounded-[18px] bg-[#F4F7FB] px-5 py-12 sm:px-10 md:px-14 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#946F29]">
              Client Perspectives
            </p>
            <h2 className="mt-2 editorial-serif text-[34px] sm:text-[46px] font-normal leading-[1.08] text-[#0F2D54]">
              What households <span className="italic text-[#1D63B8]">appreciate</span> most.
            </h2>
          </div>
          <p className="max-w-[360px] text-[14.5px] leading-[1.55] text-[#465A73]">
            Simple feedback reflecting the calm, text-friendly guidance Meridian Coverage
            Group is built around.
          </p>
        </div>

        {/* Row 1: 3 clean text-only cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <QuoteCard story={TESTIMONIALS[2]} />
          <QuoteCard story={TESTIMONIALS[0]} />
          <QuoteCard story={TESTIMONIALS[1]} />
        </div>

        {/* Row 2: 2 balanced text-only cards */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
          <QuoteCard story={TESTIMONIALS[3]} wide className="md:col-span-7" />
          <QuoteCard story={TESTIMONIALS[4]} className="md:col-span-5" />
        </div>
      </div>
    </section>
  );
}

function QuoteCard({
  story,
  wide = false,
  className = '',
}: {
  story: TestimonialItem;
  wide?: boolean;
  className?: string;
}) {
  const palette =
    story.tone === 'blue'
      ? 'bg-[#0F325C] text-white'
      : story.tone === 'ice'
      ? 'bg-[#E3EEF9] text-[#0F2D54] border border-[#CFE0F2]'
      : 'bg-white text-[#0F2D54] border border-[#DCE6F2]';

  return (
    <article
      className={`flex min-h-[200px] sm:min-h-[230px] flex-col justify-between rounded-[14px] p-6 sm:p-8 ${palette} ${className}`}
    >
      <p
        className={
          wide
            ? 'editorial-serif text-[25px] sm:text-[30px] leading-[1.2]'
            : 'text-[15.5px] leading-[1.6] font-medium'
        }
      >
        {story.quote}
      </p>
      <footer className="mt-6">
        <div className="editorial-serif text-[23px] leading-none">{story.name}</div>
      </footer>
    </article>
  );
}
