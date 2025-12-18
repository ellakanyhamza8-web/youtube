
import { GoogleGenAI, Type } from "@google/genai";
import { Video, Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const videoSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      videoId: { type: Type.STRING, description: "The exact 11-character YouTube video ID found in the URL (e.g., 'dQw4w9WgXcQ')" },
      title: { type: Type.STRING },
      channelName: { type: Type.STRING },
      views: { type: Type.STRING },
      postedAt: { type: Type.STRING },
      duration: { type: Type.STRING },
      category: { type: Type.STRING },
      description: { type: Type.STRING }
    },
    required: ["videoId", "title", "channelName", "views", "postedAt", "duration", "category"]
  }
};

export const fetchVideos = async (query: string = "trending", category: string = Category.ALL): Promise<Video[]> => {
  try {
    const prompt = `Search for 12 CURRENT and REAL YouTube videos for the category "${category}" and query "${query}". 
    CRITICAL: You MUST use the googleSearch tool to find actual video IDs that exist on youtube.com right now.
    Do not make up IDs. Ensure the videoId is exactly 11 characters.
    Return the result in Arabic for titles and descriptions.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: videoSchema,
      },
    });

    const rawVideos = JSON.parse(response.text || '[]');
    
    return rawVideos.map((v: any) => ({
      ...v,
      id: v.videoId,
      thumbnail: `https://i.ytimg.com/vi/${v.videoId}/maxresdefault.jpg`, // Higher quality thumbnail
      channelAvatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(v.channelName)}`,
    }));
  } catch (error) {
    console.error("Error fetching videos from Gemini:", error);
    return [];
  }
};
