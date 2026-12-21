import React from "react";

import {
  Heading,
  Flex,
  Text,
  Button,
  Avatar,
  RevealFx,
  Arrow,
} from "@/once-ui/components";

import { Projects } from "@/components/work/Projects";
import { Posts } from "@/components/casestudies/Posts";
import { Mailchimp } from "@/components";
import JsonLd from "@/components/JsonLd";

import {
  routes,
  renderContent,
} from "@/app/resources";

import { siteOrigin } from "@/app/resources/config";

import {
  createGraph,
  personEntity,
  websiteEntity,
  entityIds,
  ref,
} from "@/app/resources/structuredData";

import {
  getTranslations,
  unstable_setRequestLocale,
} from "next-intl/server";

import { useTranslations } from "next-intl";

// --------------------------------------------------
// Page metadata
// --------------------------------------------------

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  const t = await getTranslations();
  const { home } = renderContent(t);

  const title = home.title;
  const description = home.description;
  const ogImage = `${siteOrigin}/og?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,

    alternates: {
      canonical: siteOrigin,
    },

    openGraph: {
      title,
      description,
      type: "website",
      url: siteOrigin,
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

// --------------------------------------------------
// Homepage
// --------------------------------------------------

export default function Home({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);

  const t = useTranslations();
  const { home, about, person, newsletter } = renderContent(t);

  return (
    <Flex
      maxWidth="m"
      fillWidth
      gap="xl"
      direction="column"
      alignItems="center"
    >
      {/* Semantic identity */}

      <JsonLd
        data={createGraph(
          personEntity,
          websiteEntity,
          {
            "@type": "WebPage",
            "@id": `${siteOrigin}/#webpage`,
            name: home.title,
            description: home.description,
            url: siteOrigin,
            isPartOf: ref(entityIds.website),
            about: ref(entityIds.person),
            publisher: ref(entityIds.person),
          }
        )}
      />

      {/* Homepage introduction */}

      <Flex
        fillWidth
        direction="column"
        paddingY="l"
        gap="m"
      >
        <Flex
          direction="column"
          fillWidth
          maxWidth="s"
        >
          <RevealFx
            translateY="4"
            fillWidth
            justifyContent="flex-start"
            paddingBottom="m"
          >
            <Heading
              wrap="balance"
              variant="display-strong-l"
            >
              {home.headline}
            </Heading>
          </RevealFx>

          <RevealFx
            translateY="8"
            delay={0.2}
            fillWidth
            justifyContent="flex-start"
            paddingBottom="m"
          >
            <Text
              wrap="balance"
              onBackground="neutral-weak"
              variant="heading-default-xl"
            >
              {home.subline}
            </Text>
          </RevealFx>

          <Flex
            as="figure"
            direction="column"
            gap="8"
            fillWidth
            margin="0"
            marginBottom="m"
            padding="m"
            background="surface"
            border="brand-medium"
            borderStyle="solid-1"
            radius="m"
          >
            <Text
              as="blockquote"
              margin="0"
              wrap="balance"
              onBackground="neutral-strong"
              variant="heading-strong-xl"
            >
              “Technology is an extension of human agency, not a replacement for it.”
            </Text>
            <Text
              as="figcaption"
              onBackground="brand-medium"
              variant="body-default-m"
            >
              — Danii Oliver
            </Text>
          </Flex>

          <RevealFx
            translateY="12"
            delay={0.4}
          >
            <Flex fillWidth>
              <Button
                id="about"
                data-border="rounded"
                href={`/${locale}/about`}
                variant="tertiary"
                size="m"
              >
                <Flex
                  gap="8"
                  alignItems="center"
                >
                  {about.avatar.display && (
                    <Avatar
                      style={{
                        marginLeft: "-0.75rem",
                        marginRight: "0.25rem",
                      }}
                      src={person.avatar}
                      size="m"
                    />
                  )}

                  {t("about.title")}
                  <Arrow trigger="#about" />
                </Flex>
              </Button>

              <Button
                id="ventures"
                data-border="rounded"
                href={`/${locale}/ventures`}
                variant="tertiary"
                size="m"
              >
                <Flex
                  gap="8"
                  alignItems="center"
                >
                  {t("ventures.title") ?? "Ventures"}
                  <Arrow trigger="#ventures" />
                </Flex>
              </Button>
            </Flex>
          </RevealFx>
        </Flex>
      </Flex>

      {/* Featured project */}

      <RevealFx
        translateY="16"
        delay={0.6}
      >
        <Projects
          range={[1, 1]}
          locale={locale}
        />
      </RevealFx>

      {/* Latest case studies */}

      {routes["/casestudies"] && (
        <Flex
          fillWidth
          gap="24"
          mobileDirection="column"
        >
          <Flex
            flex={1}
            paddingLeft="l"
          >
            <Heading
              as="h2"
              variant="display-strong-xs"
              wrap="balance"
            >
              Latest Case Studies
            </Heading>
          </Flex>

          <Flex
            flex={3}
            paddingX="20"
          >
            <Posts
              range={[1, 2]}
              columns="2"
              locale={locale}
            />
          </Flex>
        </Flex>
      )}

      {/* Additional projects */}

      <Projects
        range={[2]}
        locale={locale}
      />

      {/* Newsletter */}

      {newsletter.display && (
        <Mailchimp newsletter={newsletter} />
      )}
    </Flex>
  );
}
