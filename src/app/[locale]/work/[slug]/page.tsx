import JsonLd from "@/components/JsonLd";
import { createGraph, entityIds, personEntity, ref, websiteEntity } from "@/app/resources/structuredData";
import { canonicalUrl, articleImage, articleEntity, articleSubjects } from "@/app/resources/pageStructuredData";
import { notFound } from 'next/navigation'
import { CustomMDX } from '@/components/mdx'
import { getPosts } from '@/app/utils/utils'
import { AvatarGroup, Button, Flex, Heading, SmartImage, Text } from '@/once-ui/components'
import { renderContent } from '@/app/resources';
import { routing } from '@/i18n/routing';
import { unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { formatDate } from '@/app/utils/formatDate';
import ScrollToHash from '@/components/ScrollToHash';

interface WorkParams {
    params: {
        slug: string;
		locale: string;
    };
}

export async function generateStaticParams(): Promise<{ slug: string; locale: string }[]> {
	const locales = routing.locales;
    
    // Create an array to store all posts from all locales
    const allPosts: { slug: string; locale: string }[] = [];

    // Fetch posts for each locale
    for (const locale of locales) {
        const posts = getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]);
        allPosts.push(...posts.map(post => ({
            slug: post.slug,
            locale: locale,
        })));
    }

    return allPosts;
}

export function generateMetadata({ params: { slug, locale } }: WorkParams) {
	let post = getPosts(['src', 'app', '[locale]', 'work', 'projects', locale]).find((post) => post.slug === slug)
	
	if (!post) {
		return
	}

	let {
		title,
		publishedAt: publishedTime,
		summary: description,
		image,
	} = post.metadata
	const ogImage = articleImage(title, image || post.metadata.images[0]);

	return {
		alternates: { canonical: canonicalUrl(locale, `/work/${post.slug}`) },
		title,
		description,
		openGraph: {
			title,
			description,
			type: 'article',
			publishedTime,
			url: canonicalUrl(locale, `/work/${post.slug}`),
			images: [
				{
					url: ogImage,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [ogImage],
		},
	}
}

export default function Project({ params }: WorkParams) {
	unstable_setRequestLocale(params.locale);
	let post = getPosts(['src', 'app', '[locale]', 'work', 'projects', params.locale]).find((post) => post.slug === params.slug)

	if (!post) {
		notFound()
	}

	const t = useTranslations();
	const { person } = renderContent(t);
	const related = articleSubjects("work", post.slug);
	const article = articleEntity(params.locale, "work", post, related);
	const url = canonicalUrl(params.locale, `/work/${post.slug}`);

	const avatars = post.metadata.team?.map((person) => ({
        src: person.avatar,
    })) || [];

	return (
		<Flex as="section"
			fillWidth maxWidth="m"
			direction="column" alignItems="center"
			gap="l">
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
			<Flex
				fillWidth maxWidth="xs" gap="16"
				direction="column">
				<Button
					href={`/${params.locale}/work`}
					variant="tertiary"
					size="s"
					prefixIcon="chevronLeft">
					Projects
				</Button>
				<Heading
					variant="display-strong-s">
					{post.metadata.title}
				</Heading>
			</Flex>
			{post.metadata.images.length > 0 && (
				<SmartImage
					aspectRatio="16 / 9"
					radius="m"
					alt={post.metadata.title}
					src={post.metadata.images[0]}/>
			)}
			<Flex style={{margin: 'auto'}}
				as="article"
				maxWidth="xs" fillWidth
				direction="column">
				<Flex
					gap="12" marginBottom="24"
					alignItems="center">
					{ post.metadata.team && (
						<AvatarGroup
							reverseOrder
							avatars={avatars}
							size="m"/>
					)}
					<Text
						variant="body-default-s"
						onBackground="neutral-weak">
						{person.name} · {formatDate(post.metadata.publishedAt)}
					</Text>
				</Flex>
				{related.length > 0 && (
                  <Text variant="body-default-s">Subject: {related.map((entity) => entity.name).join(", ")}</Text>
                )}
                <CustomMDX source={post.content} />
			</Flex>
			<ScrollToHash />
		</Flex>
	)
}
