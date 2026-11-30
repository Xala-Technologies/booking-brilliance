import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BYER } from "@/content/lokalerByer";

const PRERENDER = readFileSync("scripts/prerender.mjs", "utf8");
const ROUTE = "/lokaler-til-leie/oslo";

function routeBlock(route: string): string {
  const at = PRERENDER.indexOf(`route: "${route}"`);
  expect(at, `no prerender entry for ${route}`).toBeGreaterThan(-1);
  const end = PRERENDER.indexOf("\n  },", at);
  expect(end, `unterminated block for ${route}`).toBeGreaterThan(-1);
  return PRERENDER.slice(at, end);
}

function prerenderedFAQ(route: string): Array<{ q: string; a: string }> {
  const block = routeBlock(route);
  const faqStart = block.indexOf("faq: [");
  expect(faqStart, `no FAQ block for ${route}`).toBeGreaterThan(-1);
  const faq = block.slice(faqStart);
  return [...faq.matchAll(/q:\s*"((?:[^"\\]|\\.)*)"\s*,\s*a:\s*"((?:[^"\\]|\\.)*)"/g)].map(
    (m) => ({
      q: m[1].replace(/\\"/g, '"'),
      a: m[2].replace(/\\"/g, '"'),
    }),
  );
}

function prerenderedTitle(route: string): string {
  const match = /title:\s*"((?:[^"\\]|\\.)*)"/.exec(routeBlock(route));
  expect(match, `no title for ${route}`).toBeTruthy();
  return match![1];
}

function prerenderedDescription(route: string): string {
  const block = routeBlock(route);
  const match = /description:\s*\n\s*"((?:[^"\\]|\\.)*)"/.exec(block);
  expect(match, `no description for ${route}`).toBeTruthy();
  return match![1];
}

describe("lokaler-til-leie/oslo prerender metadata matches BYER.oslo", () => {
  const oslo = BYER.oslo;

  it("title matches", () => {
    expect(prerenderedTitle(ROUTE)).toBe(oslo.title);
  });

  it("description matches", () => {
    expect(prerenderedDescription(ROUTE)).toBe(oslo.description);
  });

  it("FAQ question and answer pairs match", () => {
    const pageFaq = oslo.faq.map(({ question, answer }) => ({
      q: question,
      a: answer,
    }));
    expect(prerenderedFAQ(ROUTE)).toEqual(pageFaq);
  });
});