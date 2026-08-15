import assert from "node:assert/strict";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);

async function render(pathname = "/") {
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(pathname, "https://riograndense.test"), {
      headers: { accept: "text/html", host: "riograndense.test" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the institutional home", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Guri/);
  assert.match(html, /Teimoso/);
  assert.match(html, /Campeão Gaúcho/);
  assert.match(html, /1939/);
  assert.match(html, /arte-guri-teimoso\.png/);
  assert.match(html, /117 anos de história/);
  assert.doesNotMatch(html, /home-hero|Torquato Pontes/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Starter Project/);
});

test("renders every primary route", async () => {
  const routes = [
    ["/clube", /O clube do/],
    ["/historia", /O tempo passa/],
    ["/noticias", /Notícias/],
    ["/estadio", /Torquato/],
    ["/noticias/1939-o-ano-do-titulo-gaucho", /o ano em que o Riograndense conquistou o Rio Grande do Sul/],
  ];

  for (const [pathname, expected] of routes) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(await response.text(), expected, pathname);
  }
});
