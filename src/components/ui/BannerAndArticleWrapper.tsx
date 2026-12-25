"use client";

import { BASE_URL } from "@/src/api/endpoint";
import Banner from "@/src/components/common/Banner";
import { CommunitySearch } from "@/src/components/common/SearchInput";
import type { Blog, BlogArticle, BlogCategory } from "@/src/types/blog";
import { useCallback, useEffect, useState } from "react";
import CommunityArticles from "../CommunityArticles";
import CommunityHeroTabs from "../CommunityHeroTabs";

interface BannerAndArticleWrapperProps {
  initialArticles?: BlogArticle[];
  initialCategories?: BlogCategory[];
}

const toArticle = (blog: Blog): BlogArticle => ({
  category: blog.category?.name || "General",
  title: blog.title,
  description: blog.description ?? "",
  date: new Date(blog.publishedAt).toDateString(),
  image: blog.thumbnailUrl ?? "",
  slug: blog.slug,
});

const BannerAndArticleWrapper = ({
  initialArticles = [],
  initialCategories = [],
}: BannerAndArticleWrapperProps) => {
  const [activeTab, setActiveTab] = useState("All");
  const [articles, setArticles] = useState<BlogArticle[]>(initialArticles);
  const [categories, setCategories] = useState<BlogCategory[]>(initialCategories);
  const [page, setPage] = useState(1);

  const hasInitialArticles = initialArticles.length > 0;
  const hasInitialCategories = initialCategories.length > 0;

  const fetchBlogs = useCallback(async (pageNumber = 1, categoryId?: string) => {
    try {
      let url = `${BASE_URL}public/blogs?page=${pageNumber}&limit=6`;

      if (categoryId && categoryId !== "all") {
        url += `&categoryId=${categoryId}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      const formatted: BlogArticle[] = data.data.data.map(toArticle);

      if (pageNumber === 1) {
        setArticles(formatted);
      } else {
        setArticles((prev) => [...prev, ...formatted]);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  }, []);

  // Client fetch is only a fallback for what the server did not send.
  useEffect(() => {
    const loadMissing = async () => {
      if (!hasInitialCategories) {
        const res = await fetch(`${BASE_URL}public/blogs/categories`);
        const data = await res.json();
        setCategories(data.data);
      }

      if (!hasInitialArticles) {
        await fetchBlogs(1, "all");
      }
    };

    loadMissing();
  }, [hasInitialArticles, hasInitialCategories, fetchBlogs]);

  return (
    <main className="w-full">
      <Banner
        title="IPL Highlights, Fan Stories & Cricket News"
        description="Match highlights, fan stories, commentary recaps, and updates from the Fanith universe."
        backgroundImage="/assets/images/blog-page-banner.webp"
      >
        <CommunitySearch />
        <CommunityHeroTabs
          tabs={[{ id: "all", name: "All" }, ...categories]}
          active={activeTab}
          onChange={(tab) => {
            setActiveTab(tab.name);
            setPage(1);
            fetchBlogs(1, tab.id);
          }}
        />
      </Banner>

      <CommunityArticles
        articles={articles}
        onLoadMore={() => {
          const nextPage = page + 1;
          setPage(nextPage);
          fetchBlogs(
            nextPage,
            activeTab === "All"
              ? "all"
              : categories.find((c) => c.name === activeTab)?.id
          );
        }}
      />
    </main>
  );
};

export default BannerAndArticleWrapper;
