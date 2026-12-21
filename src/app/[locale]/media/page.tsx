import { Flex, Heading, Text } from "@/once-ui/components";
import { Link } from "@/i18n/routing";
import JsonLd from "@/components/JsonLd";
import { canonicalUrl } from "@/app/resources/pageStructuredData";
import {
  createGraph,
  entityIds,
  mediaEntities,
  personEntity,
  publicationEntities,
  ref,
  websiteEntity,
  type SemanticEntity,
} from "@/app/resources/structuredData";
import { unstable_setRequestLocale } from "next-intl/server";

const title = "Media & Speaking | Danii Oliver";
const description =
  "Independent press, book reviews, interviews, podcasts and media coverage featuring Danii Oliver and their work, plus speaking engagement inquiries.";

const bookingUrl =
  "mailto:productdesign@daniioliver.com?subject=Speaking%20engagement%20or%20media%20inquiry";

const categories = [
  "Book reviews",
  "Interviews and podcasts",
  "Interviews",
  "Press and news coverage",
];

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

function MediaEntry({ entity }: { entity: SemanticEntity }) {
  const url = typeof entity.url === "string" ? entity.url : undefined;
  const publisher = entity.publisher as { name?: string } | undefined;
  const date = typeof entity.datePublished === "string" ? entity.datePublished : undefined;
  const rating = entity.reviewRating as { ratingValue?: number; bestRating?: number } | undefined;

  return (
    <Flex as="article" direction="column" gap="8" fillWidth
      padding="m" background="surface" border="neutral-medium" borderStyle="solid-1" radius="m">
      <Text variant="body-default-s" onBackground="neutral-weak">
        {publisher?.name ?? (url ? new URL(url).hostname.replace(/^www\./, "") : "")}
        {date && !Number.isNaN(Date.parse(date)) && (
          <> · <time dateTime={date}>{dateFormatter.format(new Date(date))}</time></>
        )}
      </Text>
      <Heading as="h3" variant="heading-strong-l">{entity.name}</Heading>
      {typeof entity.description === "string" && (
        <Text variant="body-default-m">{entity.description}</Text>
      )}
      {rating?.ratingValue != null && rating.bestRating != null && (
        <Text variant="body-strong-m">{rating.ratingValue} / {rating.bestRating} stars</Text>
      )}
      {url && <a href={url}>Read {entity.name}</a>}
    </Flex>
  );
}

export function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const canonical = canonicalUrl(locale, "/media");
  const image = `${canonicalUrl(locale, "")}/og?title=${encodeURIComponent(title)}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, type: "website", url: canonical, images: [{ url: image, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function Media({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const canonical = canonicalUrl(locale, "/media");
  // New media formats can be assigned a genre without changing the page layout.
  const grouped = Array.from(new Set([
    ...categories,
    ...mediaEntities.map((entity) => typeof entity.genre === "string" ? entity.genre : "Other media"),
  ])).map((category) => ({
    category,
    entries: mediaEntities.filter((entity) => (entity.genre ?? "Other media") === category)
      .sort((a, b) => String(b.datePublished ?? "").localeCompare(String(a.datePublished ?? ""))),
  })).filter(({ entries }) => entries.length);

  return (
    <Flex direction="column" gap="xl" fillWidth maxWidth="s">
      <JsonLd data={createGraph(personEntity, websiteEntity,
        ...publicationEntities.filter((entity) => entity["@id"] === entityIds.unschoolDiscoveries),
        ...mediaEntities, {
          "@type": "CollectionPage",
          "@id": `${canonical}#webpage`,
          name: title,
          description,
          url: canonical,
          inLanguage: locale,
          isPartOf: ref(entityIds.website),
          about: ref(entityIds.person),
          mentions: mediaEntities.map((entity) => ref(entity["@id"])),
        })} />
      <Flex direction="column" gap="m" fillWidth>
        <Link href="/ventures">Back to Ventures</Link>
        <Heading as="h1" variant="display-strong-l">Media &amp; Speaking</Heading>
        <Text variant="heading-default-l" onBackground="neutral-weak">
          Independent reviews, press coverage, interviews and conversations about my work as a cognitive scientist, engineer and author.
        </Text>
        <a href="#speaking">Speaking and media inquiries</a>
      </Flex>
      {grouped.map(({ category, entries }) => (
        <Flex as="section" key={category} direction="column" gap="m" fillWidth>
          <Heading as="h2" variant="display-strong-s">{category}</Heading>
          {entries.map((entity) => <MediaEntry key={entity["@id"]} entity={entity} />)}
        </Flex>
      ))}
      <Flex as="section" id="speaking" direction="column" gap="m" fillWidth
        padding="l" background="surface" border="brand-medium" borderStyle="solid-1" radius="m">
        <Heading as="h2" variant="display-strong-s">Book a speaking engagement</Heading>
        <Text variant="body-default-m">
          For invitations to speak, participate in panels, appear in interviews or contribute to events, please get in touch to discuss the opportunity.
        </Text>
        <Heading as="h3" variant="heading-strong-l">Areas of inquiry</Heading>
        <ul>
          <li>Human agency, cognition and human development</li>
          <li>Natural learning, unschooling and autonomy</li>
          <li>Technology, engineering and innovation</li>
          <li>Entrepreneurship, authorship and systems thinking</li>
        </ul>
        <Text variant="body-default-m">
          Please include the event or publication name, proposed date, location or virtual format, audience, topic, and available budget or honorarium.
        </Text>
        <a href={bookingUrl}>Email speaking and media inquiries</a>
      </Flex>
    </Flex>
  );
}
