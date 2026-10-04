import { GET as getPinterestFeed } from "@/pinterest-feed.xml/route";

export const dynamic = "force-static";

export async function GET() {
  return getPinterestFeed();
}
