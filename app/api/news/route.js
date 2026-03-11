import News from "@/models/News";
import {NextRequest, NextResponse} from "next/server";

export async function GET(NextRequest, NextResponse) {
  const news = await News.find().sort({ publishedAt: -1 }).limit(20);

  return NextResponse.json(news);
}
