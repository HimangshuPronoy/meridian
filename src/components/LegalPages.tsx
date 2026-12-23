import {
  ArrowLeft,
  Shield,
  FileText,
  Lock,
  MessageSquareOff,
  ShieldCheck,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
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

const CONTACT_EMAIL = 'meridiancoveragegroup@gmail.com';
const CONTACT_PHONE_DISPLAY = '(773) 647-6575';
const CONTACT_PHONE_HREF = 'tel:+17736476575';
const AGENCY_LICENSE = 'L139720';
const AGENCY_ADDRESS = '4230 NW 107th Ave, Apt 3501, Doral, FL 33178';

const PRIVACY_SECTIONS: LegalSectionItem[] = [
  {
    id: 'privacy-collect',
    label: 'Information We Collect',
    title: 'Information We Collect',
    body: (
      <p>
        We collect the following information when you submit a quote or contact form:
        first name, last name, phone number, state, ZIP code, household size, annual
        household income range (Under $15k, $15k–$30k, $30k–$50k, $50k–$75k, $75k–$100k,
        or $100k+), TCPA/SMS opt-in status and timestamp, and basic technical/attribution
        data (referring URL, UTM parameters, IP address, browser/device type, and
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
        We use your information to connect you with a licensed representative for health
        insurance (Marketplace and private options), life, dental, or vision coverage;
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
      <div className="space-y-3.5">
        <p>
          We do not sell personal information to third parties or data brokers. We may
          share data strictly with service providers (such as our CRM, SMS/telephony,
          hosting, and secure storage vendors) and authorized insurance carriers as needed
          to respond to your request or comply with the law.
        </p>
        <p>
          No mobile information will be shared with third parties or affiliates for
          marketing or promotional purposes. Information sharing to subcontractors in
          support services, such as customer service, is permitted. All other use case
          categories exclude text messaging originator opt-in data and consent; this
          information will not be shared with any third parties.
        </p>
      </div>
    ),
  },
  {
    id: 'privacy-sms',
    label: 'SMS & Opt-Out',
    title: 'SMS / Text Messaging & Opt-Out',
    body: (
      <p>
        If you opt in to receive text messages from Meridian Coverage Group LLC, message
        frequency varies based on your inquiry and policy servicing needs. Message and
        data rates may apply. You can opt out of receiving text messages at any time by
        replying <strong>STOP</strong> to any message. You will receive one confirmation
        message, and no further texts will be sent. Reply <strong>HELP</strong> for
        assistance or contact{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-semibold text-[#1D63B8] hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        .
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
        obligations. To request access, correction, or deletion of your information, email{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-semibold text-[#1D63B8] hover:underline"
        >
          {CONTACT_EMAIL}
        </a>{' '}
        and include the phone number you submitted so we can locate your record.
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
        This website provides general information and intake tools for health insurance
        (Marketplace and private options), life, dental, and vision coverage. Submitting a
        form does not guarantee coverage, subsidy eligibility, pricing, or binding of any
        policy.
      </p>
    ),
  },
  {
    id: 'terms-licensing',
    label: 'Licensing Disclosures',
    title: 'Licensing & Brokerage Disclosures',
    body: (
      <p>
        Meridian Coverage Group LLC (Florida Agency License #: {AGENCY_LICENSE}) operates
        as an independent insurance brokerage. Insurance services and outreach are
        provided by licensed representatives where required by law. Plan availability,
        benefits, rates, and subsidy eligibility depend on your state, eligibility, and
        carrier underwriting rules.
      </p>
    ),
  },
  {
    id: 'terms-comms',
    label: 'Communications',
    title: 'Communications & SMS Program Terms',
    body: (
      <div className="space-y-3">
        <p>
          By checking the optional opt-in box on our forms, you agree to receive
          conversational and policy-service calls and SMS/text messages from Meridian
          Coverage Group LLC regarding your quote inquiry, coverage options, enrollment
          updates, and appointment reminders. Consent is not a condition of purchase.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-[#314761]">
          <li>Message frequency varies.</li>
          <li>Message and data rates may apply.</li>
          <li>
            Reply <strong>STOP</strong> at any time to opt out (you will receive one
            confirmation message).
          </li>
          <li>
            Reply <strong>HELP</strong> for help, or contact us at{' '}
            <a
              href={CONTACT_PHONE_HREF}
              className="font-semibold text-[#1D63B8] hover:underline whitespace-nowrap"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>{' '}
            or{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#1D63B8] hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </li>
          <li>Wireless carriers are not liable for delayed or undelivered messages.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'terms-accuracy',
    label: 'Acceptable Use',
    title: 'Accuracy & Acceptable Use',
    body: (
      <p>
        You agree to provide accurate information and not to use bots, automated scripts,
        or unlawful submissions on this site.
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
        These Terms may be updated at any time by posting a new effective date on this
        page. Continued use of the site constitutes acceptance of the updated Terms.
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
      {/* Top Toolbar */}
      <div className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
      <article className="overflow-hidden rounded-[18px] border border-[#DCE6F2] border-t-[3px] border-t-[#C69E52] bg-white shadow-[0_14px_40px_-24px_rgba(15,50,92,0.18)]">
        {/* Document Header */}
        <div className="bg-[#F8FAFD] border-b border-[#E7EEF6] px-5 py-7 sm:px-10 sm:py-9 md:px-12">
          <h1 className="editorial-serif text-[36px] sm:text-[46px] font-normal leading-[1.08] text-[#0F2D54]">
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
          <div className="mt-6 flex flex-wrap items-center gap-2">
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

        {/* Contact Information + Small Bottom Effective Date */}
        <div className="border-t border-[#E7EEF6] bg-[#F8FAFD] px-5 py-6 sm:px-10 md:px-12">
          <h2 className="editorial-serif text-[22px] text-[#0F2D54]">
            Contact Information
          </h2>
          <div className="mt-2.5 space-y-1.5 text-[14px] text-[#314761]">
            <p className="font-semibold text-[#0F2D54]">Meridian Coverage Group LLC</p>
            <p>Florida Agency License #: {AGENCY_LICENSE}</p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D63B8]" />
              <span>Address: {AGENCY_ADDRESS}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#1D63B8]" />
              <span>
                Phone:{' '}
                <a
                  href={CONTACT_PHONE_HREF}
                  className="font-semibold text-[#1D63B8] hover:underline"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[#1D63B8]" />
              <span>
                Email:{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-[#1D63B8] hover:underline break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </span>
            </p>
          </div>

          <p className="mt-5 pt-4 border-t border-[#E7EEF6] text-[12px] text-[#64778F]">
            Effective Date: December 22, 2026
          </p>
        </div>
      </article>

      {/* Bottom quick return CTA */}
      <div className="mt-8 flex flex-col gap-3 rounded-[14px] border border-[#DCE6F2] bg-[#F4F7FB] p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[14.5px] font-medium text-[#314761]">
          Ready to check options — or speak with a licensed representative at{' '}
          <a
            href={CONTACT_PHONE_HREF}
            className="font-semibold text-[#1D63B8] hover:underline whitespace-nowrap"
          >
            {CONTACT_PHONE_DISPLAY}
          </a>
          ?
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
