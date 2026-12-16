import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import worker from "../dist/server/index.js";
const data = JSON.parse(readFileSync("app/data/profile.json", "utf8"));
test("Currículo e navegação renderizados pelo Vinext", async () => {
  const res = await worker.fetch(
    new Request(data.site, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
    { waitUntil() {} },
  );
  assert.equal(res.status, 200);
  const html = await res.text();
  for (const value of [
    data.name,
    data.pdf,
    data.linkedin,
    data.github,
    "Graduação não concluída",
    ...data.jobs.map((j) => j[2]),
    ...data.projects.map((p) => p.title),
  ])
    assert.ok(html.includes(value), value);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(html.includes('id="' + id + '"'));
});
test("Arquivos e metadados", () => {
  for (const file of [
    data.pdf,
    "/og.png",
    "/favicon.svg",
    "/leonardo.webp",
    ...data.projects.flatMap((p) =>
      Object.keys(p.images).map((i) => "/projects/" + i + ".webp"),
    ),
  ])
    assert.ok(existsSync("public" + file), file);
  const html = readFileSync("index.html", "utf8");
  assert.ok(html.includes(data.site));
  assert.equal(JSON.parse(html.match(/ld\+json">([^<]+)/)[1]).name, data.name);
});
