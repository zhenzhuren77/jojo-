import { GoogleGenAI, Type } from "@google/genai";
import { StandData } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Generates the visual representation of the Stand.
 */
export const generateStandImage = async (
  base64Image: string,
  userPrompt: string
): Promise<string> => {
  try {
    const model = "gemini-2.5-flash-image"; 
    
    // Construct a specific prompt for the style
    const fullPrompt = `${userPrompt}. 
    Crucial: Strictly preserve the character's pose, gesture, head angle, and composition from the original image.
    Transform the subject into a "JoJo's Bizarre Adventure" Stand entity.
    Masterpiece, anime art style, Araki Hirohiko style.
    Vibrant psychedelic colors, dramatic lighting, detailed muscular anatomy, 
    bold thick lines, manga shading. "MENACING" sound effect text (katakana 'Go') in background.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image,
            },
          },
          { text: fullPrompt },
        ],
      },
      config: {
        imageConfig: {
            aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image generated.");
  } catch (error) {
    console.error("Error generating stand image:", error);
    throw error;
  }
};

/**
 * Refines the existing Stand image based on user text prompt.
 */
export const refineStandImage = async (
  base64Image: string,
  instruction: string
): Promise<string> => {
  try {
    const model = "gemini-2.5-flash-image";

    // When editing, we want to maintain the style but apply the specific change.
    const fullPrompt = `Edit this image: ${instruction}. 
    Maintain the JoJo's Bizarre Adventure art style (Araki Hirohiko style). 
    Keep the vibrant colors and dramatic shading. High quality.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/png", // We are sending back the PNG we generated likely
              data: base64Image,
            },
          },
          { text: fullPrompt },
        ],
      },
      config: {
        imageConfig: {
            aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData && part.inlineData.data) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image generated from refinement.");
  } catch (error) {
    console.error("Error refining stand image:", error);
    throw error;
  }
};

/**
 * Generates the Stand's stats and lore using the text model.
 */
export const generateStandStats = async (base64Image: string): Promise<StandData> => {
  try {
    const model = "gemini-2.5-flash"; 

    const prompt = `
      Analyze this image and create a unique "JoJo's Bizarre Adventure" Stand for the subject.
      Response MUST be in CHINESE (Simplified Chinese).
      1. Invent a creative Stand Name (often a classic rock or pop music reference).
      2. Invent a creative Ability Name.
      3. Write a short description of the ability (max 2 sentences).
      4. Assign stats from E (weakest) to A (strongest, infinity) for: Power, Speed, Range, Durability, Precision, Potential.
      
      Return strictly JSON.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
            { inlineData: { mimeType: "image/jpeg", data: base64Image } },
            { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            abilityName: { type: Type.STRING },
            description: { type: Type.STRING },
            stats: {
              type: Type.OBJECT,
              properties: {
                power: { type: Type.STRING, enum: ["A", "B", "C", "D", "E", "∞", "?"] },
                speed: { type: Type.STRING, enum: ["A", "B", "C", "D", "E", "∞", "?"] },
                range: { type: Type.STRING, enum: ["A", "B", "C", "D", "E", "∞", "?"] },
                durability: { type: Type.STRING, enum: ["A", "B", "C", "D", "E", "∞", "?"] },
                precision: { type: Type.STRING, enum: ["A", "B", "C", "D", "E", "∞", "?"] },
                potential: { type: Type.STRING, enum: ["A", "B", "C", "D", "E", "∞", "?"] },
              },
              required: ["power", "speed", "range", "durability", "precision", "potential"]
            },
          },
          required: ["name", "abilityName", "description", "stats"],
        },
      },
    });

    const jsonText = response.text || "{}";
    return JSON.parse(jsonText) as StandData;

  } catch (error) {
    console.error("Error generating stand stats:", error);
    return {
      name: "神秘之魂",
      abilityName: "未知",
      description: "替身力量过于神秘，无法分析。请重试。",
      stats: { power: "C", speed: "C", range: "C", durability: "C", precision: "C", potential: "C" }
    };
  }
};