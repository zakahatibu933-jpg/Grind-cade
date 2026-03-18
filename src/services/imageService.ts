import { GoogleGenAI } from "@google/genai";

export const generateCafeImage = async (prompt: string): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Professional, high-quality architectural and interior photography of a cafe called 'The Grind'. Style: Warm, organic, artisanal, cozy. ${prompt}`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: "1K"
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed:", error);
    return null;
  }
};

export const CAFE_IMAGE_PROMPTS = {
  HERO: "A wide shot of a modern cafe interior with vertical wooden slats on the counter, sage green accents, and warm spherical pendant lights. The atmosphere is inviting and artisanal.",
  ABOUT: "A cozy seating area in a cafe with wooden tables and green chairs. A sage green wall features the elegant text 'Okay, but first coffee'. Indoor plants add a fresh touch.",
  STOREFRONT: "The exterior storefront of 'The Grind' cafe in Salt River, Cape Town. Large glass windows with a circular logo, white planters with green plants, and a warm glow from within at dusk.",
  BREAKFAST: "A beautiful flatlay of a halaal English breakfast: eggs, macon, sausages, mushrooms, and cherry tomatoes, served with a perfect latte on a rustic wooden table.",
};
