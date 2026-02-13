
import { GoogleGenAI } from "@google/genai";
import type { Scenario, PhrasalVerb } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const parseJsonResponse = (text: string): Scenario | null => {
  try {
    const cleanedText = text.replace(/^```json\s*|```\s*$/g, '').trim();
    return JSON.parse(cleanedText) as Scenario;
  } catch (error) {
    console.error("Failed to parse JSON from Gemini:", error);
    console.error("Raw text from Gemini:", text);
    return null;
  }
};

export const generateScenario = async (
  hearts: number,
  inventory: PhrasalVerb[],
  neededCores: PhrasalVerb[]
): Promise<Scenario> => {
  const prompt = `
    You are the "Block Master," a Minecraft Game Master and English Language Tutor.
    Your objective is to guide the player through an RPG adventure where they learn the correct usage of "made of," "made from," "made out of," "made with," and "made in".
    The player's ultimate quest is to build a Diamond Portal, which requires 5 "Language Cores."

    Current Player State:
    - Hearts: ${hearts}/3
    - Language Cores Collected: [${inventory.join(', ') || 'None'}]
    - Language Cores Needed: [${neededCores.join(', ')}]

    Your Task:
    1.  Generate the next scenario for the player.
    2.  Focus on ONE of the needed phrasal verbs from the "Language Cores Needed" list.
    3.  Describe a Minecraft scene in 2-3 sentences.
    4.  Present a challenge (dialogue or crafting prompt) with three distinct options: A, B, and C.
    5.  Ensure only one option is grammatically correct based on the rules below.
    6.  Provide a brief, Minecraft-themed explanation for the grammar rule.

    Grammar Rules:
    - "made of": Used when the material hasn't fundamentally changed its form (e.g., a chest made of wood).
    - "made from": Used when the material has been transformed into something new (e.g., paper made from sugar cane).
    - "made out of": Used when an object is repurposed or created in an unusual way (e.g., a temporary shelter made out of dirt blocks).
    - "made with": Used for listing ingredients in food, potions, or complex crafts (e.g., a cake made with sugar, milk, and eggs).
    - "made in": Used for locations or origins (e.g., a powerful sword made in the Nether).

    Output Format:
    You MUST respond with ONLY a single, valid JSON object. Do not add any text, explanations, or markdown formatting before or after the JSON block.
    The JSON object must follow this exact structure:
    {
      "narrative": "A 2-3 sentence description of the Minecraft scene.",
      "challenge": "The challenge question or dialogue, with a blank space for the phrasal verb.",
      "options": [
        { "key": "A", "text": "Option A phrasal verb" },
        { "key": "B", "text": "Option B phrasal verb" },
        { "key": "C", "text": "Option C phrasal verb" }
      ],
      "correctAnswerKey": "The key of the correct option (e.g., 'B')",
      "correctPhrasalVerb": "The phrasal verb being tested (e.g., 'made of')",
      "ruleExplanation": "A short, Minecraft-tutorial-style explanation of the grammar rule."
    }
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  const scenario = parseJsonResponse(response.text);

  if (!scenario) {
    throw new Error("The Block Master returned a corrupted map fragment. Could not generate a scenario.");
  }

  return scenario;
};
