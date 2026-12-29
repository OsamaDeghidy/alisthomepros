'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck, Users } from 'lucide-react';
import {
  DEFAULT_FOUNDING_AVAILABILITY,
  MONTHLY_PRICING_TABLE,
  buildAppJoinUrl,
  fetchFoundingAvailability,
  getAnnualRenewalCopy,
  getMonthlyPricingByGroup,
  trackFoundingEvent,
  type FoundingAvailability,
  type FoundingGroup,
  type PlanCode,
} from '@/config/foundingPlans';

interface PlanCard {
  code: PlanCode;
  name: string;
  price: string;
  cadence: string;
  description: string;
  cta: string;
  highlight?: boolean;
  annualRenewalPrice?: '$800' | '$200';
}

const contractorPricing = getMonthlyPricingByGroup('home_pro');
const subcontractorPricing = getMonthlyPricingByGroup('subcontractor');
const crewPricing = getMonthlyPricingByGroup('crew');

const HOME_PRO_FOUNDING_PLANS: PlanCard[] = [
  {
    code: 'hp_founding_annual',
    name: 'Annual deal',
    price: '$800',
    cadence: 'a year',
    description: `Compare with $${contractorPricing.foundingMonthly * 12} a year at the founding monthly rate.`,
    cta: 'Choose Annual Deal',
    highlight: true,
    annualRenewalPrice: '$800',
  },
  {
    code: 'hp_founding_monthly',
    name: 'Founding monthly',
    price: `$${contractorPricing.foundingMonthly}`,
    cadence: 'a month',
    description: `Your rate stays locked while you remain a member. The standard price after launch is $${contractorPricing.standardMonthly} a month.`,
    cta: 'Choose Founding Monthly',
  },
  {
    code: 'hp_founding_starter',
    name: 'Starter',
    price: '$600',
    cadence: 'today',
    description: `Covers your first three months. Month four is free, then $${contractorPricing.foundingMonthly} a month.`,
    cta: 'Choose Starter',
  },
];

const HOME_PRO_REGULAR_PLANS: PlanCard[] = [
  {
    code: 'hp_regular_monthly',
    name: 'Standard monthly',
    price: `$${contractorPricing.standardMonthly}`,
    cadence: 'a month',
    description: 'Founding Home Pro spots are closed. Join at the standard monthly rate.',
    cta: 'Join Home Pro',
    highlight: true,
  },
];

const SUBCONTRACTOR_FOUNDING_PLANS: PlanCard[] = [
  {
    code: 'sub_founding_monthly',
    name: 'Proposed founding monthly',
    price: `$${subcontractorPricing.foundingMonthly}`,
    cadence: 'a month',
    description: `Monthly option only (no annual or Starter plan offered). Proposed standard rate is $${subcontractorPricing.standardMonthly} a month. Rates are provisional pending final approval.`,
    cta: 'Join as a Trade Business',
    highlight: true,
  },
];

const SUBCONTRACTOR_REGULAR_PLANS: PlanCard[] = [
  {
    code: 'sub_regular_monthly',
    name: 'Proposed standard monthly',
    price: `$${subcontractorPricing.standardMonthly}`,
    cadence: 'a month',
    description: 'Founding Subcontractor spots are closed. Monthly rate shown is provisional pending final approval.',
    cta: 'Join as a Trade Business',
    highlight: true,
  },
];

const CREW_FOUNDING_PLANS: PlanCard[] = [
  {
    code: 'crew_founding_annual',
    name: 'Annual deal',
    price: '$200',
    cadence: 'a year',
    description: `Compare with $${crewPricing.foundingMonthly * 12} a year at the founding monthly rate.`,
    cta: 'Choose Annual Deal',
    highlight: true,
    annualRenewalPrice: '$200',
  },
  {
    code: 'crew_founding_monthly',
    name: 'Founding monthly',
    price: `$${crewPricing.foundingMonthly}`,
    cadence: 'a month',
    description: `Your rate stays locked while you remain a member. The standard price after launch is $${crewPricing.standardMonthly} a month.`,
    cta: 'Choose Founding Monthly',
  },
];

const CREW_REGULAR_PLANS: PlanCard[] = [
  {
    code: 'crew_regular_monthly',
    name: 'Standard monthly',
    price: `$${crewPricing.standardMonthly}`,
    cadence: 'a month',
    description: 'Founding Crew spots are closed. Join at the standard monthly rate.',
    cta: 'Join Crew',
    highlight: true,
  },
];

function groupFromLocation(): FoundingGroup {
  if (typeof window === 'undefined') return 'home_pro';
  const hash = window.location.hash.toLowerCase();
  const roleParam = new URLSearchParams(window.location.search).get('role')?.toLowerCase();
  const value = hash || (roleParam ? `#${roleParam}` : '');
  if (value === '#subcontractor' || value === '#sub') return 'subcontractor';
  if (value === '#crew') return 'crew';
  return 'home_pro';
}

function hashForGroup(group: FoundingGroup): string {
  if (group === 'subcontractor') return '#subcontractor';
  if (group === 'crew') return '#crew';
  return '#home-pro';
}

export default function FoundingMembersPage() {
  const [group, setGroup] = useState<FoundingGroup>('home_pro');
  const [availability, setAvailability] = useState<FoundingAvailability>(DEFAULT_FOUNDING_AVAILABILITY);

  useEffect(() => {
    setGroup(groupFromLocation());
    const onHashChange = () => setGroup(groupFromLocation());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let active = true;
    fetchFoundingAvailability().then((next) => {
      if (active) setAvailability(next);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSelectGroup = (nextGroup: FoundingGroup) => {
    setGroup(nextGroup);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', hashForGroup(nextGroup));
    }
  };

  const currentStatus = availability[group];
  const plans =
    group === 'home_pro'
      ? currentStatus.open
        ? HOME_PRO_FOUNDING_PLANS
        : HOME_PRO_REGULAR_PLANS
      : group === 'subcontractor'
        ? currentStatus.open
          ? SUBCONTRACTOR_FOUNDING_PLANS
          : SUBCONTRACTOR_REGULAR_PLANS
        : currentStatus.open
          ? CREW_FOUNDING_PLANS
          : CREW_REGULAR_PLANS;

  useEffect(() => {
    trackFoundingEvent('founding_plan_view', {
      group,
      isOpen: currentStatus.open,
      planSet: currentStatus.open ? 'founding' : 'regular',
    });
  }, [group, currentStatus.open]);

  const heroTitle =
    group === 'home_pro'
      ? 'Become a Founding Home Pro'
      : group === 'subcontractor'
        ? 'Become a Founding Subcontractor'
        : 'Become a Founding Crew Member';

  const heroDescription = currentStatus.open
    ? group === 'home_pro'
      ? 'One payment of $800 covers your whole year. Renew on time and your price stays $800.'
      : group === 'subcontractor'
        ? 'Monthly option for specialized trade businesses. Proposed rates are $100/month founding and $225/month standard (provisional pending final approval).'
        : 'One payment of $200 covers your whole year. Renew on time and your price stays $200.'
    : group === 'home_pro'
      ? 'Founding Home Pro spots are currently closed. You can join at the standard monthly rate.'
      : group === 'subcontractor'
        ? 'Founding Subcontractor spots are currently closed. You can join at the provisional standard monthly rate.'
        : 'Founding Crew Member spots are currently closed. You can join at the standard monthly rate.';

  return (
    <div className="bg-[#fcfdff] dark:bg-gray-950 min-h-screen text-gray-950 dark:text-white pb-28">
      {/* Hero */}
      <section className="bg-gray-950 text-white py-28 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600 rounded-full blur-[180px] opacity-15 -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/15 border border-primary-500/25 text-primary-400 rounded-full text-xs font-black uppercase tracking-widest mb-8">
            <Users className="w-4 h-4 text-[#B8960C]" />
            Founding Members
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tighter leading-tight mb-6">
            {heroTitle}
          </h1>

          <p className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto font-medium leading-relaxed mb-10">
            {heroDescription}
          </p>

          {/* Home Pro / Subcontractor / Crew Switch */}
          <div
            role="tablist"
            aria-label="Membership type"
            className="inline-flex flex-wrap justify-center p-1.5 rounded-2xl bg-white/10 border border-white/15 gap-1"
          >
            {[
              { id: 'home_pro' as FoundingGroup, label: 'Home Pro (Contractor)' },
              { id: 'subcontractor' as FoundingGroup, label: 'Subcontractor*' },
              { id: 'crew' as FoundingGroup, label: 'Crew Member' },
            ].map((tab) => {
              const selected = group === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectGroup(tab.id)}
                  className={`px-5 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9b535] ${
                    selected
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Only display remaining spots when loaded live from the app */}
          {currentStatus.open && currentStatus.spotsLeft !== null && (
            <p className="mt-6 text-xs font-black uppercase tracking-widest text-[#B8960C]">
              {currentStatus.spotsLeft} {currentStatus.spotsLeft === 1 ? 'spot' : 'spots'} left
            </p>
          )}
        </div>
      </section>

      {/* Plans Grid */}
      <section className="px-4 -mt-12 relative z-20">
        <div
          className={`mx-auto grid gap-8 ${
            plans.length === 3
              ? 'max-w-6xl grid-cols-1 lg:grid-cols-3'
              : plans.length === 2
                ? 'max-w-4xl grid-cols-1 md:grid-cols-2'
                : 'max-w-xl grid-cols-1'
          }`}
        >
          {plans.map((plan) => {
            const href = buildAppJoinUrl(plan.code);
            return (
              <div
                key={plan.code}
                className={`bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 md:p-10 border shadow-xl flex flex-col ${
                  plan.highlight
                    ? 'border-primary-600 ring-4 ring-primary-500/10'
                    : 'border-gray-200 dark:border-gray-800'
                }`}
              >
                {plan.highlight && currentStatus.open && (
                  <span className="self-start mb-5 px-4 py-1.5 rounded-full bg-primary-600 text-white text-[10px] font-black uppercase tracking-widest">
                    {group === 'subcontractor' ? 'Monthly Only · Provisional' : 'Best Value'}
                  </span>
                )}
                <h2 className="text-2xl font-black tracking-tight text-gray-950 dark:text-white mb-4">
                  {plan.name}
                </h2>
                <div className="mb-5 flex items-baseline gap-2">
                  <span className="text-5xl font-black text-gray-950 dark:text-white">{plan.price}</span>
                  <span className="text-sm font-bold text-gray-500 dark:text-gray-400">{plan.cadence}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-medium leading-relaxed mb-8 flex-1">
                  {plan.description}
                </p>

                <Link
                  href={href}
                  target="_blank"
                  onClick={() =>
                    trackFoundingEvent('founding_plan_click', {
                      group,
                      planCode: plan.code,
                      destination: href,
                    })
                  }
                  className={`w-full py-4 px-6 rounded-2xl font-black text-xs uppercase tracking-widest text-center inline-flex items-center justify-center gap-2 transition-all ${
                    plan.highlight
                      ? 'bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-600/20'
                      : 'bg-gray-950 dark:bg-white text-white dark:text-gray-950 hover:bg-primary-600 dark:hover:bg-primary-400'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {plan.annualRenewalPrice && (
                  <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                    {getAnnualRenewalCopy(plan.annualRenewalPrice)}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Shared Monthly Comparison Table */}
        <div className="max-w-4xl mx-auto mt-14 overflow-hidden rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm">
          <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-800">
            <h2 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">
              Monthly Membership Comparison
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-100 dark:border-gray-800 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                <tr>
                  <th className="px-6 py-3 font-black">Membership</th>
                  <th className="px-6 py-3 font-black text-right">Founding</th>
                  <th className="px-6 py-3 font-black text-right">Standard</th>
                  <th className="px-6 py-3 font-black text-right">Savings/mo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {MONTHLY_PRICING_TABLE.map((row) => (
                  <tr
                    key={row.group}
                    className={
                      group === row.group
                        ? 'bg-primary-50/50 dark:bg-primary-950/30 font-bold'
                        : ''
                    }
                  >
                    <td className="px-6 py-4">
                      {row.label}
                      {row.provisional ? '*' : ''}
                    </td>
                    <td className="px-6 py-4 text-right font-black text-primary-600 dark:text-primary-400">
                      ${row.foundingMonthly}/mo
                    </td>
                    <td className="px-6 py-4 text-right">${row.standardMonthly}/mo</td>
                    <td className="px-6 py-4 text-right text-success-600 dark:text-success-400 font-bold">
                      ${row.savingsMonthly}/mo
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-6 py-3 text-xs text-gray-500 dark:text-gray-400 border-t border-gray-100 dark:border-gray-800">
            * Both Subcontractor rates are provisional and subject to final approval. Monthly options only are currently listed for Subcontractor.
          </p>
        </div>

        {/* Required Disclosure Note */}
        <div className="max-w-3xl mx-auto mt-10 p-6 md:p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-center space-y-3">
          <p className="text-sm md:text-base font-medium text-gray-700 dark:text-gray-300 italic">
            {group === 'home_pro'
              ? 'Founding Home Pros get priority on new jobs that match their license, trade and service area. Membership does not guarantee jobs or income.'
              : group === 'subcontractor'
                ? 'Membership does not guarantee jobs or income. Direct property owner work requires no license unless covered by a verified Contractor license.'
                : 'Membership does not guarantee work or income. Crew members cannot take jobs that require a contractor license.'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            Signup and payment are handled in the A-List app. No payments are collected on this website.
          </p>
        </div>

        {/* Membership Rules Summary */}
        <div className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            'Price lock: Founding monthly members keep their founding rate while they remain active.',
            'Annual renewal: Renews each year at $800 (Home Pro) or $200 (Crew) if paid on time.',
            '14-day grace period: If a renewal fails, you have 14 days to pay and keep the deal.',
            'No surprise charges: We never move you to monthly or full annual pricing automatically.',
          ].map((rule) => (
            <div
              key={rule}
              className="flex items-start gap-3 p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
            >
              <Check className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium leading-relaxed">{rule}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto mt-12 flex flex-wrap items-center justify-center gap-6">
          <Link
            href={`/pricing${hashForGroup(group)}`}
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:underline"
          >
            Back to Membership Overview
          </Link>
          <Link
            href="/verification"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary-600 dark:text-primary-400 hover:underline"
          >
            <ShieldCheck className="w-4 h-4" />
            Read our Verification Standards
          </Link>
        </div>
      </section>
    </div>
  );
}
