import { ShieldCheck, Lock, Clock } from 'lucide-react';
import { MeridianLogo } from './MeridianBrand';
import { IntakeFormSection } from './IntakeFormSection';
import { FloatingCallButton } from './FloatingCallButton';
import type { PageView } from './Header';
import type { CoverageInterest } from '../data/siteData';

interface QuoteLandingPageProps {
  preselectedInterest?: CoverageInterest | null;
  selectionNonce: number;
  headline?: string;
  subheadline?: string;
  onNavigate: (view: PageView, sectionId?: string) => void;
}

/**
 * Minimal, distraction-free landing page for paid ad routes (/quote, /health, /life, etc.).
 * Strips navigation clutter so visitors land directly on the quote intake form.
 */
export function QuoteLandingPage({
  preselectedInterest,
  selectionNonce,
  headline = 'Get your free insurance options in 60 seconds.',
  subheadline = 'Compare health insurance, life, dental, and vision with a licensed Meridian Coverage Group representative.',
  onNavigate,
}: QuoteLandingPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB]">
      {/* Minimal Header (no distracting nav tabs) */}
      <header className="border-b border-[#DCE6F2] bg-white">
        <div className="mx-auto flex h-[72px] sm:h-[82px] max-w-[1140px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home', 'coverage')}
            aria-label="Meridian Coverage Group home"
            className="shrink-0"
          >
            <MeridianLogo header />
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F2] bg-[#F4F7FB] px-3 py-1.5 text-[12px] font-semibold text-[#0F2D54]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1D63B8]" />
            <span className="whitespace-nowrap">Free Quote Check</span>
          </span>
        </div>
      </header>

      <main className="flex-1 pt-5 sm:pt-8">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 text-center mb-5 sm:mb-6">
          <p className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.11em] text-[#946F29]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C69E52]" />
            Meridian Coverage Group
          </p>
          <h1 className="mt-2 editorial-serif text-[30px] sm:text-[42px] font-normal leading-[1.08] text-[#0F2D54]">
            {headline}
          </h1>
          <p className="mx-auto mt-2.5 max-w-[600px] text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#465A73]">
            {subheadline}
          </p>
        </div>

        {/* Form immediately above the fold */}
        <IntakeFormSection
          standalone
          preselectedInterest={preselectedInterest}
          selectionNonce={selectionNonce}
          onOpenPrivacy={() => onNavigate('privacy')}
          onBackHome={() => onNavigate('home', 'coverage')}
        />

        {/* Compact Reassurance Strip */}
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 pb-10">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { Icon: Clock, text: 'Takes under 60 seconds to request options' },
              { Icon: ShieldCheck, text: 'Guided by licensed independent agents' },
              { Icon: Lock, text: 'Encrypted & never sold to data brokers' },
            ].map(({ Icon, text }) => (
              <div
                key={text}
                className="flex items-center justify-center gap-2 rounded-[10px] border border-[#DCE6F2] bg-white px-4 py-3 text-[13px] font-medium text-[#314761]"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#1D63B8]" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Minimal Legal Footer */}
      <footer className="border-t border-[#DCE6F2] bg-white py-6">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8 text-[12.5px] text-[#64778F]">
          <p>© 2026 Meridian Coverage Group. No obligation upon submission.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#10243E] underline-offset-2 hover:underline"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-[#10243E] underline-offset-2 hover:underline"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'coverage')}
              className="hover:text-[#10243E] underline-offset-2 hover:underline"
            >
              Full Site
            </button>
          </div>
        </div>
      </footer>

      <FloatingCallButton />
    </div>
  );
}
