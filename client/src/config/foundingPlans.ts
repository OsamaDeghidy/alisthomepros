import { APP_GATEWAY_URL } from '@/config/site';

export type FoundingGroup = 'home_pro' | 'subcontractor' | 'crew';

export type PlanCode =
  | 'hp_founding_annual'
  | 'hp_founding_monthly'
  | 'hp_founding_starter'
  | 'hp_founding_annual_full'
  | 'hp_regular_monthly'
  | 'sub_founding_monthly'
  | 'sub_regular_monthly'
  | 'crew_founding_annual'
  | 'crew_founding_monthly'
  | 'crew_founding_annual_full'
  | 'crew_regular_monthly';

export interface FoundingGroupStatus {
  open: boolean;
  spotsLeft: number | null;
}

export interface FoundingAvailability {
  home_pro: FoundingGroupStatus;
  subcontractor: FoundingGroupStatus;
  crew: FoundingGroupStatus;
}

export interface MonthlyPricingRow {
  group: FoundingGroup;
  label: string;
  shortLabel: string;
  anchor: string;
  foundingMonthly: number;
  standardMonthly: number;
  savingsMonthly: number;
  provisional?: boolean;
  foundingPlanCode: PlanCode;
  regularPlanCode: PlanCode;
}

/**
 * Single shared monthly membership pricing source (December 28, 2026 directive).
 * Subcontractor rates are provisional and editable pending final owner approval.
 */
export const MONTHLY_PRICING_TABLE: MonthlyPricingRow[] = [
  {
    group: 'home_pro',
    label: 'Home Pro – Contractor',
    shortLabel: 'Contractor',
    anchor: '#home-pro',
    foundingMonthly: 200,
    standardMonthly: 450,
    savingsMonthly: 250,
    provisional: false,
    foundingPlanCode: 'hp_founding_monthly',
    regularPlanCode: 'hp_regular_monthly',
  },
  {
    group: 'subcontractor',
    label: 'Home Pro – Subcontractor',
    shortLabel: 'Subcontractor',
    anchor: '#subcontractor',
    foundingMonthly: 100,
    standardMonthly: 225,
    savingsMonthly: 125,
    provisional: true,
    foundingPlanCode: 'sub_founding_monthly',
    regularPlanCode: 'sub_regular_monthly',
  },
  {
    group: 'crew',
    label: 'Crew Member',
    shortLabel: 'Crew Member',
    anchor: '#crew',
    foundingMonthly: 50,
    standardMonthly: 100,
    savingsMonthly: 50,
    provisional: false,
    foundingPlanCode: 'crew_founding_monthly',
    regularPlanCode: 'crew_regular_monthly',
  },
];

export function getMonthlyPricingByGroup(group: FoundingGroup): MonthlyPricingRow {
  return (
    MONTHLY_PRICING_TABLE.find((row) => row.group === group) ??
    MONTHLY_PRICING_TABLE[0]
  );
}

export const DEFAULT_FOUNDING_AVAILABILITY: FoundingAvailability = {
  home_pro: { open: true, spotsLeft: null },
  subcontractor: { open: true, spotsLeft: null },
  crew: { open: true, spotsLeft: null },
};

export function buildAppJoinUrl(planCode: PlanCode): string {
  const base = APP_GATEWAY_URL.replace(/\/+$/, '');
  return `${base}/join?plan=${encodeURIComponent(planCode)}`;
}

export function getAnnualRenewalCopy(price: '$800' | '$200'): string {
  return `Renews automatically each year at ${price} until you cancel. We will remind you 30 days and 7 days before. If a renewal payment fails, you have 14 days to pay and keep this price.`;
}

function normalizeStatus(raw: Partial<FoundingGroupStatus> | undefined): FoundingGroupStatus {
  return {
    open: typeof raw?.open === 'boolean' ? raw.open : true,
    spotsLeft:
      typeof raw?.spotsLeft === 'number' && Number.isFinite(raw.spotsLeft)
        ? Math.max(0, Math.floor(raw.spotsLeft))
        : null,
  };
}

/**
 * Fetches live founding-group open/closed status and remaining spots from the app API
 * when NEXT_PUBLIC_FOUNDING_STATUS_URL is configured. Returns null spotsLeft if unavailable
 * so the UI never displays fabricated counts.
 */
export async function fetchFoundingAvailability(): Promise<FoundingAvailability> {
  const endpoint = process.env.NEXT_PUBLIC_FOUNDING_STATUS_URL;
  if (!endpoint) {
    return DEFAULT_FOUNDING_AVAILABILITY;
  }

  try {
    const res = await fetch(endpoint, { cache: 'no-store' });
    if (!res.ok) return DEFAULT_FOUNDING_AVAILABILITY;
    const data = (await res.json()) as Partial<FoundingAvailability>;

    return {
      home_pro: normalizeStatus(data.home_pro),
      subcontractor: normalizeStatus(data.subcontractor),
      crew: normalizeStatus(data.crew),
    };
  } catch {
    return DEFAULT_FOUNDING_AVAILABILITY;
  }
}

export function trackFoundingEvent(
  eventName: 'founding_plan_view' | 'founding_plan_click',
  payload: Record<string, string | boolean | null>
): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(eventName, { detail: payload }));
  const win = window as Window & { dataLayer?: Record<string, unknown>[] };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event: eventName, ...payload });
  }
}
