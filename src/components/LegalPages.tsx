import {
  ArrowLeft,
  Shield,
  FileText,
  Printer,
  Lock,
  MessageSquareOff,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import type { PageView } from './Header';

interface LegalPageProps {
  activeTab: 'privacy' | 'terms';
  onSwitchTab: (tab: 'privacy' | 'terms') => void;
  onBackHome: (view: PageView, sectionId?: string) => void;
}

interface LegalSectionItem {
  id: string;
  label: string;
  title: string;
  body: React.ReactNode;
}

const PRIVACY_SECTIONS: LegalSectionItem[] = [
  {
    id: 'privacy-collect',
    label: 'Information We Collect',
    title: 'Information We Collect',
    body: (
      <p>
        First name, last name, phone number, state, ZIP code, household size, annual
        household income range (Under $15k, $15k–$30k, $30k–$50k, $50k–$75k, $75k–$100k,
        or $100k+), TCPA/SMS opt-in status and timestamp, and basic technical/attribution
        data (referring URL, UTM parameters, IP address, browser/device type,
        security/analytics logs).
      </p>
    ),
  },
  {
    id: 'privacy-use',
    label: 'How We Use It',
    title: 'How We Use Your Information',
    body: (
      <p>
        Connect you with a representative for ACA health, life, dental, or vision options;
        send authorized SMS/text messages or phone calls; route leads into our CRM with
        consent records; keep submissions stored privately; prevent spam/fraud; and
        maintain site reliability.
      </p>
    ),
  },
  {
    id: 'privacy-share',
    label: 'How We Share It',
    title: 'How We Share Information',
    body: (
      <p>
        We do not sell personal information as a data broker. We may share data with
        service providers (such as our CRM, SMS/telephony, hosting, and secure storage
        vendors) and authorized partners or carriers as needed to respond to your request
        or comply with law.
      </p>
    ),
  },
  {
    id: 'privacy-sms',
    label: 'SMS & Opt-Out',
    title: 'SMS / Text Messaging & Opt-Out',
    body: (
      <p>
        Reply <strong>STOP</strong> to opt out anytime or <strong>HELP</strong> for help.
        Message and data rates may apply.
      </p>
    ),
  },
  {
    id: 'privacy-security',
    label: 'Security & Requests',
    title: 'Security, Retention & Requests',
    body: (
      <p>
        Submissions are stored privately with encryption in transit, restricted access,
        and retention only as needed for inquiries, consent/audit logs, or legal
        obligations. To request access, correction, or deletion, contact us via the
        site&apos;s contact details and include the phone number submitted.
      </p>
    ),
  },
];

const TERMS_SECTIONS: LegalSectionItem[] = [
  {
    id: 'terms-scope',
    label: 'Scope of Services',
    title: 'Scope of Services',
    body: (
      <p>
        General information and intake tools for ACA health, life, dental, and vision
        coverage. Form submission does not guarantee coverage, subsidy eligibility,
        pricing, or binding.
      </p>
    ),
  },
  {
    id: 'terms-licensing',
    label: 'Licensing Disclosures',
    title: 'Licensing & Brokerage Disclosures',
    body: (
      <p>
        Meridian Coverage Group LLC operates as an independent insurance brokerage.
        Insurance services and outreach are provided by licensed representatives where
        required by law, and plan availability, benefits, and subsidies depend on your
        state, eligibility, and underwriting rules. Agency NPN, carrier appointments, and
        state-specific disclosures will be updated here as finalized.
      </p>
    ),
  },
  {
    id: 'terms-comms',
    label: 'Communications',
    title: 'Communications & Consent',
    body: (
      <p>
        Checking the opt-in box confirms agreement to receive calls, texts, and
        prerecorded messages from Meridian Coverage Group LLC about your inquiry, subject
        to carrier rates and STOP/HELP controls.
      </p>
    ),
  },
  {
    id: 'terms-accuracy',
    label: 'Acceptable Use',
    title: 'Accuracy & Acceptable Use',
    body: (
      <p>
        Provide accurate information and do not use bots, scripts, or unlawful
        submissions.
      </p>
    ),
  },
  {
    id: 'terms-ip',
    label: 'Intellectual Property',
    title: 'Intellectual Property',
    body: (
      <p>
        Logos, copy, layouts, and site materials belong to Meridian Coverage Group LLC or
        their respective owners.
      </p>
    ),
  },
  {
    id: 'terms-availability',
    label: 'Site Availability',
    title: 'Site Availability',
    body: (
      <p>
        We do our best to keep this site running smoothly, but outages, carrier delays, or
        system hiccups can happen and aren&apos;t guaranteed against.
      </p>
    ),
  },
  {
    id: 'terms-updates',
    label: 'Updates',
    title: 'Updates',
    body: (
      <p>
        Terms may be updated by posting a new effective date on this tab; continued use
        means acceptance.
      </p>
    ),
  },
];

export function LegalPages({ activeTab, onSwitchTab, onBackHome }: LegalPageProps) {
  const isPrivacy = activeTab === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="mx-auto max-w-[920px] px-4 sm:px-8 py-8 sm:py-12 md:py-14">
      {/* Top Toolbar: cleanly separated left & right on desktop, stacked on mobile */}
      <div className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <button
          type="button"
          onClick={() => onBackHome('home', 'coverage')}
          className="group inline-flex min-h-[44px] w-fit items-center gap-2 rounded-[8px] px-1 text-[14.5px] font-semibold text-[#1D63B8] transition-colors hover:text-[#154F97]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Coverage Home</span>
        </button>

        {/* Responsive Tab Switcher */}
        <div
          role="tablist"
          aria-label="Legal documents"
          className="grid w-full grid-cols-2 gap-1 rounded-[10px] border border-[#DCE6F2] bg-[#F4F7FB] p-1 sm:w-auto sm:inline-flex"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isPrivacy}
            onClick={() => onSwitchTab('privacy')}
            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 sm:gap-2 rounded-[8px] px-3 sm:px-4 py-2 text-[13px] sm:text-[14px] font-semibold whitespace-nowrap transition-all ${
              isPrivacy
                ? 'bg-white text-[#0F2D54] shadow-sm'
                : 'text-[#465A73] hover:text-[#0F2D54]'
            }`}
          >
            <Shield className="hidden min-[420px]:block h-4 w-4 shrink-0 text-[#1D63B8]" />
            <span>Privacy Policy</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isPrivacy}
            onClick={() => onSwitchTab('terms')}
            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 sm:gap-2 rounded-[8px] px-3 sm:px-4 py-2 text-[13px] sm:text-[14px] font-semibold whitespace-nowrap transition-all ${
              !isPrivacy
                ? 'bg-white text-[#0F2D54] shadow-sm'
                : 'text-[#465A73] hover:text-[#0F2D54]'
            }`}
          >
            <FileText className="hidden min-[420px]:block h-4 w-4 shrink-0 text-[#1D63B8]" />
            <span>Terms of Service</span>
          </button>
        </div>
      </div>

      {/* Document Card */}
      <article className="overflow-hidden rounded-[18px] border border-[#DCE6F2] border-t-[3px] border-t-[#C69E52] bg-white shadow-[0_14px_40px_-24px_rgba(15,50,92,0.18)] print:border-0 print:shadow-none">
        {/* Document Header */}
        <div className="bg-[#F8FAFD] border-b border-[#E7EEF6] px-5 py-7 sm:px-10 sm:py-9 md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.11em] text-[#946F29]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C69E52]" />
              Effective Date: December 20, 2026
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#DCE6F2] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#314761] transition-colors hover:border-[#1D63B8] hover:text-[#1D63B8] print:hidden"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>

          <h1 className="mt-3 editorial-serif text-[36px] sm:text-[46px] font-normal leading-[1.08] text-[#0F2D54]">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>

          <p className="mt-3 max-w-[68ch] text-[15.5px] sm:text-[16px] leading-[1.65] text-[#314761]">
            {isPrivacy ? (
              <>
                Meridian Coverage Group LLC (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
                &ldquo;our&rdquo;) respects your privacy and explains below how we
                collect, use, share, and protect information submitted through our website
                and intake forms.
              </>
            ) : (
              <>
                By accessing this website or submitting an intake form to Meridian
                Coverage Group LLC, you agree to these Terms of Service.
              </>
            )}
          </p>

          {/* Privacy At-a-Glance Highlights */}
          {isPrivacy && (
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                { Icon: ShieldCheck, text: 'No data-broker selling' },
                { Icon: Lock, text: 'Encrypted in transit' },
                { Icon: MessageSquareOff, text: 'Reply STOP anytime' },
              ].map(({ Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 rounded-[10px] border border-[#DCE6F2] bg-white px-3.5 py-2.5 text-[13.5px] font-semibold text-[#0F2D54]"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#1D63B8]" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          )}

          {/* Quick Jump Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2 print:hidden">
            <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#64778F] mr-1">
              Jump to:
            </span>
            {sections.map((sec, idx) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className="rounded-full border border-[#DCE6F2] bg-white px-3 py-1 text-[12.5px] font-medium text-[#314761] transition-colors hover:border-[#1D63B8] hover:text-[#1D63B8]"
              >
                {idx + 1}. {sec.label}
              </button>
            ))}
          </div>
        </div>

        {/* Numbered Content Sections */}
        <div className="divide-y divide-[#E7EEF6] px-5 sm:px-10 md:px-12">
          {sections.map((sec, idx) => (
            <section
              key={sec.id}
              id={sec.id}
              className="py-7 sm:py-8 scroll-mt-24 grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-1 pt-0.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF6EB] border border-[#E5D4AF] text-[12px] font-bold text-[#8A6520] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="sm:col-span-11 max-w-[68ch]">
                <h2 className="editorial-serif text-[25px] sm:text-[27px] leading-snug text-[#0F2D54]">
                  {sec.title}
                </h2>
                <div className="mt-2.5 text-[15px] sm:text-[15.5px] leading-[1.72] text-[#314761] break-words">
                  {sec.body}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Subtle Contact Footer Note Inside Card */}
        <div className="border-t border-[#E7EEF6] bg-[#F8FAFD] px-5 py-5 sm:px-10 md:px-12 text-[13.5px] text-[#465A73]">
          Questions about this {isPrivacy ? 'Privacy Policy' : 'document'}? Contact{' '}
          <a
            href="mailto:support@meridiancoveragegroup.com"
            className="font-semibold text-[#1D63B8] hover:underline"
          >
            support@meridiancoveragegroup.com
          </a>
          {isPrivacy && ' and include the phone number submitted so we can locate your record.'}
        </div>
      </article>

      {/* Bottom quick return CTA */}
      <div className="mt-8 flex flex-col gap-3 rounded-[14px] border border-[#DCE6F2] bg-[#F4F7FB] p-5 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <p className="text-[14.5px] font-medium text-[#314761]">
          Ready to check health insurance, private, life, dental, or vision options?
        </p>
        <button
          type="button"
          onClick={() => onBackHome('home', 'get-quotes')}
          className="group inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-[8px] bg-[#1D63B8] px-6 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#154F97]"
        >
          <span>Get Quotes</span>
          <ChevronRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2.4}
          />
        </button>
      </div>
    </main>
  );
}
