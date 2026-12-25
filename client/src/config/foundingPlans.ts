import { APP_GATEWAY_URL } from '@/config/site';

export type FoundingGroup = 'home_pro' | 'crew';

export type PlanCode =
  | 'hp_founding_annual'
  | 'hp_founding_monthly'
  | 'hp_founding_starter'
  | 'hp_founding_annual_full'
  | 'hp_regular_monthly'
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
  crew: FoundingGroupStatus;
}

export const DEFAULT_FOUNDING_AVAILABILITY: FoundingAvailability = {
  home_pro: { open: true, spotsLeft: null },
  crew: { open: true, spotsLeft: null },
};

export function buildAppJoinUrl(planCode: PlanCode): string {
  const base = APP_GATEWAY_URL.replace(/\/+$/, '');
  return `${base}/join?plan=${encodeURIComponent(planCode)}`;
}

export function getAnnualRenewalCopy(price: '$800' | '$200'): string {
  return `Renews automatically each year at ${price} until you cancel. We will remind you 30 days and 7 days before. If a renewal payment fails, you have 14 days to pay and keep this price.`;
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
      home_pro: {
        open: typeof data.home_pro?.open === 'boolean' ? data.home_pro.open : true,
        spotsLeft:
          typeof data.home_pro?.spotsLeft === 'number' && Number.isFinite(data.home_pro.spotsLeft)
            ? Math.max(0, Math.floor(data.home_pro.spotsLeft))
            : null,
      },
      crew: {
        open: typeof data.crew?.open === 'boolean' ? data.crew.open : true,
        spotsLeft:
          typeof data.crew?.spotsLeft === 'number' && Number.isFinite(data.crew.spotsLeft)
            ? Math.max(0, Math.floor(data.crew.spotsLeft))
            : null,
      },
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
