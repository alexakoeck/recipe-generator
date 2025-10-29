import { GoogleGenAI, Type } from "@google/genai";
import type { Recipe } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The title of the dish." },
    description: { type: Type.STRING, description: "A brief, appealing description of the dish." },
    prepTime: { type: Type.STRING, description: "Estimated preparation time, e.g., '15 minutes'." },
    cookTime: { type: Type.STRING, description: "Estimated cooking time, e.g., '30 minutes'." },
    servings: { type: Type.STRING, description: "Number of servings the recipe makes, e.g., '4 servings'." },
    ingredients: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of all ingredients with quantities, e.g., '1 cup all-purpose flour'."
    },
    instructions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Numbered, step-by-step cooking instructions."
    },
    shoppingList: {
        type: Type.OBJECT,
        description: "An object where keys are grocery store categories (e.g., 'Produce', 'Dairy', 'Spices') and values are arrays of ingredients from that category.",
        properties: {
            Produce: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Fruits and vegetables." },
            Protein: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Meat, poultry, fish, tofu, etc." },
            Dairy: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Milk, cheese, eggs, yogurt." },
            Bakery: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Bread and baked goods." },
            Pantry: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Flour, sugar, pasta, canned goods, oils." },
            Spices: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Herbs and spices." },
            Other: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Miscellaneous items." },
        }
    }
  },
  required: ["title", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions", "shoppingList"]
};

export const generateRecipeFromImage = async (
  base64Image: string,
  mimeType: string,
  dishName: string
): Promise<Recipe> => {
  const prompt = `You are a culinary expert. Based on the provided image and optional dish name, generate a complete recipe. The user is likely an ambitious but novice home cook, so make the instructions clear and concise. Provide the output in a structured JSON format. If the image is not food, respond with an error. The user-provided dish name is: '${dishName || 'Not provided'}'. Your response must adhere to the provided JSON schema.`;

  const imagePart = {
    inlineData: {
      data: base64Image,
      mimeType: mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts: [imagePart, textPart] },
    config: {
        responseMimeType: 'application/json',
        responseSchema: recipeSchema,
    }
  });

  try {
    const jsonText = response.text.trim();
    const recipeData: Recipe = JSON.parse(jsonText);
    return recipeData;
  } catch (error) {
    console.error("Failed to parse Gemini response:", response.text);
    throw new Error("Could not understand the recipe from the AI. Please try again.");
  }
};
