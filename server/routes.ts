import type { Express } from "express";
import { createServer, type Server } from "http";
import axios from "axios";

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

// Helper function to get YouTube search metrics for a keyword
async function getYouTubeMetrics(keyword: string) {
  if (!YOUTUBE_API_KEY) {
    return null;
  }

  try {
    const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
      params: {
        part: 'snippet',
        q: keyword,
        type: 'video',
        maxResults: 1,
        key: YOUTUBE_API_KEY,
      },
    });

    // Get total results for this keyword
    const totalResults = response.data.pageInfo?.totalResults || 0;
    
    // Calculate competition level based on video count
    let competition: 'low' | 'medium' | 'high' = 'low';
    if (totalResults > 100000) {
      competition = 'high';
    } else if (totalResults > 10000) {
      competition = 'medium';
    }

    return {
      videoCount: totalResults,
      competition,
    };
  } catch (error) {
    console.error(`Error fetching YouTube metrics for "${keyword}":`, error);
    return null;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Fetch YouTube keyword suggestions from Google's autocomplete API with SEO metrics
  app.get("/api/keywords/suggest", async (req, res) => {
    try {
      const query = req.query.q as string;
      
      if (!query || !query.trim()) {
        return res.status(400).json({ error: "Query parameter 'q' is required" });
      }

      const url = `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=${encodeURIComponent(query)}`;
      const response = await axios.get(url);
      
      // Google returns [query, [suggestions]]
      const suggestions = response.data[1] || [];
      
      // Enhance with YouTube Data API metrics (limited to first 5 for performance)
      const enhancedKeywords = await Promise.all(
        suggestions.slice(0, 10).map(async (keyword: string) => {
          const metrics = await getYouTubeMetrics(keyword);
          return {
            keyword,
            metrics,
          };
        })
      );

      // Add remaining keywords without metrics
      const remainingKeywords = suggestions.slice(10).map((keyword: string) => ({
        keyword,
        metrics: null,
      }));

      res.json({ keywords: [...enhancedKeywords, ...remainingKeywords] });
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      res.status(500).json({ error: "Failed to fetch keyword suggestions" });
    }
  });

  // Expand related keywords by fetching suggestions for multiple root keywords with SEO metrics
  app.post("/api/keywords/expand", async (req, res) => {
    try {
      const { rootKeywords } = req.body;
      
      if (!Array.isArray(rootKeywords) || rootKeywords.length === 0) {
        return res.status(400).json({ error: "rootKeywords array is required" });
      }

      // Limit to 5 keywords to avoid overwhelming the API
      const keywordsToExpand = rootKeywords.slice(0, 5);
      
      const expandedBlocks = await Promise.all(
        keywordsToExpand.map(async (rootKeyword: string) => {
          try {
            const url = `https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=${encodeURIComponent(rootKeyword)}`;
            const response = await axios.get(url);
            const suggestions = response.data[1] || [];
            
            // Enhance with YouTube Data API metrics (limited to first 5 per block)
            const enhancedRelated = await Promise.all(
              suggestions.slice(0, 5).map(async (keyword: string) => {
                const metrics = await getYouTubeMetrics(keyword);
                return {
                  keyword,
                  metrics,
                };
              })
            );

            // Add remaining keywords without metrics
            const remainingRelated = suggestions.slice(5).map((keyword: string) => ({
              keyword,
              metrics: null,
            }));
            
            return {
              root: rootKeyword,
              related: [...enhancedRelated, ...remainingRelated],
            };
          } catch (error) {
            console.error(`Error expanding keyword "${rootKeyword}":`, error);
            return {
              root: rootKeyword,
              related: [],
            };
          }
        })
      );

      res.json({ blocks: expandedBlocks });
    } catch (error) {
      console.error("Error expanding keywords:", error);
      res.status(500).json({ error: "Failed to expand keywords" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
