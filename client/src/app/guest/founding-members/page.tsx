'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck, Users } from 'lucide-react';
import {
  DEFAULT_FOUNDING_AVAILABILITY,
  buildAppJoinUrl,
  fetchFoundingAvailability,
  getAnnualRenewalCopy,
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

const HOME_PRO_FOUNDING_PLANS: PlanCard[] = [
  {
    code: 'hp_founding_annual',
    name: 'Annual deal',
    price: '$800',
    cadence: 'a year',
    description: 'Compare with $2,400 a year at the founding monthly rate.',
    cta: 'Choose Annual Deal',
    highlight: true,
    annualRenewalPrice: '$800',
  },
  {
    code: 'hp_founding_monthly',
    name: 'Founding monthly',
    price: '$200',
    cadence: 'a month',
    description: 'Your rate stays locked while you remain a member. The regular price after launch is $450 a month.',
    cta: 'Choose Founding Monthly',
  },
  {
    code: 'hp_founding_starter',
    name: 'Starter',
    price: '$600',
    cadence: 'today',
    description: 'Covers your first three months. Month four is free, then $200 a month.',
    cta: 'Choose Starter',
  },
];

const HOME_PRO_REGULAR_PLANS: PlanCard[] = [
  {
    code: 'hp_regular_monthly',
    name: 'Regular monthly',
    price: '$450',
    cadence: 'a month',
    description: 'Founding Home Pro spots are closed. Join at the regular monthly rate.',
    cta: 'Join Home Pro',
    highlight: true,
  },
];

const CREW_FOUNDING_PLANS: PlanCard[] = [
  {
    code: 'crew_founding_annual',
    name: 'Annual deal',
    price: '$200',
    cadence: 'a year',
    description: 'Compare with $600 a year at the founding monthly rate.',
    cta: 'Choose Annual Deal',
    highlight: true,
    annualRenewalPrice: '$200',
  },
  {
    code: 'crew_founding_monthly',
    name: 'Founding monthly',
    price: '$50',
    cadence: 'a month',
    description: 'Your rate stays locked while you remain a member. The regular price after launch is $75 a month.',
    cta: 'Choose Founding Monthly',
  },
];

const CREW_REGULAR_PLANS: PlanCard[] = [
  {
    code: 'crew_regular_monthly',
    name: 'Regular monthly',
    price: '$75',
    cadence: 'a month',
    description: 'Founding Crew spots are closed. Join at the regular monthly rate.',
    cta: 'Join Crew',
    highlight: true,
  },
];

export default function FoundingMembersPage() {
  const [group, setGroup] = useState<FoundingGroup>('home_pro');
  const [availability, setAvailability] = useState<FoundingAvailability>(DEFAULT_FOUNDING_AVAILABILITY);

  useEffect(() => {
    let active = true;
    fetchFoundingAvailability().then((next) => {
      if (active) setAvailability(next);
    });
    return () => {
      active = false;
    };
  }, []);

  const currentStatus = availability[group];
  const isHomePro = group === 'home_pro';
  const plans = isHomePro
    ? currentStatus.open
      ? HOME_PRO_FOUNDING_PLANS
      : HOME_PRO_REGULAR_PLANS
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
            {isHomePro ? 'Become a Founding Home Pro' : 'Become a Founding Crew Member'}
          </h1>

          <p className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto font-medium leading-relaxed mb-10">
            {currentStatus.open
              ? isHomePro
                ? 'One payment of $800 covers your whole year. Renew on time and your price stays $800.'
                : 'One payment of $200 covers your whole year. Renew on time and your price stays $200.'
              : isHomePro
                ? 'Founding Home Pro spots are currently closed. You can join at the regular monthly rate.'
                : 'Founding Crew Member spots are currently closed. You can join at the regular monthly rate.'}
          </p>

          {/* Home Pro / Crew Switch */}
          <div
            role="tablist"
            aria-label="Membership type"
            className="inline-flex p-1.5 rounded-2xl bg-white/10 border border-white/15"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isHomePro}
              onClick={() => setGroup('home_pro')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                isHomePro
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Home Pro
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isHomePro}
              onClick={() => setGroup('crew')}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                !isHomePro
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Crew Member
            </button>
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
        <div className={`mx-auto grid gap-8 ${plans.length === 3 ? 'max-w-6xl grid-cols-1 lg:grid-cols-3' : plans.length === 2 ? 'max-w-4xl grid-cols-1 md:grid-cols-2' : 'max-w-xl grid-cols-1'}`}>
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
                    Best Value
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

        {/* Required Disclosure Note */}
        <div className="max-w-3xl mx-auto mt-14 p-6 md:p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-center space-y-3">
          <p className="text-sm md:text-base font-medium text-gray-700 dark:text-gray-300 italic">
            {isHomePro
              ? 'Founding Home Pros get priority on new jobs that match their license, trade and service area. Membership does not guarantee jobs or income.'
              : 'Membership does not guarantee work or income. Crew members cannot take jobs that require a contractor license.'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            Signup and payment are handled in the A-List app. No payments are collected on this website.
          </p>
        </div>

        {/* Membership Rules Summary */}
        <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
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

        <div className="max-w-2xl mx-auto mt-12 text-center">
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
