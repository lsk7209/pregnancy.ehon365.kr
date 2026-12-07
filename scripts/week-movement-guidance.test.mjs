import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";

const page = readFileSync(new URL("../src/app/pregnancy/[week]/page.tsx", import.meta.url), "utf8");

test("week guide distinguishes urgent movement changes from routine prenatal care", () => {
  const text = page.match(/<section[^>]+aria-labelledby="when-to-call-maternity"[^>]*>[\s\S]+?<\/section>/)?.[0];
  assert.ok(text);
  for (const marker of ["태동을 느껴 오다가", "다음 진료일이나 다음 날을 기다리지 말고", "즉시 연락", "가정용 태아 심음 측정기", "your-babys-movements/", "hearher/maternal-warning-signs/index.html"]) {
    assert.ok(text.includes(marker), marker);
  }
  assert.ok(page.indexOf(text) < page.indexOf("<FetalDevelopment"));
  assert.match(page, /canonical: `\/pregnancy\/\$\{week\}`/);
});