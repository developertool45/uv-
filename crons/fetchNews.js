import cron from "node-cron";
import { fetchRSS } from "../lib/rssFetcher.js";

cron.schedule("*/30 * * * *", async () => {
  const news = await fetchRSS(
    "https://feeds.bbci.co.uk/news/rss.xml",
  );

  console.log("Fetched", news.length, "articles");
});
