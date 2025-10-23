
import { GoogleGenAI } from "@google/genai";

export const generateIntro = async (): Promise<string> => {
    if (!process.env.API_KEY) {
        console.error("API_KEY environment variable not set.");
        return "Welcome to FionaVerse! This is a digital universe where creativity and dreams come to life. Explore my journey, projects, and achievements in this personalized metaverse experience.";
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Write a short, whimsical, and inspiring one-paragraph introduction for a personal metaverse portfolio for a creative and ambitious young person named Fiona. The tone should be magical and professional.",
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "Welcome to FionaVerse! This is a digital universe where creativity and dreams come to life. Explore my journey, projects, and achievements in this personalized metaverse experience.";
    }
};
