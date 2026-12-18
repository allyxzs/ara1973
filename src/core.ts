// Olive oil tasting core: grades, freshness score, storage and use fit.
export interface OliveInput {
  grade: string; volume_ml: number; months_since_harvest: number;
  storage: string; use: string;
}
export interface OliveResult {
  grade: string; volume_ml: number; quality_score: number;
  smoke_point_c: number; tablespoons: number; kcal: number;
  polyphenols_mg_kg: number; use_fit: string; warnings: string[];
}

interface GradeSpec { quality: number; smoke: number; polyphenols: number }

const GRADES: Record<string, GradeSpec> = {
  extra_virgin: { quality: 95, smoke: 190, polyphenols: 320 },
  virgin: { quality: 85, smoke: 199, polyphenols: 180 },
  refined_blend: { quality: 65, smoke: 220, polyphenols: 60 },
  pomace: { quality: 45, smoke: 238, polyphenols: 25 },
};
const STORAGE_PENALTY: Record<string, number> = {
  dark_cool: 0, pantry: 4, near_stove: 12, clear_bottle_sun: 18,
};
// use_fit matrix: grade -> use -> fit label
const FIT: Record<string, Record<string, string>> = {
  extra_virgin: { finishing: "excellent", salad: "excellent", saute: "good", deep_fry: "wasteful" },
  virgin: { finishing: "good", salad: "good", saute: "good", deep_fry: "ok" },
  refined_blend: { finishing: "poor", salad: "ok", saute: "excellent", deep_fry: "excellent" },
  pomace: { finishing: "poor", salad: "poor", saute: "good", deep_fry: "excellent" },
};

export function demoInput(): OliveInput {
  return { grade: "extra_virgin", volume_ml: 500, months_since_harvest: 4,
           storage: "dark_cool", use: "finishing" };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function scoreOlive(input: OliveInput): OliveResult {
  const spec = GRADES[input.grade];
  if (!spec) throw new Error("unknown grade: " + input.grade);
  if (!(input.volume_ml > 0) || input.volume_ml > 10000)
    throw new Error("volume_ml must be in (0, 10000]");
  if (!(input.months_since_harvest >= 0) || input.months_since_harvest > 120)
    throw new Error("months_since_harvest must be in [0, 120]");
  const penalty = STORAGE_PENALTY[input.storage];
  if (penalty === undefined) throw new Error("unknown storage: " + input.storage);
  const fit = FIT[input.grade][input.use];
  if (!fit) throw new Error("unknown use: " + input.use);
  const quality = Math.max(5, Math.round(
    spec.quality - input.months_since_harvest * 1.0 - penalty));
  const polyphenols = Math.round(spec.polyphenols *
    Math.pow(0.965, input.months_since_harvest) * (1 - penalty / 100));
  const warnings: string[] = [];
  if (input.months_since_harvest > 18) warnings.push("old_oil");
  if (penalty >= 12) warnings.push("light_heat");
  if (fit === "poor" || fit === "wasteful") warnings.push("wrong_use");
  warnings.push("rancid_check");
  return {
    grade: input.grade, volume_ml: input.volume_ml, quality_score: quality,
    smoke_point_c: spec.smoke, tablespoons: round1(input.volume_ml / 15),
    kcal: Math.round(input.volume_ml * 8.84), polyphenols_mg_kg: polyphenols,
    use_fit: fit, warnings,
  };
}
