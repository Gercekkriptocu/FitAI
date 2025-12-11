import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, AIPlanResponse, Gender, Goal } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWorkoutPlan = async (profile: UserProfile): Promise<AIPlanResponse> => {
  const model = "gemini-2.5-flash"; 
  
  let goalText = 'Muscle Gain';
  switch (profile.goal) {
    case Goal.FatLoss: goalText = 'Fat Loss'; break;
    case Goal.Strength: goalText = 'Strength & Power'; break;
    case Goal.Endurance: goalText = 'Athleticism & Endurance'; break;
    default: goalText = 'Muscle Gain';
  }

  const prompt = `
    Create a detailed weekly workout routine for a ${profile.gender}, aged ${profile.age}, 
    weighing ${profile.weight}kg, height ${profile.height}cm.
    Primary Goal: ${goalText}.
    Training Frequency: ${profile.frequency} days per week.
    
    The output must be a structured plan.
    For EACH exercise, provide 2-3 specific alternative variations.
    CRITICAL: For each exercise, identify the 'targetMuscle' from this list: [Chest, Back, Legs, Shoulders, Arms, Core, Cardio, FullBody].
    Provide nutritional tips specific to their stats and goal.
    Provide a short motivational quote.
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      workoutRoutine: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            dayName: { type: Type.STRING, description: "e.g., Monday, or Day 1" },
            focusArea: { type: Type.STRING, description: "e.g., Upper Body, Chest & Triceps, Rest" },
            exercises: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  sets: { type: Type.STRING },
                  reps: { type: Type.STRING },
                  notes: { type: Type.STRING, nullable: true },
                  targetMuscle: { type: Type.STRING, description: "One of: Chest, Back, Legs, Shoulders, Arms, Core, Cardio" },
                  variations: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING },
                    description: "List of 2-3 alternative exercise names"
                  }
                },
                required: ["name", "sets", "reps", "variations", "targetMuscle"]
              }
            }
          },
          required: ["dayName", "focusArea", "exercises"]
        }
      },
      nutritionTips: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      motivationQuote: { type: Type.STRING }
    },
    required: ["workoutRoutine", "nutritionTips", "motivationQuote"]
  };

  try {
    const result = await genAI.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.7
      }
    });

    const text = result.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIPlanResponse;
  } catch (error) {
    console.error("Error generating plan:", error);
    throw error;
  }
};