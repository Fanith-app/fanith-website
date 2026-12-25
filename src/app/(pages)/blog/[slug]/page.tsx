import { BASE_URL } from "@/src/api/endpoint";
import type { Blog } from "@/src/types/blog";
import { Metadata } from "next";
import BlogDetail from "./BlogDetail";

/** Slugs outside generateStaticParams render on demand rather than 404. */
export const dynamicParams = true;

type BlogSchemaData = Blog & {
  updatedAt?: string;
  metaDescription?: string;
};

/**
 * Prebuilds known blog slugs. If the API is unreachable or answers with a
 * non-JSON error page, the build still succeeds and every slug renders on
 * its first request instead.
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  try {
    const res = await fetch(`${BASE_URL}public/blogs?limit=100`);
    if (!res.ok) {
      console.warn(`Blog slugs not prebuilt: API responded ${res.status}`);
      return [];
    }
    const data = await res.json();
    const blogs: Blog[] = data?.data?.data ?? [];
    return blogs.map((blog) => ({ slug: blog.slug }));
  } catch (error) {
    console.warn("Blog slugs not prebuilt:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  try {
    const { slug } = await params;

    const res = await fetch(`${BASE_URL}public/blogs/${slug}`, {
      next: { revalidate: 60 },
    });

    const data = await res.json();
    const blog = data?.data;

    return {
      title: blog?.title || "Fanith Blog – IPL Match Highlights, Fan Stories & Cricket Updates",

      description:
        blog?.metaDescription ||
        blog?.description ||
        "Read IPL match highlights, fan stories, commentary recaps, and Fanith platform news. Stay in the game with fresh cricket content from the Fanith community.",

      alternates: {
        canonical: `https://www.fanith.com/blog/${slug}`,
      },
      openGraph: {
      title: blog?.title || "Fanith Blog",
      description:
        blog?.metaDescription ||
        blog?.description ||
        "Latest cricket updates and match reports from Fanith.",
      url: `https://www.fanith.com/blog/${slug}`,
      siteName: "Fanith",
      images: [
        {
          url: blog?.thumbnailUrl || "/assets/images/blog/fanith_blog_alternate_image.webp",
          width: 1200,
          height: 630,
          alt: blog?.title || "Fanith Blog",
        },
      ],
      type: "article",
    },

    twitter: {
      card: "summary_large_image",
      title: blog?.title || "Fanith Blog",
      description:
        blog?.metaDescription ||
        blog?.description ||
        "Latest cricket updates and match reports from Fanith.",
      images: [
        blog?.thumbnailUrl || "/assets/images/blog/fanith_blog_alternate_image.webp",
      ],
    },
    };
  } catch (error) {
    return {
      title: "Fanith Blog",
      description: "Latest cricket updates and match reports",
    };
  }
}


export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const pageUrl = `https://www.fanith.com/blog/${slug}`;

  // Fetch blog data for server-side Article schema
  // let blog: any = null;
  let blog: BlogSchemaData | null = null;

  try {
    const res = await fetch(`${BASE_URL}public/blogs/${slug}`, {
      next: { revalidate: 60 },
    });

    if (res.ok) {
      const payload = await res.json();
      blog = payload?.data ?? null;
    }
  } catch (error) {
    console.error("Blog schema data fetch failed:", error);
  }

  // Existing Breadcrumb schema
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.fanith.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.fanith.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: slug,
        item: pageUrl,
      },
    ],
  };

  // Article schema
  const publishedDate = blog?.publishedAt
    ? new Date(blog.publishedAt)
    : null;

  const modifiedDate = blog?.updatedAt
    ? new Date(blog.updatedAt)
    : publishedDate;

  const isValidDate = (date: Date | null) =>
    date !== null && !Number.isNaN(date.getTime());

  const articleLd =
    blog?.title && isValidDate(publishedDate)
      ? {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: blog.title,
          datePublished: publishedDate!.toISOString(),
          dateModified: isValidDate(modifiedDate)
            ? modifiedDate!.toISOString()
            : publishedDate!.toISOString(),
          description: blog.description || blog.metaDescription,
          image: blog.thumbnailUrl,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": pageUrl,
          },
          ...(blog.category?.name
            ? { articleSection: blog.category.name }
            : {}),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />

      {articleLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <BlogDetail slug={slug} />
    </>
  );
}


// export default async function Page({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = await params;
//     const breadcrumbLd = {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     itemListElement: [
//       {
//         "@type": "ListItem",
//         position: 1,
//         name: "Home",
//         item: "https://www.fanith.com/",
//       },
//       {
//         "@type": "ListItem",
//         position: 2,
//         name: "Blog",
//         item: "https://www.fanith.com/blog",
//       },
//       {
//         "@type": "ListItem",
//         position: 3,
//         name: slug,
//         item: `https://www.fanith.com/blog/${slug}`,
//       },
//     ],
//   };
//   return (
//     <>
//     <script
//         type="application/ld+json"
//         dangerouslySetInnerHTML={{
//           __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
//         }}
//       />
//     <BlogDetail slug={slug} />
//     </>
//   );
// }
