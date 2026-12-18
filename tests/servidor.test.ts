import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo and POST /api/olive", async () => {
  const server = criarServidor(0);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json() as
      { ok: boolean; agente: string; porta: number };
    assert.deepEqual(health, { ok: true, agente: "ara1973", porta: port });
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json() as
      { grade: string };
    assert.equal(demo.grade, "extra_virgin");
    const res = await fetch("http://127.0.0.1:" + port + "/api/olive", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({"grade":"pomace","volume_ml":1000,"months_since_harvest":2,"storage":"pantry","use":"deep_fry"}),
    });
    const body = await res.json() as { smoke_point_c: number };
    assert.equal(body.smoke_point_c, 238);
  } finally {
    server.close();
  }
});
