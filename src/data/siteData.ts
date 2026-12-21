export type CoverageInterest = 'aca-health' | 'private-health' | 'life' | 'dental-vision';

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL',
  'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME',
  'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH',
  'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI',
  'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI',
  'WY',
];

export const HOUSEHOLD_OPTIONS = ['1', '2', '3', '4', '5', '6+'];

export const INCOME_OPTIONS = [
  'Under $15k',
  '$15k–$30k',
  '$30k–$50k',
  '$50k–$75k',
  '$75k–$100k',
  '$100k+',
];

export const HEALTH_OPTIONS = [
  {
    id: 'aca',
    badge: 'Marketplace',
    title: 'ACA Marketplace Plans',
    description:
      'Income-based subsidies may lower monthly premiums and out-of-pocket costs. Includes essential health benefits and coverage for pre-existing conditions.',
    points: [
      'Subsidy eligibility check based on household size & income',
      'Bronze, Silver, Gold & Catastrophic plan tiers',
      'Open Enrollment & Special Enrollment Period guidance',
    ],
  },
  {
    id: 'private',
    badge: 'Off-Exchange',
    title: 'Private Health Options',
    description:
      'Alternative individual and family health plans outside the marketplace for households seeking broader doctor networks or year-round flexibility.',
    points: [
      'Year-round options depending on state & qualification',
      'Compare PPO-style and flexible deductible structures',
      'Side-by-side comparison against ACA plan costs',
    ],
  },
];

export const SUPPLEMENTAL_OPTIONS = [
  {
    id: 'life' as const,
    title: 'Life Insurance',
    subtitle: 'Protect what matters most',
    description:
      'Term life, whole life, and final-expense policies tailored to your family budget, mortgage, and long-term goals.',
  },
  {
    id: 'dental' as const,
    title: 'Dental Coverage',
    subtitle: 'Preventive & major care',
    description:
      'Cleanings, exams, fillings, crowns, and family orthodontics across easy-to-use national provider networks.',
  },
  {
    id: 'vision' as const,
    title: 'Vision Coverage',
    subtitle: 'Exams, glasses & contacts',
    description:
      'Low monthly add-ons covering annual eye exams, frames, lenses, and contact lens allowances for the whole household.',
  },
];

export const PROCESS_STEPS = [
  {
    number: 1,
    icon: 'questions' as const,
    title: 'Answer a few quick questions',
    description:
      'Share your ZIP code, household size, and rough income range in under a minute — no long paperwork needed.',
  },
  {
    number: 2,
    icon: 'review' as const,
    title: 'A licensed rep checks your options',
    description:
      'An independent representative compares ACA marketplace, private health, life, dental, and vision plans available in your state.',
  },
  {
    number: 3,
    icon: 'enroll' as const,
    title: 'Text or call to compare & enroll',
    description:
      'Review clear side-by-side pricing by text or quick phone call, ask anything, and enroll only when you feel ready.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What types of insurance does Meridian Coverage Group LLC help with?',
    answer:
      'We operate as an independent brokerage focused on ACA Marketplace health plans, private health options, life insurance, dental coverage, and vision coverage. Availability varies by state, carrier, and eligibility.',
  },
  {
    question: 'How do I know if I qualify for ACA subsidies?',
    answer:
      'ACA premium tax credits depend on your state, household size, and estimated annual household income. When you share those basics in our intake form, a licensed representative can check potential subsidy savings and compare them against private options.',
  },
  {
    question: 'Does submitting the form lock me into buying a plan?',
    answer:
      'Never. Submitting the intake form simply lets a licensed representative prepare options for you to review. Form submission does not guarantee coverage, subsidy eligibility, pricing, or policy binding.',
  },
  {
    question: 'Can we just text instead of jumping on a long phone call?',
    answer:
      'Yes. If you check the opt-in box, we can reach out by text first so you can review options at your own pace and schedule a quick call whenever it is convenient. Reply STOP anytime to opt out.',
  },
  {
    question: 'How is my information kept private?',
    answer:
      'Submissions are kept private, encrypted in transit, and restricted to authorized representatives and service providers needed to respond to your inquiry and maintain consent records. We do not sell personal information as a data broker.',
  },
  {
    question: 'Is there an extra fee to work with a licensed rep?',
    answer:
      'No. If you choose to enroll in a plan, the insurance carrier typically pays the brokerage a standard commission. Plan premiums are regulated and do not cost more when you enroll with our help.',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  tag: string;
  quote: string;
  tone: 'blue' | 'ice' | 'white' | 'video-paul' | 'video-carlos';
  caption?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'david',
    name: 'David & Maya',
    tag: 'ACA Family Plan',
    quote: 'They texted clear side-by-side numbers in plain English — no pushy scripts.',
    caption: 'Plain-English options right over text.',
    tone: 'video-paul',
  },
  {
    id: 'hannah',
    name: 'Hannah',
    tag: 'Health, Dental & Vision',
    quote:
      '"Comparing deductibles alone felt exhausting. A Meridian rep checked our pediatricians, estimated our subsidy options clearly, and helped us add affordable dental and vision too."',
    tone: 'ice',
  },
  {
    id: 'trevor',
    name: 'Trevor',
    tag: 'Self-Employed Consultant',
    quote:
      '"One quick form, a thoughtful text follow-up, and clear comparisons between ACA and private plans — easily the smoothest enrollment experience we have had."',
    tone: 'blue',
  },
  {
    id: 'sonia',
    name: 'Sonia',
    tag: 'Term Life & Vision',
    quote:
      '"Zero endless spam calls. Just one patient licensed rep who walked through every question and respected our monthly budget."',
    tone: 'white',
  },
  {
    id: 'marco',
    name: 'Marco',
    tag: 'Private Health Plan',
    quote: 'Saved us hours of guesswork weighing private vs. marketplace plans.',
    caption: 'Hours of guesswork turned into one calm call.',
    tone: 'video-carlos',
  },
];
