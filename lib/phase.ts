/**
 * Campaign phase system.
 *
 * One codebase serves three phases, selected by the SITE_PHASE env var:
 * - "flagbearer": SLPP internal race; delegates are the main audience.
 * - "general":    general election; all voters, diaspora, volunteers.
 * - "unity":      after the flagbearer race; supports the party's winner.
 *
 * Pages read this on the server. With Cache Components, pages are prerendered
 * at build time, so changing SITE_PHASE requires a rebuild/redeploy.
 */

export const PHASES = ["flagbearer", "general", "unity"] as const;

export type Phase = (typeof PHASES)[number];

const DEFAULT_PHASE: Phase = "flagbearer";

function isPhase(value: string): value is Phase {
  return (PHASES as readonly string[]).includes(value);
}

export function getPhase(): Phase {
  const raw = process.env.SITE_PHASE?.trim().toLowerCase();
  if (!raw) return DEFAULT_PHASE;
  if (isPhase(raw)) return raw;

  console.warn(`[phase] Unknown SITE_PHASE "${raw}", falling back to "${DEFAULT_PHASE}".`);
  return DEFAULT_PHASE;
}

/** True when the given item should be visible in the current phase. */
export function isVisibleInPhase(phases: readonly Phase[], phase: Phase = getPhase()): boolean {
  return phases.includes(phase);
}
