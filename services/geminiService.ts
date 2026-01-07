
import { GoogleGenAI, Type } from "@google/genai";
import { VerseAnalysis, SurahCommentary } from "../types";

const DETAILED_TYPES = [
  'Ism (Noun)', 
  "Fi'l (Verb)", 
  'Harf (Particle)', 
  'Pronoun', 
  'Adjective', 
  'Adverb', 
  'Question', 
  'Negative', 
  'Past Tense', 
  'Present Tense', 
  'Future Tense', 
  'Past Present Continuous', 
  'Past Continuous', 
  'Past Perfect', 
  'Order', 
  'Present Perfect', 
  'Request', 
  'Pray'
];

export const analyzeVerseGrammar = async (verseReference: string): Promise<VerseAnalysis> => {
  // Create a new instance right before the call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    // Use gemini-3-pro-preview for complex linguistic reasoning and morphology analysis
    model: 'gemini-3-pro-preview',
    contents: `Analyze the grammar of the following Quranic verse: "${verseReference}". 
    
    CRITICAL: For each word, you MUST choose exactly one 'detailedType' from this list:
    ${DETAILED_TYPES.join(', ')}

    DETAILED CLASSIFICATION RULES:
    - Identify tense specifically (e.g. if it's past, use 'Past Tense', if it's command/Amr, use 'Order').
    - Identify 'Pray' (Du'a) and 'Request' (Talab) specifically.
    - Identify 'Negative' (Lafz-e-Nahi or Ma/La) and 'Question' (Istifham).
    - Translation and Morphology MUST be in URDU.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          surah: { type: Type.STRING },
          ayah: { type: Type.NUMBER },
          arabicText: { type: Type.STRING },
          translation: { type: Type.STRING },
          summary: { type: Type.STRING },
          words: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                arabic: { type: Type.STRING },
                transliteration: { type: Type.STRING },
                translation: { type: Type.STRING },
                partOfSpeech: { type: Type.STRING },
                detailedType: { type: Type.STRING },
                root: { type: Type.STRING },
                morphology: { type: Type.STRING },
                grammaticalCase: { type: Type.STRING },
                gender: { type: Type.STRING },
                number: { type: Type.STRING }
              },
              required: ['arabic', 'transliteration', 'translation', 'partOfSpeech', 'detailedType', 'morphology']
            }
          }
        },
        required: ['surah', 'ayah', 'arabicText', 'translation', 'words', 'summary']
      }
    }
  });

  try {
    const text = response.text;
    return JSON.parse(text || '{}');
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Analysis failed.");
  }
};

export const analyzeSurahContext = async (surahName: string): Promise<SurahCommentary> => {
  // Create a new instance right before the call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    // Use gemini-3-pro-preview for high-quality historical and spiritual commentary
    model: 'gemini-3-pro-preview',
    contents: `Provide a heartfelt contextual commentary and linguistic analysis for Surah ${surahName}. 
    Focus on the first few verses. Identify 5 key words and categorize them using these exact labels: ${DETAILED_TYPES.join(', ')}. 
    Respond in a combination of English and URDU where appropriate for spiritual depth.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          surahName: { type: Type.STRING },
          verseRange: { type: Type.STRING },
          context: { type: Type.STRING, description: "Historical and spiritual context" },
          thematicAnalysis: { type: Type.STRING, description: "Main themes in URDU" },
          grammarHighlights: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                type: { type: Type.STRING },
                explanation: { type: Type.STRING }
              }
            }
          }
        },
        required: ['surahName', 'verseRange', 'context', 'thematicAnalysis', 'grammarHighlights']
      }
    }
  });

  try {
    const text = response.text;
    if (!text) throw new Error("Empty response");
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Commentary generation failed.");
  }
};

export const analyzeImageAssignment = async (base64Data: string, mimeType: string): Promise<string> => {
  // Create a new instance right before the call to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    // Multimodal understanding of handwritten or printed assignments is a complex task
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Data,
            mimeType: mimeType,
          },
        },
        { text: "Analyze this Quranic grammar assignment image. Extract the written words, identify their root forms, and categorize them into exact grammatical types (Ism, Fi'l, Harf, etc.). Respond with a detailed linguistic breakdown in URDU." },
      ],
    },
  });
  return response.text || "Analysis unavailable.";
};
