import { Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import { DownloadRequestSchema, DownloadResponse } from "@/shared/types";

interface Env {
  RAPIDAPI_KEY?: string;
}

const app = new Hono<{ Bindings: Env }>();

app.use("*", cors());

app.post("/api/download", zValidator("json", DownloadRequestSchema), async (c) => {
  const { url } = c.req.valid("json");
  
  try {
    console.log("Processing TikTok URL:", url);
    
    // Extract video ID and clean URL
    const videoData = await extractTikTokVideo(url, c.env);
    
    if (!videoData.success) {
      return c.json({
        success: false,
        error: videoData.error || "فشل في استخراج بيانات الفيديو"
      }, 400);
    }
    
    const response: DownloadResponse = {
      success: true,
      downloadUrl: (videoData as any).downloadUrl,
      title: (videoData as any).title,
      thumbnail: (videoData as any).thumbnail,
      duration: (videoData as any).duration,
    };
    
    return c.json(response);
  } catch (error) {
    console.error("Error processing TikTok URL:", error);
    
    const errorResponse: DownloadResponse = {
      success: false,
      error: "حدث خطأ أثناء معالجة الرابط. يرجى التأكد من صحة الرابط والمحاولة مرة أخرى.",
    };
    
    return c.json(errorResponse, 500);
  }
});

// Helper function to extract TikTok video data using RapidAPI
async function extractTikTokVideo(url: string, env: Env) {
  try {
    // Normalize TikTok URL
    const normalizedUrl = normalizeTikTokUrl(url);
    if (!normalizedUrl) {
      return {
        success: false,
        error: "رابط TikTok غير صحيح"
      };
    }

    // Use RapidAPI TikTok downloader service
    const rapidApiUrl = 'https://tiktok-scraper7.p.rapidapi.com/';
    const apiKey = env.RAPIDAPI_KEY;
    
    if (!apiKey) {
      // Fallback: try to extract using direct method
      return await extractTikTokVideoFallback(normalizedUrl);
    }

    const response = await fetch(rapidApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Host': 'tiktok-scraper7.p.rapidapi.com',
        'X-RapidAPI-Key': apiKey
      },
      body: JSON.stringify({
        url: normalizedUrl,
        hd: 1
      })
    });

    if (!response.ok) {
      console.log("RapidAPI failed, trying fallback method");
      return await extractTikTokVideoFallback(normalizedUrl);
    }

    const data = await response.json() as any;
    
    if (data.code === 0 && data.data) {
      const videoData = data.data;
      return {
        success: true,
        downloadUrl: videoData.hdplay || videoData.play || videoData.wmplay,
        title: videoData.title || "فيديو TikTok",
        thumbnail: videoData.cover || videoData.origin_cover,
        duration: videoData.duration
      };
    } else {
      console.log("RapidAPI returned error, trying fallback");
      return await extractTikTokVideoFallback(normalizedUrl);
    }

  } catch (error) {
    console.error("Error with RapidAPI, trying fallback:", error);
    return await extractTikTokVideoFallback(url);
  }
}

// Fallback method for extracting TikTok video data
async function extractTikTokVideoFallback(url: string) {
  try {
    // Use public TikTok downloader API as fallback
    const fallbackApi = 'https://tikwm.com/api/';
    
    const response = await fetch(fallbackApi, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        url: url,
        hd: '1'
      })
    });

    if (!response.ok) {
      return {
        success: false,
        error: "فشل في الوصول إلى خدمة التحميل"
      };
    }

    const data = await response.json() as any;
    
    if (data.code === 0 && data.data) {
      const videoData = data.data;
      return {
        success: true,
        downloadUrl: videoData.hdplay || videoData.play || videoData.wmplay,
        title: videoData.title || "فيديو TikTok",
        thumbnail: videoData.cover || videoData.origin_cover,
        duration: videoData.duration
      };
    } else {
      return {
        success: false,
        error: "فشل في استخراج بيانات الفيديو. تأكد من صحة الرابط."
      };
    }

  } catch (error) {
    console.error("Fallback method failed:", error);
    return {
      success: false,
      error: "حدث خطأ أثناء استخراج بيانات الفيديو"
    };
  }
}

// Normalize various TikTok URL formats
function normalizeTikTokUrl(url: string): string | null {
  try {
    // Clean the URL and handle various TikTok URL formats
    const cleanUrl = url.trim();
    
    // Direct TikTok patterns
    const patterns = [
      /https?:\/\/(www\.)?tiktok\.com\/@([^\/]+)\/video\/(\d+)/,
      /https?:\/\/(www\.)?tiktok\.com\/(@[^\/]+\/video\/\d+)/,
      /https?:\/\/vm\.tiktok\.com\/([A-Za-z0-9]+)/,
      /https?:\/\/vt\.tiktok\.com\/([A-Za-z0-9]+)/,
      /https?:\/\/m\.tiktok\.com\/v\/(\d+)/,
      /https?:\/\/www\.tiktok\.com\/t\/([A-Za-z0-9]+)/
    ];

    for (const pattern of patterns) {
      if (pattern.test(cleanUrl)) {
        return cleanUrl;
      }
    }
    
    // If no pattern matches, return null
    return null;
  } catch (error) {
    console.error("Error normalizing URL:", error);
    return null;
  }
}

app.get("/api/health", (c) => {
  return c.json({ status: "ok", message: "TikTok Downloader Pro API is running" });
});

// Serve static files for the React app
app.get("*", (c) => {
  return c.text("TikTok Downloader Pro", 200, {
    "Content-Type": "text/html; charset=utf-8",
  });
});

export default app;
