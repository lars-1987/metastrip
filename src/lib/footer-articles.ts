// The six posts in the footer's Articles column.
//
// Kept apart from blog-data.ts on purpose: the footer is a client component on
// every page, and importing ARTICLES put every post's full text (about 89 KB
// gzipped) into the homepage, tool pages and converter just for six titles.
//
// Chosen by Google clicks over the 90 days to 13 Dec 2026 (MS-13). Titles must
// match blog-data.ts exactly; footer-articles.test.ts checks that.

export interface FooterArticle {
  slug: string;
  title: string;
}

export const FOOTER_ARTICLES: FooterArticle[] = [
  {
    slug: "remove-c2pa-content-credentials-from-image",
    title: "How to Remove C2PA Content Credentials from an Image (and What Happens When You Do)",
  },
  { slug: "does-x-twitter-strip-metadata", title: "Does X (Twitter) Strip Metadata From Photos?" },
  {
    slug: "check-pdf-metadata-confirm-removed",
    title: "How to Check What Metadata Your PDF Contains (and Confirm It’s Actually Gone)",
  },
  {
    slug: "check-c2pa-content-credential-image",
    title: "What Is a C2PA Content Credential? How to Check If Your Image Has One",
  },
  { slug: "gdpr-metadata-compliance", title: "GDPR and File Metadata: What Your Organisation Needs to Know" },
  {
    slug: "content-credentials-vs-watermarking-vs-metadata",
    title: "Content Credentials vs Watermarking vs Metadata Tags: How AI Images Get Marked in 2026",
  },
];
