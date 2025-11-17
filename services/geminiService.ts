
import { GoogleGenAI, Type } from "@google/genai";
import { Service } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. Using mocked data.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const fetchServiceDescriptions = async (): Promise<Service[]> => {
  if (!ai) {
    // Return default/mocked data if API key is not available
    return Promise.resolve([
        { title: 'Data Installation & Repairs', description: 'Expertly generated description for reliable network and data cabling solutions.' },
        { title: 'Electrical Supply & Maintenance', description: 'AI-powered insights for safe and efficient electrical systems.' },
        { title: 'CCTV Installation & Repairs', description: 'Intelligently crafted descriptions for advanced surveillance systems.' },
        { title: 'Solar Installation & Repair', description: 'Generated content for sustainable solar power solutions to reduce energy costs.' },
    ]);
  }

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Generate a brief, professional, one-sentence description for each of the following technical services: 'Data Installation & Repairs', 'Electrical Supply & Maintenance', 'CCTV Installation & Repairs', 'Solar Installation & Repair'.",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: {
                  type: Type.STRING,
                  description: "The name of the service.",
                },
                description: {
                  type: Type.STRING,
                  description: "A short, one-sentence professional description of the service.",
                },
              },
              required: ["title", "description"],
            },
          },
        },
    });

    const jsonText = response.text.trim();
    const serviceData: Service[] = JSON.parse(jsonText);
    
    // Ensure the order matches the requested order
    const orderedTitles = ['Data Installation & Repairs', 'Electrical Supply & Maintenance', 'CCTV Installation & Repairs', 'Solar Installation & Repair'];
    return orderedTitles.map(title => serviceData.find(s => s.title === title)!).filter(Boolean);

  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    throw new Error("Failed to generate service descriptions.");
  }
};
