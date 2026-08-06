import { createFileRoute } from "@tanstack/react-router";
import { ArticleListingPage } from "@/components/site/article-listing-page";
import { articlesQuery } from "@/lib/queries";

export const Route = createFileRoute("/accepted-papers")({
  head: () => ({
    meta: [
      { title: "Accepted Papers — EJFFABLS" },
      {
        name: "description",
        content:
          "Manuscripts accepted for publication at EJFFABLS and entering the production pipeline.",
      },
      { property: "og:title", content: "Accepted Papers — EJFFABLS" },
      { property: "og:description", content: "Editorially accepted EJFFABLS manuscripts." },
    ],
    links: [{ rel: "canonical", href: "/accepted-papers" }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery()),
  component: () => <ArticleListingPage mode="accepted" />,
});
