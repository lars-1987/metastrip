import { describe, expect, it } from "vitest";
import { SEO_PAGE_CONFIGS } from "./seo-configs";
import { TRANSLATED_TOOL_SLUGS, messagesFor } from "./i18n";
import { RELATED_TOOLS, TOOL_PAGES, relatedTools } from "./related-tools";

const toolSlugs = TOOL_PAGES.map((t) => t.slug) as string[];

describe("RELATED_TOOLS", () => {
  it("covers every tool page, and only tool pages", () => {
    const pages = [...Object.keys(SEO_PAGE_CONFIGS), "heic-to-jpg"].sort();
    expect(toolSlugs.slice().sort()).toEqual(pages);
    expect(Object.keys(RELATED_TOOLS).sort()).toEqual(pages);
  });

  it.each(Object.entries(RELATED_TOOLS))("%s never links to itself or repeats a tool", (slug, related) => {
    expect(related).not.toContain(slug);
    expect(new Set(related).size).toBe(related.length);
  });

  it.each(toolSlugs)("%s gets two or three related tools in English", (slug) => {
    const links = relatedTools(slug, "en");
    expect(links.length).toBeGreaterThanOrEqual(2);
    expect(links.length).toBeLessThanOrEqual(3);
    for (const l of links) expect(l.href).toBe(`/${l.slug}`);
  });

  it.each(["es", "de"] as const)("translated %s pages get two or three related tools, all translated", (locale) => {
    const names = messagesFor(locale).footer.toolLinks;
    for (const slug of TRANSLATED_TOOL_SLUGS) {
      const links = relatedTools(slug, locale, names);
      expect(links.length, slug).toBeGreaterThanOrEqual(2);
      expect(links.length, slug).toBeLessThanOrEqual(3);
      for (const l of links) {
        expect(TRANSLATED_TOOL_SLUGS as readonly string[]).toContain(l.slug);
        expect(l.href).toBe(`/${locale}/${l.slug}`);
        expect(l.label).toBe(names[l.slug as keyof typeof names]);
      }
    }
  });
});
