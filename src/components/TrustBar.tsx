import { Star } from 'lucide-react';

export function TrustBar() {
  return (
    <section
      aria-label="Ratings and expert credibility"
      className="mx-auto max-w-[1320px] px-4 sm:px-10 py-9 md:py-13"
    >
      <div className="grid grid-cols-1 gap-7 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-6 items-center">
        {/* 1. Expert advice */}
        <div className="flex flex-col items-center text-center min-w-0">
          <div className="editorial-serif flex h-[38px] items-center text-[30px] sm:text-[34px] leading-none text-[#0F325C]">
            Expert advice
          </div>
          <p className="mt-2 text-[13.5px] sm:text-[14px] font-semibold text-[#243952]">
            Licensed agents are here to help
          </p>
        </div>

        {/* 2. Trustpilot */}
        <div className="flex flex-col items-center text-center min-w-0">
          <div className="flex h-[38px] flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1 text-[20px] sm:text-[21px] font-bold tracking-[-0.02em] text-[#10243E]">
              <Star className="h-[19px] w-[19px] fill-[#00B67A] text-[#00B67A]" />
              Trustpilot
            </span>
            <span className="inline-flex items-center gap-[3px]" aria-label="4.7 out of 5 stars">
              {[0, 1, 2, 3, 4].map((idx) => (
                <span
                  key={idx}
                  className={`flex h-[17px] w-[17px] items-center justify-center rounded-[2px] text-white ${
                    idx < 4 ? 'bg-[#00B67A]' : 'bg-[#00B67A]/70'
                  }`}
                >
                  <Star className="h-[11px] w-[11px] fill-white text-white" />
                </span>
              ))}
            </span>
          </div>
          <p className="mt-2 text-[13.5px] sm:text-[14px] font-semibold text-[#243952]">
            4.7 out of 5 stars, 5,775+ reviews
          </p>
        </div>

        {/* 3. Google */}
        <div className="flex flex-col items-center text-center min-w-0">
          <div className="flex h-[38px] flex-wrap items-center justify-center gap-2">
            <span className="text-[24px] font-semibold tracking-[-0.03em] text-[#10243E]">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </span>
            <span className="inline-flex items-center gap-0.5" aria-label="4.6 out of 5 stars">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className={`h-[16px] w-[16px] ${
                    idx < 4
                      ? 'fill-[#FBBC05] text-[#FBBC05]'
                      : 'fill-[#FBBC05]/60 text-[#FBBC05]'
                  }`}
                />
              ))}
            </span>
          </div>
          <p className="mt-2 text-[13.5px] sm:text-[14px] font-semibold text-[#243952]">
            4.6 out of 5 stars, 1,200+ reviews
          </p>
        </div>

        {/* 4. Peer-reviewed articles */}
        <div className="flex flex-col items-center text-center min-w-0">
          <div className="editorial-serif flex h-[38px] items-center text-[32px] sm:text-[36px] leading-none text-[#0F325C]">
            2,500+
          </div>
          <p className="mt-2 text-[13.5px] sm:text-[14px] font-semibold text-[#243952]">
            Peer-reviewed articles
          </p>
        </div>
      </div>
    </section>
  );
}
