import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreOlive, demoInput } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo extra virgin 500 ml, 4 months, dark and cool", () => {
  const r = scoreOlive(demoInput());
  assert.equal(r.quality_score, 91);          // 95 - 4
  assert.equal(r.smoke_point_c, 190);
  assert.equal(r.tablespoons, 33.3);
  assert.equal(r.kcal, 4420);
  assert.equal(r.polyphenols_mg_kg, 277);     // 320 * 0.965^4
  assert.equal(r.use_fit, "excellent");
  assert.deepEqual(r.warnings, ["rancid_check"]);
});

test("storage and age drag quality down", () => {
  const r = scoreOlive({ grade: "extra_virgin", volume_ml: 750,
    months_since_harvest: 24, storage: "clear_bottle_sun", use: "deep_fry" });
  assert.equal(r.quality_score, 53);          // 95 - 24 - 18
  assert.ok(r.warnings.includes("old_oil"));
  assert.ok(r.warnings.includes("light_heat"));
  assert.ok(r.warnings.includes("wrong_use"));
});

test("pomace suits deep fry, not finishing", () => {
  const fry = scoreOlive({ grade: "pomace", volume_ml: 1000,
    months_since_harvest: 2, storage: "pantry", use: "deep_fry" });
  assert.equal(fry.use_fit, "excellent");
  assert.equal(fry.smoke_point_c, 238);
  const finish = scoreOlive({ grade: "pomace", volume_ml: 1000,
    months_since_harvest: 2, storage: "pantry", use: "finishing" });
  assert.equal(finish.use_fit, "poor");
});

test("validation", () => {
  assert.throws(() => scoreOlive({ ...demoInput(), grade: "lampante" }));
  assert.throws(() => scoreOlive({ ...demoInput(), volume_ml: 0 }));
  assert.throws(() => scoreOlive({ ...demoInput(), storage: "fridge" }));
  assert.throws(() => scoreOlive({ ...demoInput(), use: "lamp" }));
});

test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
