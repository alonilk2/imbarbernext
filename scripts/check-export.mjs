import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("out/index.html", "utf8");
assert.match(html, /<html[^>]+lang="he"/);
assert.doesNotMatch(html, /<img[^>]+maps\.googleapis\.com\/maps\/api\/staticmap/i);
assert.match(html, /href="tel:\+972527481028"/);
assert.doesNotMatch(html, /name="(?:satisfied|changeWhat|futureVision|whyLiterature|whyImAcademy)"/);

if (process.env.NEXT_PUBLIC_SITE_PREVIEW === "true" || (process.env.NEXT_PUBLIC_APPLICATION_FORM_ENABLED === "true" &&
    process.env.NEXT_PUBLIC_APPLICATION_CONTROLLER?.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.NEXT_PUBLIC_APPLICATION_PRIVACY_EMAIL?.trim() ?? "") && process.env.NEXT_PUBLIC_APPLICATION_SERVICE_ID &&
    process.env.NEXT_PUBLIC_APPLICATION_TEMPLATE_ID && process.env.NEXT_PUBLIC_APPLICATION_PUBLIC_KEY)) {
  assert.match(html, /aria-describedby="application-privacy"/);
  assert.match(html, /id="application-privacy"/);
  const controls = [...html.matchAll(/<input[^>]+name="([^"]+)"/g)].map((match) => match[1]).sort();
  assert.deepEqual(controls, ["email", "name", "phone"]);
  for (const field of controls) {
    assert.match(html, new RegExp(`<label for="application-${field}"`));
  }
  assert.match(html, /<input[^>]+type="tel"/);
  assert.match(html, /<input[^>]+type="email"/);
  assert.match(html, /role="status"/);
  assert.match(html, /role="alert"/);
} else {
  assert.doesNotMatch(html, /<form[\s>]/);
}
console.log("Static export checks passed (privacy gate, fields, labels, accessible status and no automatic map request).");
