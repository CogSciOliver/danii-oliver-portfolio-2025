import JsonLd from "@/components/JsonLd";
import { createGraph, entityIds, personEntity, ref, websiteEntity } from "@/app/resources/structuredData";
import { canonicalUrl } from "@/app/resources/pageStructuredData";
import { getPosts } from "@/app/utils/utils";
import { Flex } from "@/once-ui/components";
import { Projects } from "@/components/work/Projects";
import { siteOrigin, renderContent } from "@/app/resources";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";

export async function generateMetadata({
	params: { locale },
}: {
	params: { locale: string };
}) {
	unstable_setRequestLocale(locale);
	const t = await getTranslations();
	const { work } = renderContent(t);

	const title = work.title;
	const description = work.description;
	const ogImage = `${siteOrigin}/og?title=${encodeURIComponent(title)}`;

	return {
		alternates: { canonical: canonicalUrl(locale, "/work") },
		title,
		description,
		openGraph: {
			title,
			description,
			type: "website",
			url: canonicalUrl(locale, "/work"),
			images: [
				{
					url: ogImage,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [ogImage],
		},
	};
}

export default function Work({
	params: { locale },
}: {
	params: { locale: string };
}) {
	unstable_setRequestLocale(locale);
	let allProjects = getPosts([
		"src",
		"app",
		"[locale]",
		"work",
		"projects",
		locale,
	]);

	const t = useTranslations();
	const { work } = renderContent(t);

	return (
		<Flex
			fillWidth
			maxWidth="m"
			direction="column"
		>
			<JsonLd data={createGraph(personEntity, websiteEntity, {
                "@type": "CollectionPage",
                "@id": `${canonicalUrl(locale, "/work")}#webpage`,
                name: work.title,
                description: work.description,
                url: canonicalUrl(locale, "/work"),
                inLanguage: locale,
                isPartOf: ref(entityIds.website),
                publisher: ref(entityIds.person),
                hasPart: allProjects.map((post) => ({
                    "@type": "WebPage",
                    "@id": `${canonicalUrl(locale, `/work/${post.slug}`)}#webpage`,
                    name: post.metadata.title,
                    url: canonicalUrl(locale, `/work/${post.slug}`),
                })),
            })} />
			<Flex
				fillWidth
				gap="xl"
				marginBottom="40"
				paddingX="l"
				direction="column"
			>
				<h3>Client portfolio includes enterprise brands such as:</h3>
				<p>
					Salesforce, Buick, Clear Vision, American Heart Association,
					Sam Edelman, Moroccan Oil, ZipRecruiter, NBCUniversal,
					Funtank, The New York Times, Disney, Draft FCB, Vogal
					Forina, Dynamic Logic, Marcom Group, Market Reader, Brewer's
					Association.
				</p>
			</Flex>

			<Projects locale={locale} />
		</Flex>
	);
}
