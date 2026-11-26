import { expect, test } from "@playwright/test";

test("Markdown discovery and cached responses work on a production build", async ({
  request,
}) => {
  const home = await request.get("/");
  expect(home.headers().link).toContain(
    '</markdown>; rel="alternate"; type="text/markdown"',
  );
  const page = await request.get("/subjects/mathematics/by-keystage/year2");
  expect(page.headers().link).toContain(
    "</markdown/subjects/mathematics/by-keystage/year2>",
  );

  const path = "/markdown/subjects/mathematics/by-keystage/year2";
  const first = await request.get(path);
  expect(first.status()).toBe(200);
  expect(first.headers()["content-type"]).toContain("text/markdown");
  const body = await first.text();
  expect(body).toContain("$2^2$");
  expect(body).not.toContain("<math");
  const second = await request.get(path, { headers: { Accept: "text/html" } });
  expect(await second.text()).toBe(body);
  expect(second.headers()["content-type"]).toContain("text/markdown");
  expect(second.headers()["x-nextjs-cache"]).toBe("HIT");
});

test("guidance, vocabulary and phonics survive in the HTTP output", async ({
  request,
}) => {
  const history = await request.get(
    "/markdown/subjects/history/by-keystage/ks3/sub-content-descriptor/british-history.ks3.sub-0",
  );
  expect(history.status()).toBe(200);
  expect(await history.text()).toContain(
    "Sample label: K\\-17 on the fictional kite.",
  );
  const languages = await request.get("/markdown/subjects/languages");
  expect(languages.status()).toBe(200);
  const body = await languages.text();
  expect(body).toContain("Graphemes:");
  expect(body).toContain(
    "| English statutory word | French | Spanish | German |",
  );
  expect(body).toContain(
    "French, Spanish and German vocabulary is non-statutory.",
  );
  expect(body).toContain("**Non-statutory phoneme description:**");
  const invalid = await request.get(
    "/markdown/subjects/english/by-keystage/ks99",
  );
  expect(invalid.status()).toBe(404);
});
