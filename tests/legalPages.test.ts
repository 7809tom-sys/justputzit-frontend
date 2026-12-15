import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "..");
const read = (relative: string) => readFileSync(resolve(root, relative), "utf8");

const pages = {
  privacy: { source: read("client/src/pages/Privacy.tsx"), minSections: 10 },
  terms: { source: read("client/src/pages/Terms.tsx"), minSections: 14 },
};

describe("customer-facing legal pages", () => {
  for (const [name, { source, minSections }] of Object.entries(pages)) {
    it(`${name} uses the shared legal layout with a complete, anchored table of contents`, () => {
      expect(source).toContain("LegalPageLayout");
      expect(source).toContain('EFFECTIVE_DATE = "December 14, 2026"');

      const tocIds = [...source.matchAll(/\{ id: "([a-z-]+)", label: /g)].map((match) => match[1]);
      const sectionIds = [...source.matchAll(/<LegalSection id="([a-z-]+)"/g)].map((match) => match[1]);
      expect(tocIds.length).toBeGreaterThanOrEqual(minSections);
      expect(sectionIds).toEqual(tocIds);
    });

    it(`${name} has no draft, template, or internal review language`, () => {
      expect(source).not.toMatch(/DRAFT — pending owner\/legal review/i);
      expect(source).not.toMatch(/This Privacy Policy is a template/i);
      expect(source).not.toMatch(/please have a lawyer review/i);
      expect(source).not.toMatch(/Legal Disclaimer/i);
      expect(source).not.toContain("pending owner/legal review");
      expect(source).not.toContain("under the age of 13");
    });
  }

  it("keeps the core contact and age commitments in both documents", () => {
    for (const { source } of Object.values(pages)) {
      expect(source).toContain("support@justputzit.com");
      expect(source).toContain("18 years of age or older");
      expect(source).toContain("tel:+12622213103");
    }
    expect(pages.terms.source).toContain("meet in a public place");
    expect(pages.terms.source).toContain("State of Wisconsin");
  });
});
