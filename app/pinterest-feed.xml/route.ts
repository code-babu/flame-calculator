import { NextResponse } from "next/server";

export const dynamic = "force-static";

export async function GET() {
  const baseUrl = "https://www.flamecalculator.in";

  const pins = [
    {
      title: "How to Play FLAMES Game on Paper Step-by-Step | 90s Notebook Love Test",
      link: `${baseUrl}/how-to-play-flames`,
      guid: `${baseUrl}/how-to-play-flames#pinterest-pin-1`,
      pubDate: "Sun, 04 Oct 2026 06:00:00 GMT",
      image: `${baseUrl}/pins/pin1-how-to-play-flames.jpg`,
      imageLength: "890243",
      description:
        "Relive the nostalgic 90s childhood paper game! Learn how to calculate FLAMES step-by-step using letter strike-off rules, circular counting math, and authentic rules on paper. Discover if you and your crush are Friends, Lovers, Affection, Marriage, Enemies, or Soulmates. Click to read the full tutorial! #flamesgame #lovetest #90skids #childhoodmemories #relationshiptest #flamescalculator #crushadvice",
    },
    {
      title: "What Does FLAMES Stand For? FLAMES Full Form & Relationship Meanings Explained",
      link: `${baseUrl}/flames-full-form`,
      guid: `${baseUrl}/flames-full-form#pinterest-pin-2`,
      pubDate: "Sun, 04 Oct 2026 06:30:00 GMT",
      image: `${baseUrl}/pins/pin2-flames-full-form-meaning.jpg`,
      imageLength: "580533",
      description:
        "Curious what each letter in FLAMES stands for? Discover the full form of FLAMES: Friends (F), Love (L), Affection (A), Marriage (M), Enemies (E), and Soulmates (S). Learn the difference between 90s retro paper rules (Siblings) and modern compatibility results. Click to explore the complete guide! #flamesfullform #lovecompatibility #relationshiptips #crushtest #datingtips #soulmates #couplegoals",
    },
    {
      title: "FLAMES Love Calculator Online – Calculate Compatibility by Name Instantly",
      link: `${baseUrl}/`,
      guid: `${baseUrl}/#pinterest-pin-3`,
      pubDate: "Sun, 04 Oct 2026 07:00:00 GMT",
      image: `${baseUrl}/pins/pin3-flames-love-calculator-online.jpg`,
      imageLength: "774393",
      description:
        "Calculate your relationship destiny with our free FLAMES love calculator! Enter two names to see instant letter cancellation, animated 90s notebook elimination, and love percentage compatibility. Free, instant, and private. Try it with your crush now! #flamescalculator #lovecalculator #crushcalculator #namematch #couplecompatibility #relationshipgame #truelovetest",
    },
  ];

  const rssItems = pins
    .map(
      (pin) => `
    <item>
      <title><![CDATA[${pin.title}]]></title>
      <link>${pin.link}</link>
      <guid isPermaLink="false">${pin.guid}</guid>
      <pubDate>${pin.pubDate}</pubDate>
      <description><![CDATA[<p>${pin.description}</p><p><img src="${pin.image}" alt="${pin.title}" /></p>]]></description>
      <content:encoded><![CDATA[<p>${pin.description}</p><p><img src="${pin.image}" alt="${pin.title}" /></p>]]></content:encoded>
      <enclosure url="${pin.image}" length="${pin.imageLength}" type="image/jpeg" />
      <media:content url="${pin.image}" type="image/jpeg" medium="image" width="1000" height="1500">
        <media:title><![CDATA[${pin.title}]]></media:title>
        <media:description><![CDATA[${pin.description}]]></media:description>
      </media:content>
    </item>`
    )
    .join("");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:media="http://search.yahoo.com/mrss/"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FLAMES Calculator &amp; Relationship Game</title>
    <link>${baseUrl}</link>
    <description>Authentic FLAMES game online, relationship compatibility guides, and nostalgic 90s love test tutorials.</description>
    <language>en-in</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/pinterest-feed.xml" rel="self" type="application/rss+xml" />
    ${rssItems}
  </channel>
</rss>`;

  return new Response(rssFeed, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
