import assert from "node:assert/strict";
import { access, readFile, readdir, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Andrés Ceferino — Senior Software Engineer/);
  assert.match(html, /Proyectos destacados/);
  assert.match(html, /Experiencia/);
  assert.match(html, /PediatricCore/);
  assert.match(html, /TramaCita/);
  assert.match(html, /MovilPay/);
  assert.match(html, /https:\/\/mentepediatrapp\.com/);
  assert.match(html, /github\.com\/amceferino/);
  assert.match(html, /linkedin\.com\/in\/andresceferino/);
  assert.match(html, /mailto:andrescefe@gmail\.com/);
  // Private repositories and the phone number must stay out of the public page.
  assert.doesNotMatch(html, /pediatricCore"|beauty_salon_core|cefeDev\/auction|320 478/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
  assert.match(html, /profile\.jpg/);
  assert.doesNotMatch(html, /_vinext\/image/);
});

test("keeps the project documentation and knowledge boundaries", async () => {
  const [agents, architecture, rag, files] = await Promise.all([
    readFile(new URL("AGENTS.md", root), "utf8"),
    readFile(new URL("docs/architecture.md", root), "utf8"),
    readFile(new URL("docs/rag.md", root), "utf8"),
    readdir(new URL("docs/knowledge/", root), { recursive: true }),
  ]);

  assert.match(agents, /status: draft/);
  assert.match(architecture, /Sin base de datos, autenticación, chat/);
  assert.match(rag, /status: published/);
  assert.ok(files.includes("profile.md"));
  assert.ok(files.includes("projects"));
  const profile = await stat(new URL("../public/profile.jpg", import.meta.url));
  assert.ok(profile.size < 100_000, "profile image should stay lightweight");
  await access(new URL(".agents/skills/portfolio-content/SKILL.md", root));
  await access(new URL(".agents/skills/rag-maintenance/SKILL.md", root));
});
