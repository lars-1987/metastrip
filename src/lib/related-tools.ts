import { TRANSLATED_TOOL_SLUGS, type Locale, type TranslatedToolSlug } from "./i18n";

/** Every tool page, with its English name. The footer's Tools column lists
 *  them in this order. */
export const TOOL_PAGES = [
  { slug: "remove-metadata-from-photos", label: "Remove metadata from photos" },
  { slug: "heic-to-jpg", label: "HEIC to JPG converter" },
  { slug: "strip-exif-data", label: "Strip EXIF data" },
  { slug: "remove-gps-location-from-photos", label: "Remove GPS from photos" },
  { slug: "remove-author-from-pdf", label: "Remove author from PDF" },
  { slug: "check-pdf-metadata", label: "Check PDF metadata" },
  { slug: "strip-metadata-from-word-document", label: "Strip Word document metadata" },
  { slug: "remove-c2pa-metadata", label: "Remove C2PA metadata" },
  { slug: "remove-content-credentials-linkedin", label: "Remove LinkedIn CR label" },
  { slug: "remove-ai-metadata", label: "Remove AI metadata" },
  { slug: "remove-metadata-before-sharing", label: "Remove metadata before sharing" },
] as const;

export type ToolSlug = (typeof TOOL_PAGES)[number]["slug"];

/** Related tools for each tool page, most relevant first (MS-13 C2). A page
 *  shows the first three that exist in its language, so the lists run longer
 *  than three where the Spanish and German pages need a fallback. */
export const RELATED_TOOLS: Record<ToolSlug, ToolSlug[]> = {
  "remove-metadata-from-photos": ["remove-gps-location-from-photos", "strip-exif-data", "heic-to-jpg"],
  "heic-to-jpg": ["remove-metadata-from-photos", "remove-gps-location-from-photos", "strip-exif-data"],
  "strip-exif-data": ["remove-gps-location-from-photos", "remove-metadata-from-photos", "remove-ai-metadata"],
  "remove-gps-location-from-photos": ["strip-exif-data", "remove-metadata-from-photos", "remove-metadata-before-sharing"],
  "remove-author-from-pdf": ["check-pdf-metadata", "strip-metadata-from-word-document", "remove-metadata-before-sharing", "remove-metadata-from-photos"],
  "check-pdf-metadata": ["remove-author-from-pdf", "strip-metadata-from-word-document", "remove-metadata-before-sharing"],
  "strip-metadata-from-word-document": ["remove-author-from-pdf", "check-pdf-metadata", "remove-metadata-before-sharing", "remove-metadata-from-photos"],
  "remove-c2pa-metadata": ["remove-ai-metadata", "remove-content-credentials-linkedin", "remove-metadata-from-photos", "strip-exif-data"],
  "remove-content-credentials-linkedin": ["remove-c2pa-metadata", "remove-ai-metadata", "remove-metadata-before-sharing"],
  "remove-ai-metadata": ["remove-c2pa-metadata", "remove-content-credentials-linkedin", "strip-exif-data"],
  "remove-metadata-before-sharing": ["remove-gps-location-from-photos", "remove-metadata-from-photos", "remove-author-from-pdf"],
};

export interface RelatedLink {
  slug: ToolSlug;
  label: string;
  href: string;
}

const EN_LABELS = Object.fromEntries(TOOL_PAGES.map((t) => [t.slug, t.label])) as Record<ToolSlug, string>;

/** Up to three related tools for a page, in the page's language. English pages
 *  can link to any tool; Spanish and German pages only to tools translated into
 *  that language, named with `translatedNames` (the footer's tool names). */
export function relatedTools(
  slug: string,
  locale: Locale,
  translatedNames?: Record<TranslatedToolSlug, string>,
): RelatedLink[] {
  const related = RELATED_TOOLS[slug as ToolSlug] ?? [];
  const links: RelatedLink[] = [];
  for (const target of related) {
    if (locale === "en") {
      links.push({ slug: target, label: EN_LABELS[target], href: `/${target}` });
    } else if ((TRANSLATED_TOOL_SLUGS as readonly string[]).includes(target) && translatedNames) {
      links.push({ slug: target, label: translatedNames[target as TranslatedToolSlug], href: `/${locale}/${target}` });
    }
    if (links.length === 3) break;
  }
  return links;
}
