import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini AI client
// Note: In a production environment, ensure process.env.API_KEY is set securely.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_PROMPT = `
You are an expert visual tutor designed to help students understand complex topics. 
Analyze the provided image. 
Identify the core concept and explain it simply and clearly, as if teaching a beginner (Explain Like I'm 5). 
If it is a diagram, break down the parts. 
If it is handwriting, transcribe the key points and explain the context.
Use bullet points and bold text for clarity. 
Keep the tone encouraging and academic but accessible.
`;

/**
 * Converts a File object to a Base64 string suitable for the Gemini API.
 */
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the Data URL prefix (e.g., "data:image/png;base64,")
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

/**
 * Sends the image to Gemini 2.5 Flash for analysis.
 */
export const analyzeImage = async (file: File): Promise<string> => {
  try {
    const base64Data = await fileToBase64(file);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data,
            },
          },
          {
            text: SYSTEM_PROMPT,
          },
        ],
      },
    });

    if (response.text) {
        return response.text;
    }
    
    throw new Error("No explanation text returned from the model.");

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    if (error instanceof Error) {
      throw new Error(`Analysis failed: ${error.message}`);
    }
    throw new Error("An unexpected error occurred during analysis.");
  }
};