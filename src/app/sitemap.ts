import { existsSync } from "fs";
import { join } from "path";
import { getPosts } from "@/app/utils/utils";
import { siteOrigin, routes as routesConfig, protectedRoutes } from "@/app/resources";
import { routing } from "@/i18n/routing";

export default async function sitemap() {
  const activeRoutes = Object.entries(routesConfig)
    .filter(([, enabled]) => enabled)
    .map(([route]) => route);
  const privateRoutes = new Set(
    Object.entries(protectedRoutes)
      .filter(([, enabled]) => enabled)
      .map(([route]) => route)
  );

  const sections = [
    { route: "/casestudies", directory: "posts" },
    { route: "/ventures", directory: "endeavors" },
    { route: "/work", directory: "projects" },
  ];

  return routing.locales.flatMap((locale) => {
    const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
    const pageUrl = (route: string) =>
      `${siteOrigin}${prefix}${route === "/" ? "" : route}`;

    const pages = activeRoutes
      .filter((route) => !privateRoutes.has(route))
      .map((route) => ({ url: pageUrl(route) }));

    const posts = sections.flatMap(({ route, directory }) => {
      if (!activeRoutes.includes(route)) return [];
      const segments = ["src", "app", "[locale]", route.slice(1), directory, locale];
      if (!existsSync(join(process.cwd(), ...segments))) return [];

      return getPosts(segments)
        .filter((post) => !privateRoutes.has(`${route}/${post.slug}`))
        .map((post) => ({
          url: pageUrl(`${route}/${post.slug}`),
          ...(post.metadata.publishedAt && !Number.isNaN(Date.parse(post.metadata.publishedAt))
            ? { lastModified: post.metadata.publishedAt }
            : {}),
        }));
    });

    return [...pages, ...posts];
  });
}
