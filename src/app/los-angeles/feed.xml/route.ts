import { losAngelesFeedItems, renderRss, RSS_HEADERS } from "@/lib/feed";

export function GET() {
  const xml = renderRss({
    title: "ADUVerified Los Angeles",
    description:
      "Los Angeles ADU articles from ADUVerified, newest first.",
    feedPath: "/los-angeles/feed.xml",
    items: losAngelesFeedItems(),
  });
  return new Response(xml, { headers: RSS_HEADERS });
}
