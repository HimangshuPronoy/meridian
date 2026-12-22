import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Lock,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import {
  HOUSEHOLD_OPTIONS,
  INCOME_OPTIONS,
  US_STATES,
  type CoverageInterest,
} from '../data/siteData';
import {
  CONSENT_COPY,
  collectAttribution,
  submitLeadToCrm,
  type LeadSubmissionResult,
} from '../lib/leadSubmission';
import { MeridianArc, MeridianMark } from './MeridianBrand';

const INTEREST_CHIPS: { id: CoverageInterest; label: string }[] = [
  { id: 'aca-health', label: 'Health Insurance' },
  { id: 'life', label: 'Life' },
  { id: 'dental-vision', label: 'Dental & Vision' },
];

function formatPhone(raw: string) {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

interface IntakeFormSectionProps {
  preselectedInterest?: CoverageInterest | null;
  selectionNonce?: number;
  standalone?: boolean;
  onOpenPrivacy: () => void;
  onBackHome: () => void;
  onSubmittedChange?: (submitted: boolean) => void;
}

export function IntakeFormSection({
  preselectedInterest,
  selectionNonce = 0,
  standalone = false,
  onOpenPrivacy,
  onBackHome,
  onSubmittedChange,
}: IntakeFormSectionProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [zip, setZip] = useState('');
  const [phone, setPhone] = useState('');
  const [householdSize, setHouseholdSize] = useState('');
  const [incomeRange, setIncomeRange] = useState('');
  const [interests, setInterests] = useState<CoverageInterest[]>([]);
  const [optIn, setOptIn] = useState(false); // Explicitly unchecked by default
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LeadSubmissionResult | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preselectedInterest) {
      setResult(null);
      setStep(1);
      onSubmittedChange?.(false);
      setInterests((prev) =>
        prev.includes(preselectedInterest) ? prev : [...prev, preselectedInterest]
      );
    }
  }, [preselectedInterest, selectionNonce, onSubmittedChange]);

  useEffect(() => {
    if (error) {
      errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [error]);

  const toggleInterest = (id: CoverageInterest) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNextStep = () => {
    setError(null);
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter both your first and last name.');
      return;
    }
    if (!stateCode) {
      setError('Please select your state.');
      return;
    }
    if (zip.length !== 5) {
      setError('Please enter a 5-digit ZIP code.');
      return;
    }
    setStep(2);
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      handleNextStep();
      return;
    }

    setError(null);
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit U.S. phone number.');
      return;
    }
    if (!householdSize) {
      setError('Please select your household size.');
      return;
    }
    if (!incomeRange) {
      setError('Please select an annual household income range.');
      return;
    }
    if (!optIn) {
      setError(
        'Please check the consent box so a licensed representative can text or call you with options.'
      );
      return;
    }

    const consentTimestampIso = new Date().toISOString();
    setSubmitting(true);

    const res = await submitLeadToCrm({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone,
      state: stateCode,
      zip,
      householdSize,
      incomeRange,
      coverageInterests: interests,
      tcpaOptIn: true,
      consentText: CONSENT_COPY,
      consentTimestampIso,
      effectiveDateVersion: '2026-12-20',
      attribution: collectAttribution(),
    });

    setSubmitting(false);

    if (!res.ok) {
      setError(res.errorMessage ?? 'Something went wrong. Please try again.');
      return;
    }

    setResult(res);
    onSubmittedChange?.(true);
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetForm = () => {
    setResult(null);
    setStep(1);
    onSubmittedChange?.(false);
    setFirstName('');
    setLastName('');
    setPhone('');
    setStateCode('');
    setZip('');
    setHouseholdSize('');
    setIncomeRange('');
    setInterests([]);
    setOptIn(false);
    setError(null);
  };

  return (
    <section
      id="get-quotes"
      ref={cardRef}
      className={
        standalone
          ? 'mx-auto max-w-[1140px] px-4 sm:px-6 lg:px-8 pt-2 pb-8 scroll-mt-16'
          : 'mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-10 py-6 sm:py-8 scroll-mt-20'
      }
    >
      <div className="overflow-hidden rounded-[18px] border border-[#DCE6F2] bg-white shadow-[0_20px_55px_-28px_rgba(15,50,92,0.2)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left intro rail */}
          <div className="bg-[#0F325C] px-6 py-9 sm:px-10 sm:py-11 lg:col-span-4 lg:py-14 text-white flex flex-col justify-between">
            <div>
              <MeridianMark
                light
                className="h-11 w-11 sm:h-12 sm:w-12 mb-4 sm:mb-5 opacity-95"
              />
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#93C5FD]">
                Free Coverage Check
              </p>
              <h2 className="mt-2.5 editorial-serif text-[34px] sm:text-[42px] font-normal leading-[1.08] text-white">
                Check your{' '}
                <span className="relative inline-block italic pr-1">
                  options
                  <MeridianArc
                    tone="light-gold"
                    inView={false}
                    delay={0.2}
                    className="absolute -bottom-1.5 left-0 w-full h-[10px]"
                  />
                </span>{' '}
                in a minute.
              </h2>
              <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.6] text-white/82">
                Tell us a few quick details and a licensed Meridian Coverage Group
                representative will check health insurance, life, dental, and vision
                availability in your area.
              </p>

              <ul className="mt-6 sm:mt-8 space-y-3 text-[14px] sm:text-[14.5px] text-white/90">
                {[
                  'Compare health insurance, life, dental & vision',
                  'No obligation or binding upon submission',
                  'Consent timestamp recorded with your request',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1D63B8] text-white">
                      <Check className="h-3 w-3" strokeWidth={2.8} />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 sm:mt-10 rounded-[12px] bg-white/8 border border-white/14 p-4 text-[13px] leading-relaxed text-white/82">
              <div className="flex items-center gap-2 font-semibold text-white mb-1">
                <Lock className="h-4 w-4 shrink-0 text-[#DEC07C]" />
                Private &amp; respectful outreach
              </div>
              Submissions are kept private, encrypted in transit, and never sold to data
              brokers. Read our{' '}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="font-semibold underline underline-offset-2 text-white hover:text-[#93C5FD]"
              >
                Privacy Policy
              </button>
              .
            </div>
          </div>

          {/* Right Form Area */}
          <div className="px-4 py-7 sm:px-10 sm:py-10 lg:col-span-8 lg:px-12 lg:py-12">
            {result ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full flex-col items-center justify-center py-8 sm:py-12 text-center"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF5FC] text-[#1D63B8]">
                  <ShieldCheck className="h-8 w-8" strokeWidth={2.2} />
                </span>
                <h3 className="mt-5 editorial-serif text-[32px] sm:text-[38px] leading-tight text-[#0F2D54]">
                  Thanks, {firstName}. You&apos;re all set.
                </h3>
                <p className="mt-3 max-w-[480px] text-[15px] sm:text-[16px] leading-relaxed text-[#465A73]">
                  A licensed rep from{' '}
                  <strong className="text-[#0F2D54]">Meridian Coverage Group</strong>{' '}
                  will text or reach out shortly to go over your options.
                </p>

                <div className="mt-7 w-full max-w-[460px] rounded-[12px] border border-[#DCE6F2] bg-[#F4F7FB] p-4 text-left text-[13px] sm:text-[13.5px] text-[#314761] space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                    <span className="text-[#64778F]">Reference ID</span>
                    <span className="font-semibold text-[#0F2D54] tabular-nums">
                      {result.referenceId}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                    <span className="text-[#64778F]">Consent timestamp</span>
                    <span className="font-medium text-[#0F2D54] tabular-nums break-words">
                      {new Date(result.consentTimestampIso).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-2">
                    <span className="text-[#64778F]">CRM / Sheet routing</span>
                    <span className="font-medium text-[#1D63B8]">
                      {result.deliveredToWebhook
                        ? 'Delivered successfully'
                        : 'Ready (connect VITE_CRM_WEBHOOK_URL)'}
                    </span>
                  </div>
                </div>

                <p className="mt-4 max-w-[440px] text-[12.5px] text-[#64778F]">
                  Submitting this form does not bind or guarantee coverage. You can reply{' '}
                  <strong>STOP</strong> at any time to opt out of texts.
                </p>

                <div className="mt-6 flex w-full max-w-[440px] flex-col gap-2.5 sm:flex-row sm:justify-center">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="min-h-[46px] rounded-[8px] border border-[#DCE6F2] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0F2D54] hover:border-[#1D63B8] hover:text-[#1D63B8]"
                  >
                    Submit another inquiry
                  </button>
                  <button
                    type="button"
                    onClick={onBackHome}
                    className="min-h-[46px] rounded-[8px] bg-[#0F325C] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#17467e]"
                  >
                    Back to top
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Progress Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.08em]">
                    <span className="text-[#1D63B8]">Step {step} of 2</span>
                    <span className="text-[#64778F]">
                      {step === 1 ? 'Your name & ZIP code' : 'Phone & household details'}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E7EEF6]">
                    <div
                      className="h-full rounded-full bg-[#1D63B8] transition-all duration-300"
                      style={{ width: step === 1 ? '50%' : '100%' }}
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 ? (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-5 sm:space-y-6"
                    >
                      <div>
                        <h3 className="editorial-serif text-[28px] sm:text-[32px] leading-tight text-[#0F2D54]">
                          Let&apos;s start with the basics
                        </h3>
                        <p className="mt-1 text-[14px] text-[#465A73]">
                          Tell us who you are and where you&apos;re located so we can
                          check options in your area.
                        </p>
                      </div>

                      {/* Optional Coverage Interests (no Private Health chip under quotes) */}
                      <div>
                        <span className="block text-[13px] font-semibold text-[#314761] mb-2">
                          Coverage you&apos;d like checked{' '}
                          <span className="font-normal text-[#64778F]">(optional)</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {INTEREST_CHIPS.map((chip) => {
                            const active = interests.includes(chip.id);
                            return (
                              <button
                                key={chip.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => toggleInterest(chip.id)}
                                className={`min-h-[42px] rounded-full border px-4 py-1.5 text-[13.5px] font-semibold transition-all ${
                                  active
                                    ? 'border-[#1D63B8] bg-[#EEF5FC] text-[#1D63B8]'
                                    : 'border-[#DCE6F2] bg-white text-[#465A73] hover:border-[#1D63B8]/60'
                                }`}
                              >
                                {active ? '✓ ' : ''}
                                {chip.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Name Inputs */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="text-[13.5px] font-semibold text-[#10243E]">
                            First Name *
                          </span>
                          <input
                            type="text"
                            required
                            autoComplete="given-name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="Jordan"
                            className="mt-1.5 min-h-[48px] w-full rounded-[8px] border border-[#C9D8EA] bg-white px-4 py-2.5 text-[16px] sm:text-[15px] text-[#10243E] placeholder:text-[#8A9BB0] focus:border-[#1D63B8] focus:ring-2 focus:ring-[#1D63B8]/15 focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="text-[13.5px] font-semibold text-[#10243E]">
                            Last Name *
                          </span>
                          <input
                            type="text"
                            required
                            autoComplete="family-name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Taylor"
                            className="mt-1.5 min-h-[48px] w-full rounded-[8px] border border-[#C9D8EA] bg-white px-4 py-2.5 text-[16px] sm:text-[15px] text-[#10243E] placeholder:text-[#8A9BB0] focus:border-[#1D63B8] focus:ring-2 focus:ring-[#1D63B8]/15 focus:outline-none"
                          />
                        </label>
                      </div>

                      {/* State + ZIP */}
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <label className="block">
                          <span className="text-[13.5px] font-semibold text-[#10243E]">
                            State *
                          </span>
                          <select
                            required
                            value={stateCode}
                            onChange={(e) => setStateCode(e.target.value)}
                            className="mt-1.5 min-h-[48px] w-full rounded-[8px] border border-[#C9D8EA] bg-white px-3 py-2.5 text-[16px] sm:text-[15px] text-[#10243E] focus:border-[#1D63B8] focus:ring-2 focus:ring-[#1D63B8]/15 focus:outline-none"
                          >
                            <option value="">Select</option>
                            {US_STATES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="block">
                          <span className="text-[13.5px] font-semibold text-[#10243E]">
                            ZIP Code *
                          </span>
                          <input
                            type="text"
                            required
                            inputMode="numeric"
                            autoComplete="postal-code"
                            maxLength={5}
                            value={zip}
                            onChange={(e) =>
                              setZip(e.target.value.replace(/\D/g, '').slice(0, 5))
                            }
                            placeholder="33101"
                            className="mt-1.5 min-h-[48px] w-full rounded-[8px] border border-[#C9D8EA] bg-white px-4 py-2.5 text-[16px] sm:text-[15px] text-[#10243E] placeholder:text-[#8A9BB0] focus:border-[#1D63B8] focus:ring-2 focus:ring-[#1D63B8]/15 focus:outline-none"
                          />
                        </label>
                      </div>

                      {error && (
                        <div
                          ref={errorRef}
                          role="alert"
                          className="flex items-start gap-2 rounded-[8px] border border-[#F5C2C7] bg-[#FDF2F2] px-4 py-3 text-[13.5px] font-medium text-[#8B1E24]"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                        <button
                          type="submit"
                          className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-[8px] sm:rounded-[6px] bg-[#1D63B8] px-8 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_4px_14px_rgba(29,99,184,0.28)] transition-all hover:bg-[#154F97] active:scale-[0.985]"
                        >
                          <span>Continue</span>
                          <ChevronRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            strokeWidth={2.4}
                          />
                        </button>
                        <span className="text-center sm:text-left text-[12.5px] text-[#64778F]">
                          Takes under 60 seconds · Next: household details
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-5 sm:space-y-6"
                    >
                      {/* Compact summary of Step 1 */}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#DCE6F2] bg-[#F4F7FB] px-4 py-2.5 text-[13.5px]">
                        <span className="text-[#314761]">
                          <strong className="text-[#0F2D54]">
                            {firstName} {lastName}
                          </strong>{' '}
                          · {stateCode} {zip}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setError(null);
                            setStep(1);
                          }}
                          className="font-semibold text-[#1D63B8] hover:underline"
                        >
                          Edit
                        </button>
                      </div>

                      {/* Phone Number */}
                      <label className="block">
                        <span className="text-[13.5px] font-semibold text-[#10243E]">
                          Phone Number *
                        </span>
                        <input
                          type="tel"
                          inputMode="tel"
                          required
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(formatPhone(e.target.value))}
                          placeholder="(555) 123-4567"
                          className="mt-1.5 min-h-[48px] w-full rounded-[8px] border border-[#C9D8EA] bg-white px-4 py-2.5 text-[16px] sm:text-[15px] text-[#10243E] placeholder:text-[#8A9BB0] focus:border-[#1D63B8] focus:ring-2 focus:ring-[#1D63B8]/15 focus:outline-none"
                        />
                      </label>

                      {/* Household Members (Selectable Buttons) */}
                      <fieldset>
                        <legend className="text-[13.5px] font-semibold text-[#10243E] mb-2.5">
                          Household Members *
                        </legend>
                        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                          {HOUSEHOLD_OPTIONS.map((opt) => {
                            const active = householdSize === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setHouseholdSize(opt)}
                                className={`min-h-[46px] rounded-[8px] border py-2.5 text-[15px] font-semibold transition-all ${
                                  active
                                    ? 'border-[#1D63B8] bg-[#1D63B8] text-white shadow-[0_4px_12px_rgba(29,99,184,0.22)]'
                                    : 'border-[#DCE6F2] bg-[#F4F7FB] text-[#10243E] hover:border-[#1D63B8]/60 hover:bg-[#EEF5FC] active:bg-[#E3EEF9]'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      {/* Annual Household Income (Selectable Buttons) */}
                      <fieldset>
                        <legend className="text-[13.5px] font-semibold text-[#10243E] mb-2.5">
                          Annual Household Income *
                        </legend>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          {INCOME_OPTIONS.map((opt) => {
                            const active = incomeRange === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setIncomeRange(opt)}
                                className={`min-h-[48px] rounded-[8px] border px-2 sm:px-3 py-2.5 text-[13px] sm:text-[14.5px] font-semibold leading-tight transition-all ${
                                  active
                                    ? 'border-[#1D63B8] bg-[#1D63B8] text-white shadow-[0_4px_12px_rgba(29,99,184,0.22)]'
                                    : 'border-[#DCE6F2] bg-[#F4F7FB] text-[#10243E] hover:border-[#1D63B8]/60 hover:bg-[#EEF5FC] active:bg-[#E3EEF9]'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      {/* Opt-in Checkbox (unchecked by default) */}
                      <div className="rounded-[12px] border border-[#DCE6F2] bg-[#F4F7FB] p-4">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={optIn}
                            onChange={(e) => setOptIn(e.target.checked)}
                            className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#9CB3CD] accent-[#1D63B8] cursor-pointer"
                          />
                          <span className="text-[13px] leading-[1.54] text-[#243952]">
                            {CONSENT_COPY}{' '}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onOpenPrivacy();
                              }}
                              className="font-semibold text-[#1D63B8] underline underline-offset-2 hover:text-[#154F97]"
                            >
                              Privacy Policy
                            </button>
                          </span>
                        </label>
                      </div>

                      {error && (
                        <div
                          ref={errorRef}
                          role="alert"
                          className="flex items-start gap-2 rounded-[8px] border border-[#F5C2C7] bg-[#FDF2F2] px-4 py-3 text-[13.5px] font-medium text-[#8B1E24]"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setError(null);
                            setStep(1);
                          }}
                          className="inline-flex min-h-[46px] items-center justify-center gap-1 rounded-[8px] px-3 py-2 text-[14.5px] font-semibold text-[#465A73] hover:text-[#0F2D54]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="group inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-[8px] sm:rounded-[6px] bg-[#1D63B8] px-8 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_4px_14px_rgba(29,99,184,0.28)] transition-all hover:bg-[#154F97] active:scale-[0.985] disabled:opacity-65 disabled:cursor-not-allowed"
                        >
                          <span>
                            {submitting ? 'Submitting...' : 'Request My Free Options'}
                          </span>
                          {!submitting && (
                            <ChevronRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                              strokeWidth={2.4}
                            />
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
