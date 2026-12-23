import { Phone } from 'lucide-react';

interface FloatingCallButtonProps {
  /** Lifts the button slightly on mobile when the sticky Get Quotes bar is visible. */
  liftForMobileBar?: boolean;
}

/**
 * Persistent bottom-right floating click-to-call button connecting directly to
 * Meridian Coverage Group's licensed representative line.
 */
export function FloatingCallButton({ liftForMobileBar = false }: FloatingCallButtonProps) {
  return (
    <a
      href="tel:+17736476575"
      aria-label="Speak to a representative — call (773) 647-6575"
      className={`group fixed right-4 z-40 flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D63B8] transition-all duration-200 sm:right-6 print:hidden ${
        liftForMobileBar
          ? 'bottom-[88px] lg:bottom-6'
          : 'bottom-[max(1.25rem,env(safe-area-inset-bottom))] lg:bottom-6'
      }`}
    >
      {/* Clean floating label pill */}
      <span className="rounded-full border border-[#DCE6F2] bg-white px-3.5 py-2 text-right shadow-[0_10px_28px_-10px_rgba(15,50,92,0.28)] transition-all duration-200 group-hover:border-[#1D63B8]/50 group-hover:shadow-[0_12px_30px_-8px_rgba(29,99,184,0.28)]">
        <span className="block text-[12px] sm:text-[13px] font-semibold leading-tight text-[#0F2D54] whitespace-nowrap">
          Speak to a representative
        </span>
        <span className="block text-[11px] sm:text-[11.5px] font-semibold leading-tight text-[#1D63B8] tabular-nums whitespace-nowrap">
          (773) 647-6575
        </span>
      </span>

      {/* Circular phone action button */}
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1D63B8] text-white ring-2 ring-[#C69E52]/65 shadow-[0_12px_28px_-6px_rgba(29,99,184,0.52)] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#154F97] group-active:scale-95">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#1D63B8]/20 animate-ping [animation-duration:2.6s] motion-reduce:hidden"
        />
        <Phone className="relative h-6 w-6 fill-white/15" strokeWidth={2.2} />
      </span>
    </a>
  );
}
