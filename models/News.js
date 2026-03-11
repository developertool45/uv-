import mongoose from "mongoose";

const NewsSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  link: String,
  source: String,
  publishedAt: Date,
});

export default mongoose.models.News || mongoose.model("News", NewsSchema);
