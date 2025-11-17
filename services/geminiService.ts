import { GoogleGenAI, Type } from "@google/genai";
import { type GeneratedQuestion } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a mock service.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'mock-key' });

const questionSchema = {
    type: Type.OBJECT,
    properties: {
        questionText: {
            type: Type.STRING,
            description: "The text of the question in Uzbek."
        },
        options: {
            type: Type.ARRAY,
            description: "An array of possible answers in Uzbek.",
            items: {
                type: Type.OBJECT,
                properties: {
                    text: {
                        type: Type.STRING,
                        description: "The text of the option in Uzbek."
                    },
                    isCorrect: {
                        type: Type.BOOLEAN,
                        description: "Whether this option is the correct answer."
                    }
                },
                required: ["text", "isCorrect"]
            }
        }
    },
    required: ["questionText", "options"]
};


const mockGenerateQuestions = async (topic: string, count: number): Promise<GeneratedQuestion[]> => {
    console.log(`Mock generating ${count} questions for topic: ${topic}`);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return Array.from({ length: count }, (_, i) => ({
        questionText: `${topic} bo'yicha ${i + 1}-savol?`,
        options: [
            { text: "A) Bu to'g'ri javob", isCorrect: true },
            { text: "B) Bu noto'g'ri javob", isCorrect: false },
            { text: "C) Bu ham noto'g'ri javob", isCorrect: false },
            { text: "D) Bu ham noto'g'ri", isCorrect: false },
        ],
    }));
};


export const generateQuestions = async (topic: string, count: number): Promise<GeneratedQuestion[]> => {
    if (!process.env.API_KEY) {
        return mockGenerateQuestions(topic, count);
    }
    
    try {
        const prompt = `O'zbek tilida "${topic}" mavzusida ${count} ta test savoli tuzib ber. Har bir savol uchun 4 ta javob varianti bo'lsin va faqat bittasi to'g'ri deb belgilansin. Savollar maktab o'quvchilari uchun mos bo'lishi kerak. Javoblar faqat so'ralgan JSON formatida, boshqa hech qanday izohsiz bo'lsin.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    description: `An array of ${count} questions in Uzbek.`,
                    items: questionSchema
                },
            },
        });
        
        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText);
        
        if (!Array.isArray(parsedResponse)) {
            throw new Error("API did not return an array of questions.");
        }

        // Basic validation
        const validatedQuestions = parsedResponse.filter(q => 
            q.questionText && Array.isArray(q.options) && q.options.length > 0
        );

        return validatedQuestions as GeneratedQuestion[];

    } catch (error) {
        console.error("Error generating questions with Gemini:", error);
        throw new Error("Failed to generate questions from AI service.");
    }
};
