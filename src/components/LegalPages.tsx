import { ArrowLeft, Shield, FileText } from 'lucide-react';
import type { PageView } from './Header';

interface LegalPageProps {
  activeTab: 'privacy' | 'terms';
  onSwitchTab: (tab: 'privacy' | 'terms') => void;
  onBackHome: (view: PageView, sectionId?: string) => void;
}

export function LegalPages({ activeTab, onSwitchTab, onBackHome }: LegalPageProps) {
  return (
    <main className="mx-auto max-w-[960px] px-4 sm:px-8 py-9 md:py-16">
      <button
        type="button"
        onClick={() => onBackHome('home', 'coverage')}
        className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-semibold text-[#1D63B8] hover:text-[#154F97] mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Coverage Home
      </button>

      {/* Responsive Tab Switcher */}
      <div
        role="tablist"
        aria-label="Legal documents"
        className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex rounded-[10px] border border-[#DCE6F2] bg-[#F4F7FB] p-1 mb-7 sm:mb-9 gap-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'privacy'}
          onClick={() => onSwitchTab('privacy')}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-[8px] px-2.5 sm:px-5 py-2.5 text-[13px] sm:text-[14px] font-semibold transition-all ${
            activeTab === 'privacy'
              ? 'bg-white text-[#10243E] shadow-sm'
              : 'text-[#465A73] hover:text-[#10243E]'
          }`}
        >
          <Shield className="hidden min-[400px]:block h-4 w-4 shrink-0 text-[#1D63B8]" />
          <span>Privacy Policy</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'terms'}
          onClick={() => onSwitchTab('terms')}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-[8px] px-2.5 sm:px-5 py-2.5 text-[13px] sm:text-[14px] font-semibold transition-all ${
            activeTab === 'terms'
              ? 'bg-white text-[#10243E] shadow-sm'
              : 'text-[#465A73] hover:text-[#10243E]'
          }`}
        >
          <FileText className="hidden min-[400px]:block h-4 w-4 shrink-0 text-[#1D63B8]" />
          <span>Terms of Service</span>
        </button>
      </div>

      {activeTab === 'privacy' ? (
        <article className="rounded-[18px] border border-[#DCE6F2] bg-white p-5 sm:p-11 md:p-14 shadow-[0_12px_36px_-24px_rgba(15,50,92,0.18)]">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#1D63B8]">
            Effective Date: December 20, 2026
          </p>
          <h1 className="mt-2 editorial-serif text-[40px] sm:text-[48px] font-normal leading-tight text-[#10243E]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-[16px] leading-[1.68] text-[#314761]">
            Meridian Coverage Group LLC (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
            &ldquo;our&rdquo;) respects your privacy and explains below how we collect,
            use, share, and protect information submitted through our website and intake
            forms.
          </p>

          <div className="mt-9 space-y-7 text-[15.5px] leading-[1.7] text-[#314761]">
            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Information We Collect
              </h2>
              <p>
                First name, last name, phone number, state, ZIP code, household size,
                annual household income range (Under $15k, $15k–$30k, $30k–$50k,
                $50k–$75k, $75k–$100k, or $100k+), TCPA/SMS opt-in status and timestamp,
                and basic technical/attribution data (referring URL, UTM parameters, IP
                address, browser/device type, security/analytics logs).
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                How We Use Your Information
              </h2>
              <p>
                Connect you with a representative for ACA health, life, dental, or vision
                options; send authorized SMS/text messages or phone calls; route leads
                into our CRM with consent records; keep submissions stored privately;
                prevent spam/fraud; and maintain site reliability.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                How We Share Information
              </h2>
              <p>
                We do not sell personal information as a data broker. We may share data
                with service providers (such as our CRM, SMS/telephony, hosting, and
                secure storage vendors) and authorized partners or carriers as needed to
                respond to your request or comply with law.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                SMS / Text Messaging &amp; Opt-Out
              </h2>
              <p>
                Reply <strong>STOP</strong> to opt out anytime or <strong>HELP</strong>{' '}
                for help. Message and data rates may apply.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Security, Retention &amp; Requests
              </h2>
              <p>
                Submissions are stored privately with encryption in transit, restricted
                access, and retention only as needed for inquiries, consent/audit logs, or
                legal obligations. To request access, correction, or deletion, contact us
                via the site&apos;s contact details and include the phone number submitted.
              </p>
            </section>
          </div>
        </article>
      ) : (
        <article className="rounded-[18px] border border-[#DCE6F2] bg-white p-5 sm:p-11 md:p-14 shadow-[0_12px_36px_-24px_rgba(15,50,92,0.18)]">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#1D63B8]">
            Effective Date: December 20, 2026
          </p>
          <h1 className="mt-2 editorial-serif text-[40px] sm:text-[48px] font-normal leading-tight text-[#10243E]">
            Terms of Service
          </h1>
          <p className="mt-4 text-[16px] leading-[1.68] text-[#314761]">
            By accessing this website or submitting an intake form to Meridian Coverage
            Group LLC, you agree to these Terms of Service.
          </p>

          <div className="mt-9 space-y-7 text-[15.5px] leading-[1.7] text-[#314761]">
            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Scope of Services
              </h2>
              <p>
                General information and intake tools for ACA health, life, dental, and
                vision coverage. Form submission does not guarantee coverage, subsidy
                eligibility, pricing, or binding.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Licensing &amp; Brokerage Disclosures
              </h2>
              <p>
                Meridian Coverage Group LLC operates as an independent insurance
                brokerage. Insurance services and outreach are provided by licensed
                representatives where required by law, and plan availability, benefits,
                and subsidies depend on your state, eligibility, and underwriting rules.
                Agency NPN, carrier appointments, and state-specific disclosures will be
                updated here as finalized.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Communications &amp; Consent
              </h2>
              <p>
                Checking the opt-in box confirms agreement to receive calls, texts, and
                prerecorded messages from Meridian Coverage Group LLC about your inquiry,
                subject to carrier rates and STOP/HELP controls.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Accuracy &amp; Acceptable Use
              </h2>
              <p>
                Provide accurate information and do not use bots, scripts, or unlawful
                submissions.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Intellectual Property
              </h2>
              <p>
                Logos, copy, layouts, and site materials belong to Meridian Coverage Group
                LLC or their respective owners.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Site Availability
              </h2>
              <p>
                We do our best to keep this site running smoothly, but outages, carrier
                delays, or system hiccups can happen and aren&apos;t guaranteed against.
              </p>
            </section>

            <section>
              <h2 className="editorial-serif text-[26px] text-[#10243E] mb-2">
                Updates
              </h2>
              <p>
                Terms may be updated by posting a new effective date on this tab;
                continued use means acceptance.
              </p>
            </section>
          </div>
        </article>
      )}

      {/* Bottom quick return CTA */}
      <div className="mt-8 flex flex-col gap-3 rounded-[14px] border border-[#DCE6F2] bg-[#F4F7FB] p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[14.5px] font-medium text-[#314761]">
          Ready to check ACA health, private, life, dental, or vision options?
        </p>
        <button
          type="button"
          onClick={() => onBackHome('home', 'get-quotes')}
          className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-[8px] bg-[#1D63B8] px-6 py-2.5 text-[14.5px] font-semibold text-white hover:bg-[#154F97]"
        >
          Get Quotes
        </button>
      </div>
    </main>
  );
}
