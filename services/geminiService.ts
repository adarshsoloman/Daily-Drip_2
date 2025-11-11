
import { GoogleGenAI, Type } from "@google/genai";
import type { Brew } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const promptTemplate = `
You are a concise, professional tech journalist assistant. Your task is to analyze the latest news based on Google Search results for the given topics and produce a single JSON object.

Topics: {{TOPICS}}

The JSON object must have the following fields:
{
  "headline": "<single-sentence, captivating headline for the entire digest>",
  "bullets": ["<bullet 1 — concise and impactful>", "... up to 5 bullets total, each 12–28 words>"],
  "highlights": ["<a notable quote or statistic from one of the articles>", "... optional, max 2>"],
  "sources": [{"title":"", "url":"", "domain":"", "publish_date":""}],
  "sentiment": "<'positive', 'neutral', or 'negative' describing the overall tone of the news>",
  "tags": ["ai","ml","policy", "startup", "funding"],
  "explainers": [{"topic":"<a complex topic mentioned, e.g., 'Transformer Architecture'>","summary":"<a 1-2 sentence ELI5 explanation of the topic>"}]
}
Rules:
- Always return valid JSON only. No extra commentary, code blocks, or markdown.
- Bullets must be factual and clearly attributable to the sources found.
- The 'sources' array must list the primary articles used for the digest.
- If an article is speculative, add a tag "speculative" in the 'tags' array.
- Use the fewest tokens needed to satisfy the structure.
- If you cannot find sufficient information, return an error in the JSON: {"error": "Could not find enough information for the given topics."}
`;


const responseSchema = {
    type: Type.OBJECT,
    properties: {
        headline: { type: Type.STRING, description: "A single-sentence, captivating headline for the entire digest." },
        bullets: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "An array of 5 concise and impactful bullet points, each 12-28 words."
        },
        highlights: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Optional array of notable quotes or statistics from the articles."
        },
        sources: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    url: { type: Type.STRING },
                    domain: { type: Type.STRING },
                    publish_date: { type: Type.STRING },
                },
                required: ["title", "url", "domain", "publish_date"],
            },
            description: "A list of primary source articles used for the digest."
        },
        sentiment: {
            type: Type.STRING,
            enum: ["positive", "neutral", "negative"],
            description: "The overall tone of the news."
        },
        tags: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Relevant tags for the content, e.g., 'ai', 'ml', 'speculative'."
        },
        explainers: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    topic: { type: Type.STRING },
                    summary: { type: Type.STRING },
                },
                required: ["topic", "summary"],
            },
            description: "A list of simple explanations for complex topics mentioned."
        },
        truncated: {
            type: Type.BOOLEAN,
            description: "Set to true if the token limit forced truncation of content.",
            nullable: true,
        },
        error: {
            type: Type.STRING,
            description: "An error message if the digest could not be generated.",
            nullable: true,
        }
    },
    required: ["headline", "bullets", "sources", "sentiment", "tags", "explainers"],
};

export const fetchNewsDigest = async (topics: string[]): Promise<Brew> => {
    const model = 'gemini-2.5-flash';
    const prompt = promptTemplate.replace('{{TOPICS}}', topics.join(', '));
    
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }],
                // Fix: `responseMimeType` and `responseSchema` are not allowed when using the `googleSearch` tool.
                temperature: 0.3,
            },
        });

        // Fix: Added null check for response.text to prevent runtime errors.
        const text = response.text?.trim() || '';
        if (!text) {
            throw new Error("Received an empty response from the AI model.");
        }
        const parsedJson = JSON.parse(text) as Brew & { error?: string };
        
        if(parsedJson.error) {
            throw new Error(parsedJson.error);
        }

        return parsedJson;

    } catch (error) {
        console.error("Error fetching news digest from Gemini:", error);
        if (error instanceof Error && error.message.includes('SAFETY')) {
             throw new Error("The request was blocked due to safety settings. Try different topics.");
        }
        if (error instanceof SyntaxError) {
            throw new Error("Failed to parse the response from the AI model. The response was not valid JSON.");
        }
        throw new Error("Failed to generate news digest. The AI model may be overloaded or the response was invalid.");
    }
};
