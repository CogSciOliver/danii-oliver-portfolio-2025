import JsonLd from "@/components/JsonLd";
import { createGraph, entityIds, personEntity, ref, websiteEntity } from "@/app/resources/structuredData";
import { canonicalUrl, articleImage, articleEntity, articleSubjects } from "@/app/resources/pageStructuredData";
import ScrollToHash from "@/components/ScrollToHash";
import { notFound } from "next/navigation";
import { CustomMDX } from "@/components/mdx";
import { getPosts } from "@/app/utils/utils";
import { Avatar, Button, Flex, Heading, Text } from "@/once-ui/components";

import { renderContent } from "@/app/resources";
import { unstable_setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { formatDate } from "@/app/utils/formatDate";

interface VenturesParams {
	params: {
		slug: string;
		locale: string;
	};
}

export async function generateStaticParams() {
	const locales = routing.locales;

	// Create an array to store all posts from all locales
	const allPosts: { slug: string; locale: string }[] = [];

	// Fetch posts for each locale
	for (const locale of locales) {
		const posts = getPosts([
			"src",
			"app",
			"[locale]",
			"ventures",
			"endeavors",
			locale,
		]);
		allPosts.push(
			...posts.map((post) => ({
				slug: post.slug,
				locale: locale,
			})),
		);
	}

	return allPosts;
}

export function generateMetadata({ params: { slug, locale } }: VenturesParams) {
	let post = getPosts([
		"src",
		"app",
		"[locale]",
		"ventures",
		"endeavors",
		locale,
	]).find((post) => post.slug === slug);

	if (!post) {
		return;
	}

	let {
		title,
		publishedAt: publishedTime,
		summary: description,
		image,
	} = post.metadata;
	const ogImage = articleImage(title, image || post.metadata.images[0]);

	return {
		alternates: { canonical: canonicalUrl(locale, `/ventures/${post.slug}`) },
		title,
		description,
		openGraph: {
			title,
			description,
			type: "article",
			publishedTime,
			url: canonicalUrl(locale, `/ventures/${post.slug}`),
			images: [
				{
					url: ogImage,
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

export default function Ventures({ params }: VenturesParams) {
	unstable_setRequestLocale(params.locale);
	let post = getPosts([
		"src",
		"app",
		"[locale]",
		"ventures",
		"endeavors",
		params.locale,
	]).find((post) => post.slug === params.slug);

	if (!post) {
		notFound();
	}

	const t = useTranslations();
	const { person } = renderContent(t);
	const related = articleSubjects("ventures", post.slug);
	const article = articleEntity(params.locale, "ventures", post, related);
	const url = canonicalUrl(params.locale, `/ventures/${post.slug}`);

	return (
		<Flex
			as="section"
			fillWidth
			maxWidth="xs"
			direction="column"
			gap="m"
		>
			<JsonLd data={createGraph(personEntity, websiteEntity, ...related, article, {
                "@type": "WebPage",
                "@id": `${url}#webpage`,
                name: post.metadata.title,
                description: post.metadata.summary,
                url,
                inLanguage: params.locale,
                isPartOf: ref(entityIds.website),
                mainEntity: ref(article["@id"]),
            })} />
			<Button
				href={`/${params.locale}/ventures`}
				variant="tertiary"
				size="s"
				prefixIcon="chevronLeft"
			>
				Posts
			</Button>
			<Heading variant="display-strong-s">{post.metadata.title}</Heading>
			<Flex
				gap="12"
				alignItems="center"
			>
				{person.avatar && (
					<Avatar
						size="s"
						src={person.avatar}
					/>
				)}
				<Text
					variant="body-default-s"
					onBackground="neutral-weak"
				>
					{person.name} · {formatDate(post.metadata.publishedAt)}
				</Text>
			</Flex>
			<Flex
				as="article"
				direction="column"
				fillWidth
			>
				{related.length > 0 && (
                  <Text variant="body-default-s">Subject: {related.map((entity) => entity.name).join(", ")}</Text>
                )}
                <CustomMDX source={post.content} />
			</Flex>
			<ScrollToHash />
		</Flex>
	);
}
