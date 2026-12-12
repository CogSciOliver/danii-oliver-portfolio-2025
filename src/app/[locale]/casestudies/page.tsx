import { getPosts } from "@/app/utils/utils";
import JsonLd from "@/components/JsonLd";
import { createGraph, entityIds, personEntity, ref, websiteEntity } from "@/app/resources/structuredData";
import { canonicalUrl } from "@/app/resources/pageStructuredData";
import { Flex, Heading } from '@/once-ui/components';
import { Mailchimp } from '@/components';
import { Posts } from '@/components/casestudies/Posts';
import { siteOrigin, renderContent } from '@/app/resources'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';

export async function generateMetadata(
	{params: {locale}}: { params: { locale: string }}
) {

	unstable_setRequestLocale(locale);
	const t = await getTranslations();
	const { casestudies } = renderContent(t);

	const title = casestudies.title;
	const description = casestudies.description;
	const ogImage = `${siteOrigin}/og?title=${encodeURIComponent(title)}`;

	return {
		alternates: { canonical: canonicalUrl(locale, "/casestudies") },
		title,
		description,
		openGraph: {
			title,
			description,
			type: 'website',
			url: canonicalUrl(locale, "/casestudies"),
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

export default function CaseStudies(
	{ params: {locale}}: { params: { locale: string }}
) {
	unstable_setRequestLocale(locale);

	const t = useTranslations();
	const { casestudies, newsletter } = renderContent(t);
    const allProjects = getPosts(["src", "app", "[locale]", "casestudies", "posts", locale]);
    return (
        <Flex
			fillWidth maxWidth="s"
			direction="column">
            <JsonLd data={createGraph(personEntity, websiteEntity, {
                "@type": "CollectionPage",
                "@id": `${canonicalUrl(locale, "/casestudies")}#webpage`,
                name: casestudies.title,
                description: casestudies.description,
                url: canonicalUrl(locale, "/casestudies"),
                inLanguage: locale,
                isPartOf: ref(entityIds.website),
                publisher: ref(entityIds.person),
                hasPart: allProjects.map((post) => ({
                    "@type": "WebPage",
                    "@id": `${canonicalUrl(locale, `/casestudies/${post.slug}`)}#webpage`,
                    name: post.metadata.title,
                    url: canonicalUrl(locale, `/casestudies/${post.slug}`),
                })),
            })} />
            <Heading
                marginBottom="l"
                variant="display-strong-s">
                {casestudies.title}
            </Heading>
			<Flex
				fillWidth flex={1} direction="column">
				<Posts range={[1,4]} locale={locale} thumbnail/>
				<Posts range={[5]} columns="2" locale={locale}/>
			</Flex>
            {newsletter.display && (
                <Mailchimp newsletter={newsletter} />
            )}
        </Flex>
    );
}
