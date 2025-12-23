
import { GoogleGenAI } from "@google/genai";

/**
 * Service to handle video generation using the Veo model.
 * Since an API key from the dialog is required, we initialize the instance
 * inside the generation function to use the latest process.env.API_KEY.
 */
export const generateCartoonVideo = async (
  prompt: string,
  config: { 
    aspectRatio: '16:9' | '9:16', 
    resolution: '720p' | '1080p' 
  },
  onStatusUpdate: (msg: string) => void
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Enhance prompt to ensure cartoon style
  const enhancedPrompt = `A high-quality 2D animated cartoon, vibrant colors, playful style: ${prompt}. No audio, silent animation.`;

  onStatusUpdate("Initializing creative engine...");
  
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: enhancedPrompt,
      config: {
        numberOfVideos: 1,
        resolution: config.resolution,
        aspectRatio: config.aspectRatio
      }
    });

    onStatusUpdate("Drawing frames and animating...");

    // Polling logic
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      onStatusUpdate("Still working on the animation... this might take 1-2 minutes.");
      operation = await ai.operations.getVideosOperation({ operation });
    }

    if (operation.error) {
      throw new Error(operation.error.message || "Failed to generate video");
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
      throw new Error("No video URL found in response.");
    }

    onStatusUpdate("Finalizing video file...");
    
    // Fetch video bytes with API Key
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error("ENTITY_NOT_FOUND");
        }
        throw new Error("Failed to fetch video data");
    }
    
    const blob = await response.blob();
    return URL.createObjectURL(blob);
    
  } catch (error) {
    console.error("Video generation failed:", error);
    throw error;
  }
};
