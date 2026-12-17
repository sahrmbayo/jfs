/**
 * Sierra Leone's 5 regions and 16 districts (2017 administrative boundaries).
 * Proper nouns, so they stay in code rather than the translatable content file.
 */

export const REGIONS = [
  { id: "eastern", name: "Eastern Province", districts: ["Kailahun", "Kenema", "Kono"] },
  { id: "northern", name: "Northern Province", districts: ["Bombali", "Falaba", "Koinadugu", "Tonkolili"] },
  { id: "north-west", name: "North West Province", districts: ["Kambia", "Karene", "Port Loko"] },
  { id: "southern", name: "Southern Province", districts: ["Bo", "Bonthe", "Moyamba", "Pujehun"] },
  { id: "western", name: "Western Area", districts: ["Western Area Rural", "Western Area Urban"] },
] as const;

export const DISTRICTS: readonly string[] = REGIONS.flatMap((r) => r.districts);

/** Form value for supporters living abroad. Label comes from content. */
export const OUTSIDE_SL = "outside-sierra-leone";

export const DISTRICT_FORM_VALUES: readonly string[] = [...DISTRICTS, OUTSIDE_SL];
