import type { MetadataRoute } from "next";

// The API is not reachable at build time, so render on request.
export const dynamic = "force-dynamic";

const siteUrl = "https://aminechanna.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home = { url: siteUrl, priority: 1 };

  try {
    const response = await fetch(
      `${process.env.INTERNAL_API_URL}/api/projects`,
      { cache: "no-store", signal: AbortSignal.timeout(8000) }
    );

    if (!response.ok) {
      return [home];
    }

    const projects: { slug: string }[] = await response.json();

    return [
      home,
      ...projects.map(({ slug }) => ({
        url: `${siteUrl}/projects/${encodeURIComponent(slug)}`,
        priority: 0.7,
      })),
    ];
  } catch (error) {
    console.error("Sitemap: failed to fetch projects", error);
    return [home];
  }
}
