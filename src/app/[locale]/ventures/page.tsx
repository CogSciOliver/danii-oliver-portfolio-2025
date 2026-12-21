import { Flex, Heading, Text } from '@/once-ui/components';
import { Mailchimp } from '@/components';

import { siteOrigin, renderContent } from '@/app/resources';
import { Link, routing } from '@/i18n/routing';
import JsonLd from '@/components/JsonLd';
import { createGraph, entityIds, personEntity, ref, websiteEntity, organizationEntities, methodologyEntities, publicationEntities, historicalEntities, serviceEntities, type SemanticEntity } from '@/app/resources/structuredData';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { Endeavors } from '@/components/ventures/Endeavors';

const venturesUrl = (locale: string) =>
  `${siteOrigin}${locale === routing.defaultLocale ? '' : `/${locale}`}/ventures`;

const directory = [
  { title: "Organizations and enterprises", entities: organizationEntities.filter((entity) => entity["@id"] !== entityIds.marketReader) },
  { title: "Professional affiliations", entities: organizationEntities.filter((entity) => entity["@id"] === entityIds.marketReader) },
  { title: "Technologies and methodologies", entities: methodologyEntities },
  { title: "Publications and authorship", entities: publicationEntities },
  { title: "Historical archives and independent press", entities: historicalEntities },
];

const directoryEntities = [
  ...directory.flatMap((section) => section.entities),
  ...serviceEntities,
];

function EntityEntry({ entity }: { entity: SemanticEntity }) {
  const description = typeof entity.description === "string" ? entity.description : undefined;
  const url = typeof entity.url === "string" ? entity.url : undefined;
  const links = Array.isArray(entity.sameAs) ? entity.sameAs.filter((value): value is string => typeof value === "string") : [];
  const founder = (entity.founder as { "@id"?: string } | undefined)?.["@id"] === entityIds.person;
  const creator = (entity.creator as { "@id"?: string } | undefined)?.["@id"] === entityIds.person;
  const author = (entity.author as { "@id"?: string } | undefined)?.["@id"] === entityIds.person;
  return (
    <Flex direction="column" gap="8" fillWidth>
      <Heading as="h3" variant="heading-strong-l">{entity.name}</Heading>
      {description && <Text variant="body-default-m">{description}</Text>}
      {founder && <Text variant="body-default-s">Founder: {personEntity.name}</Text>}
      {creator && <Text variant="body-default-s">Creator: {personEntity.name}</Text>}
      {author && <Text variant="body-default-s">Author: {personEntity.name}</Text>}
      {typeof entity.foundingDate === "string" && <Text variant="body-default-s">Founded: {entity.foundingDate}</Text>}
      {entity["@id"] === entityIds.marketReader && <Text variant="body-default-s">Professional experience: Chief Product Officer.</Text>}
      {entity["@id"] === entityIds.lifeCyclesYoga && <Text variant="body-default-s">Part of Energy Plane.</Text>}
      {typeof entity.slogan === "string" && <Text variant="body-default-s">{entity.slogan}</Text>}
      {url && <a href={url}>Visit {entity.name}</a>}
      {links.map((link) => <a key={link} href={link}>{new URL(link).hostname}</a>)}
      {entity["@id"] === entityIds.lifeCyclesYoga && (
        <Flex direction="column" gap="12" fillWidth>
          <Heading as="h4" variant="heading-strong-m">Yoga classes and offerings</Heading>
          <Text variant="body-default-m">Contact me to inquire about these Life Cycles Yoga offerings.</Text>
          <ul>
            {serviceEntities.filter((service) =>
              (service.provider as { "@id"?: string } | undefined)?.["@id"] === entityIds.lifeCyclesYoga
            ).map((service) => <li key={service["@id"]}>{service.name}</li>)}
          </ul>
          <a href="mailto:productdesign@daniioliver.com?subject=Life%20Cycles%20Yoga%20Inquiry">Inquire about Life Cycles Yoga</a>
        </Flex>
      )}
    </Flex>
  );
}

export async function generateMetadata(
	{params: {locale}}: { params: { locale: string }}
) {

	unstable_setRequestLocale(locale);
	const t = await getTranslations();
	const { ventures } = renderContent(t);

	const title = ventures.title;
	const description = ventures.description;
	const ogImage = `${siteOrigin}/og?title=${encodeURIComponent(title)}`;
	const canonical = venturesUrl(locale);

	return {
		title,
		description,
		alternates: { canonical },
		openGraph: {
			title,
			description,
			type: 'website',
			url: canonical,
			images: [
				{
					url: ogImage,
					alt: title,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [ogImage],
		},
	};
}

export default function Ventures(
	{ params: {locale}}: { params: { locale: string }}
) {
	unstable_setRequestLocale(locale);

	const t = useTranslations();
	const { ventures, newsletter } = renderContent(t);
    return (
        <Flex
			fillWidth maxWidth="s"
			direction="column">
            <JsonLd data={createGraph(personEntity, websiteEntity, ...directoryEntities, {
                '@type': 'CollectionPage',
                '@id': `${venturesUrl(locale)}#webpage`,
                name: ventures.title,
                description: ventures.description,
                url: venturesUrl(locale),
                inLanguage: locale,
                isPartOf: ref(entityIds.website),
                about: ref(entityIds.person),
                publisher: ref(entityIds.person),
                mentions: directoryEntities.map((entity) => ref(entity["@id"])),
            })} />
            <Heading
                marginBottom="l"
                variant="display-strong-s">
                {ventures.title}
            </Heading>
            <Flex direction="column" gap="xl" fillWidth marginBottom="40">
              {directory.map((section) => (
                <Flex key={section.title} direction="column" gap="l" fillWidth>
                  <Heading as="h2" variant="display-strong-s">{section.title}</Heading>
                  {section.title === "Historical archives and independent press" && (
                    <Link href="/media">Explore the full media archive and speaking inquiries</Link>
                  )}
                  {section.entities.map((entity) => <EntityEntry key={entity["@id"]} entity={entity} />)}
                </Flex>
              ))}
            </Flex>
            <Heading as="h2" marginBottom="l" variant="display-strong-s">Community engagement</Heading>
			<Flex
				fillWidth flex={1} direction="column">
				<Endeavors range={[1,4]} locale={locale} thumbnail/>
				<Endeavors range={[5]} columns="2" locale={locale}/>
			</Flex>
            {newsletter.display && (
                <Mailchimp newsletter={newsletter} />
            )}
        </Flex>
    );
}
