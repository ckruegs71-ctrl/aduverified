import { allFeedItems, renderRss, RSS_HEADERS } from "@/lib/feed";
import { GUIDES, GUIDES_REVIEWED } from "@/lib/guides";

export function GET() {
  const xml = renderRss({
    title: "ADUVerified guides and articles",
    description:
      "ADU guides and Los Angeles articles from ADUVerified, newest first.",
    feedPath: "/feed.xml",
    items: allFeedItems(GUIDES, GUIDES_REVIEWED),
  });
  return new Response(xml, { headers: RSS_HEADERS });
}
