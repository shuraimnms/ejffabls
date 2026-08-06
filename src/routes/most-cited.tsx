import { createFileRoute } from "@tanstack/react-router";
import { ArticleListingPage } from "@/components/site/article-listing-page";
import { articlesQuery } from "@/lib/queries";

export const Route = createFileRoute("/most-cited")({
  head: () => ({
    meta: [
      { title: "Most Cited Papers — EJFFABLS" },
      {
        name: "description",
        content:
          "EJFFABLS articles with the highest citation counts across Crossref, Google Scholar, and partner databases.",
      },
      { property: "og:title", content: "Most Cited Papers — EJFFABLS" },
      { property: "og:description", content: "High-impact EJFFABLS research by citation count." },
    ],
    links: [{ rel: "canonical", href: "/most-cited" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery()),
  component: () => <ArticleListingPage mode="most-cited" />,
});
