import { createFileRoute } from "@tanstack/react-router";
import { ArticleListingPage } from "@/components/site/article-listing-page";
import { articlesQuery } from "@/lib/queries";

export const Route = createFileRoute("/latest-articles")({
  head: () => ({
    meta: [
      { title: "Latest Articles — EJFFABLS" },
      {
        name: "description",
        content:
          "Recently published, peer-reviewed research from EJFFABLS in commerce, management, finance, marketing, HRM, and allied disciplines.",
      },
      { property: "og:title", content: "Latest Articles — EJFFABLS" },
      { property: "og:description", content: "The newest open-access research from EJFFABLS." },
    ],
    links: [{ rel: "canonical", href: "/latest-articles" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery()),
  component: () => <ArticleListingPage mode="latest" />,
});
