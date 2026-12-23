import { MeridianLogo } from './MeridianBrand';
import type { PageView } from './Header';

interface FooterProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-12 border-t border-[#DCE6F2] bg-[#F4F7FB] text-[#10243E] pb-20 lg:pb-0 print:hidden">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10 py-11 sm:py-13">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home', 'coverage')}
              className="inline-block text-left"
              aria-label="Meridian Coverage Group home"
            >
              <MeridianLogo compact />
            </button>
            <p className="max-w-sm text-[14px] leading-relaxed text-[#465A73]">
              Independent insurance brokerage helping individuals and families compare ACA
              health, private health, life, dental, and vision coverage.
            </p>
            <p className="text-[13.5px] text-[#465A73] space-y-1">
              <span className="block">
                Or speak with a licensed representative:{' '}
                <a
                  href="tel:+17736476575"
                  className="font-semibold text-[#1D63B8] hover:underline whitespace-nowrap"
                >
                  (773) 647-6575
                </a>
              </span>
              <span className="block">
                Email:{' '}
                <a
                  href="mailto:meridiancoveragegroup@gmail.com"
                  className="font-medium text-[#1D63B8] hover:underline break-all"
                >
                  meridiancoveragegroup@gmail.com
                </a>
              </span>
            </p>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[13px] font-bold uppercase tracking-[0.06em] text-[#10243E] mb-4">
              Explore
            </h3>
            <ul className="space-y-1 text-[14.5px] text-[#465A73]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'coverage')}
                  className="py-1.5 text-left hover:text-[#1D63B8] transition-colors"
                >
                  Coverage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'health')}
                  className="py-1.5 text-left hover:text-[#1D63B8] transition-colors"
                >
                  Health (ACA+Private)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'life-supplemental')}
                  className="py-1.5 text-left hover:text-[#1D63B8] transition-colors"
                >
                  Life &amp; Supplemental
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'faq')}
                  className="py-1.5 text-left hover:text-[#1D63B8] transition-colors"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'get-quotes')}
                  className="py-1.5 text-left font-semibold text-[#1D63B8] hover:text-[#154F97]"
                >
                  Get Quotes
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-[13px] font-bold uppercase tracking-[0.06em] text-[#10243E] mb-4">
              Legal
            </h3>
            <ul className="space-y-1 text-[14.5px] text-[#465A73]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="py-1.5 text-left hover:text-[#1D63B8] transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="py-1.5 text-left hover:text-[#1D63B8] transition-colors"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#DCE6F2] pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[12.5px] text-[#64778F]">
          <p>
            © 2026 Meridian Coverage Group. Independent insurance brokerage. Plan
            availability, benefits, and subsidies depend on state, eligibility, and
            underwriting.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#10243E]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="hover:text-[#10243E]"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
