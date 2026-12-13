'use client';

// Billing is mock-only on the free tier — there's no /billing/plan endpoint and no plan
// up/downgrade. Everyone is on free; this stays as a thin stub so the shell + billing page
// keep their shape. The real plan/gating rig lives on the paid product.
export type PlanInfo = { plan: string; planUpdatedAt: string | null };

export function usePlan(): { data: PlanInfo } {
  return { data: { plan: 'free', planUpdatedAt: null } };
}

export function isPro(_plan: string): boolean {
  return false;
}
