import { NextRequest } from "next/server";
import {
  formatSearchResultsMarkdown,
  searchSiteContent,
} from "@/lib/agent-search";
import { estimateTokens } from "@/lib/llms-content";
import { getSiteUrl } from "@/lib/site";

export async function GET(request: NextRequest) {
  const siteUrl = getSiteUrl();
  const query = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (!query) {
    const errorBody = [
      "# Bad Request: Missing query parameter",
      "",
      "Provide a search query using the `q` query parameter.",
      "",
      `Example: \`GET ${siteUrl}/.well-known/search?q=Next.js\``,
    ].join("\n");

    return new Response(errorBody, {
      status: 400,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Accept-Query": "q",
        "Cache-Control": "no-store",
      },
    });
  }

  const results = searchSiteContent(query, 8, siteUrl);
  const markdown = formatSearchResultsMarkdown(query, results, siteUrl);
  const tokenCount = estimateTokens(markdown);

  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Accept-Query": "q",
      "x-markdown-tokens": tokenCount.toString(),
      "Vary": "Accept",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
