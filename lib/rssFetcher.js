import Parser from "rss-parser";
import axios from "axios";
import cheerio from "cheerio";

const parser = new Parser();

export async function fetchRSS(url) {
  const feed = await parser.parseURL(url);

  const news = [];

  for (const item of feed.items) {
    let image = item.enclosure?.url;

    if (!image) {
      try {
        const { data } = await axios.get(item.link);
        const $ = cheerio.load(data);

        image = $('meta[property="og:image"]').attr("content");
      } catch {}
    }

    news.push({
      title: item.title,
      description: item.contentSnippet,
      link: item.link,
      image,
      publishedAt: item.pubDate,
    });
  }

  return news;
}
