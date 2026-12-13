import { siteOrigin } from "./config";
import { routing } from "@/i18n/routing";
import { entityIds, entityRegistry, ref } from "./structuredData";

export function canonicalUrl(locale: string, path: string) {
  return `${siteOrigin}${locale === routing.defaultLocale ? "" : `/${locale}`}${path}`;
}

export function articleImage(title: string, image?: string) {
  return image
    ? new URL(image, siteOrigin).href
    : `${siteOrigin}/og?title=${encodeURIComponent(title)}`;
}

// Subject mappings describe the content of the existing published MDX files.
// Unknown slugs deliberately receive no inferred subject.
const subjects: Record<string, string[]> = {
  "work/chiva-ai-cloud-saas": [entityIds.chiva],
  "work/market-reader": [entityIds.marketReader],
  "work/market-reader-cicd": [entityIds.marketReader],
  "casestudies/chiva-mental-performance-ai": [entityIds.chiva],
  "casestudies/chiva-registration-security": [entityIds.chiva],
  "casestudies/market-reader-cicd": [entityIds.marketReader],
};

export function articleSubjects(section: string, slug: string) {
  const ids = subjects[`${section}/${slug}`] ?? [];
  return entityRegistry.filter((entity) => ids.includes(entity["@id"]));
}

export function articleEntity(
  locale: string,
  section: string,
  post: { slug: string; metadata: { title: string; summary: string; publishedAt: string; image?: string; images: string[] } },
  related = articleSubjects(section, post.slug),
) {
  const url = canonicalUrl(locale, `/${section}/${post.slug}`);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    name: post.metadata.title,
    headline: post.metadata.title,
    description: post.metadata.summary,
    datePublished: post.metadata.publishedAt,
    image: articleImage(post.metadata.title, post.metadata.image || post.metadata.images[0]),
    url,
    inLanguage: locale,
    mainEntityOfPage: ref(`${url}#webpage`),
    isPartOf: ref(entityIds.website),
    author: ref(entityIds.person),
    publisher: ref(entityIds.person),
    ...(related.length ? { about: related.map((entity) => ref(entity["@id"])) } : {}),
  };
}
