import { describe, expect, it } from "vitest";
import { ARTICLES } from "./blog-data";
import { FOOTER_ARTICLES } from "./footer-articles";

describe("FOOTER_ARTICLES", () => {
  it("lists six distinct posts", () => {
    expect(FOOTER_ARTICLES).toHaveLength(6);
    expect(new Set(FOOTER_ARTICLES.map((a) => a.slug)).size).toBe(6);
  });

  it.each(FOOTER_ARTICLES)("$slug exists with the same title as the blog", ({ slug, title }) => {
    const article = ARTICLES.find((a) => a.slug === slug);
    expect(article, `${slug} is not in blog-data.ts`).toBeDefined();
    expect(title).toBe(article!.title);
  });
});
