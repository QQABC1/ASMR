'use server';

import { generateTherapeuticPersona, type GenerateTherapeuticPersonaOutput } from "@/ai/flows/generate-therapeutic-persona";
import { generateAsmrScript, type GenerateAsmrScriptOutput } from "@/ai/flows/generate-asmr-script";

export interface GenerationResult {
  persona: GenerateTherapeuticPersonaOutput;
  script: GenerateAsmrScriptOutput;
}

export async function getGeneration(scenario: string): Promise<GenerationResult> {
  try {
    const [personaResult, scriptResult] = await Promise.all([
      generateTherapeuticPersona({ scenario }),
      generateAsmrScript({ scenario }),
    ]);

    if (!personaResult || !scriptResult) {
      throw new Error("Failed to generate content from AI.");
    }

    return {
      persona: personaResult,
      script: scriptResult,
    };
  } catch (error) {
    console.error("Error in getGeneration server action:", error);
    // Re-throw the error to be caught by the client-side caller
    if (error instanceof Error) {
        throw error;
    }
    throw new Error("An error occurred while generating the soundscape. Please try again.");
  }
}
