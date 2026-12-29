import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  allFeedItems,
  losAngelesFeedItems,
  renderRss,
  rfc822,
} from "./feed.ts";

describe("rss feeds", () => {
  it("sorts newest first and keeps publish dates stable", () => {
    const items = allFeedItems(
      [
        {
          slug: "adu-financing",
          href: "/guides/adu-financing",
          title: "How to Finance an ADU",
          description: "Financing guide.",
        },
      ],
      "2026-12-21",
    );
    assert.ok(items.length >= 6);
    for (let i = 1; i < items.length; i += 1) {
      assert.ok(items[i - 1].datePublished >= items[i].datePublished);
    }
    const again = allFeedItems(
      [
        {
          slug: "adu-financing",
          href: "/guides/adu-financing",
          title: "How to Finance an ADU",
          description: "Financing guide.",
        },
      ],
      "2026-12-21",
    );
    assert.deepEqual(
      items.map((item) => item.datePublished),
      again.map((item) => item.datePublished),
    );
  });

  it("limits the Los Angeles feed to Los Angeles pages", () => {
    const items = losAngelesFeedItems();
    assert.ok(items.length >= 5);
    assert.ok(items.every((item) => item.losAngeles));
    assert.ok(items.every((item) => item.href.startsWith("/los-angeles/")));
  });

  it("renders RSS 2.0 with absolute links, descriptions, and images", () => {
    const xml = renderRss({
      title: "ADUVerified guides and articles",
      description: "Guides and articles from ADUVerified.",
      feedPath: "/feed.xml",
      items: losAngelesFeedItems(),
    });
    assert.match(xml, /<rss version="2.0"/);
    assert.match(xml, /<pubDate>Tue, 29 Dec 2026 00:00:00 GMT<\/pubDate>/);
    assert.match(xml, /https:\/\/aduverified.com\/los-angeles\/adu-permit-process/);
    assert.match(xml, /<enclosure url="https:\/\/aduverified.com\/opengraph-image"/);
    assert.equal(rfc822("2026-06-14"), "Sun, 14 Jun 2026 00:00:00 GMT");
    assert.doesNotMatch(xml, /<link>\/los-angeles/);
  });
});
