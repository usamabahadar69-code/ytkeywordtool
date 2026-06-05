import type { Express } from "express";
import { createServer, type Server } from "http";
import axios from "axios";

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

// Helper function to get YouTube search metrics for a keyword
async function getYouTubeSearchResults(keyword: string) {
  if (!YOUTUBE_API_KEY) return [];

  try {
    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          q: keyword,
          type: "video",
          maxResults: 25,
          key: YOUTUBE_API_KEY,
        },
      }
    );

    return response.data.items || [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

function extractKeywordsFromTitles(videos: any[]) {
  const keywords = new Set<string>();

  videos.forEach((video) => {
    const title = video.snippet.title.toLowerCase();

    keywords.add(title);

    const words = title
      .replace(/[^\w\s]/g, "")
      .split(" ")
      .filter((w: string) => w.length > 3);

    for (let i = 0; i < words.length - 1; i++) {
      keywords.add(`${words[i]} ${words[i + 1]}`);
    }
  });

  return Array.from(keywords);
}
