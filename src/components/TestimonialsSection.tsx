import paulImg from '../assets/testimonial-paul.jpg';
import carlosImg from '../assets/testimonial-carlos.jpg';
import { TESTIMONIALS, type TestimonialItem } from '../data/siteData';

/**
 * Clean 3-column horizontal editorial grid (distinct rhythm from Policygenius's bento).
 */
export function TestimonialsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-6">
      <div className="rounded-[18px] bg-[#F4F7FB] px-5 py-14 sm:px-10 md:px-14 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#946F29]">
              Client Perspectives
            </p>
            <h2 className="mt-2 editorial-serif text-[36px] sm:text-[46px] font-normal leading-[1.08] text-[#0F2D54]">
              What households <span className="italic text-[#1D63B8]">appreciate</span> most.
            </h2>
          </div>
          <p className="max-w-[360px] text-[14.5px] leading-[1.55] text-[#465A73]">
            Sample feedback reflecting the calm, text-friendly guidance Meridian Coverage
            Group LLC is built around.
          </p>
        </div>

        {/* Row 1: 3 equal columns */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <QuoteCard story={TESTIMONIALS[2]} />
          <PhotoCard story={TESTIMONIALS[0]} image={paulImg} />
          <QuoteCard story={TESTIMONIALS[1]} />
        </div>

        {/* Row 2: Clean 7 / 5 split */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
          <QuoteCard story={TESTIMONIALS[3]} wide className="md:col-span-7 min-h-[210px]" />
          <PhotoCard story={TESTIMONIALS[4]} image={carlosImg} className="md:col-span-5 min-h-[210px]" />
        </div>
      </div>
    </section>
  );
}

function PhotoCard({
  story,
  image,
  className = '',
}: {
  story: TestimonialItem;
  image: string;
  className?: string;
}) {
  return (
    <article
      className={`relative flex aspect-[4/3] md:aspect-auto md:min-h-[290px] flex-col justify-end overflow-hidden rounded-[14px] shadow-[0_2px_10px_rgba(15,50,92,0.08)] ${className}`}
    >
      <img
        src={image}
        alt={`${story.name} household story`}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B2444]/85 via-[#0B2444]/25 to-transparent"
      />
      <div className="relative z-10 p-6 text-white">
        <p className="text-[14px] leading-snug text-white/95 mb-3">
          {story.caption}
        </p>
        <div className="editorial-serif text-[26px] leading-none">{story.name}</div>
        <div className="mt-1 text-[12px] text-[#DEC07C] font-medium">{story.tag}</div>
      </div>
    </article>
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

  const subText = story.tone === 'blue' ? 'text-[#DEC07C]' : 'text-[#465A73]';

  return (
    <article
      className={`flex min-h-[220px] sm:min-h-[270px] flex-col justify-between rounded-[14px] p-6 sm:p-8 ${palette} ${className}`}
    >
      <p
        className={
          wide
            ? 'editorial-serif text-[26px] sm:text-[30px] leading-[1.2]'
            : 'text-[15.5px] leading-[1.58] font-medium'
        }
      >
        {story.quote}
      </p>
      <footer className="mt-7">
        <div className="editorial-serif text-[24px] leading-none">{story.name}</div>
        <div className={`mt-1 text-[12px] font-semibold ${subText}`}>{story.tag}</div>
      </footer>
    </article>
  );
}
