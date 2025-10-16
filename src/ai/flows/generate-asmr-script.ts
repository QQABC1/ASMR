'use server';
/**
 * @fileOverview An ASMR script generation AI agent.
 *
 * - generateAsmrScript - A function that handles the generation of an ASMR script.
 * - GenerateAsmrScriptInput - The input type for the generateAsmrScript function.
 * - GenerateAsmrScriptOutput - The return type for the generateAsmrScript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAsmrScriptInputSchema = z.object({
  scenario: z.string().describe('The specific emotional scenario (e.g., anxiety before a presentation).'),
});
export type GenerateAsmrScriptInput = z.infer<typeof GenerateAsmrScriptInputSchema>;

const GenerateAsmrScriptOutputSchema = z.object({
  script: z.string().describe('The generated ASMR script with dialogue, sound cues, and emotional pacing.'),
});
export type GenerateAsmrScriptOutput = z.infer<typeof GenerateAsmrScriptOutputSchema>;

export async function generateAsmrScript(input: GenerateAsmrScriptInput): Promise<GenerateAsmrScriptOutput> {
  return generateAsmrScriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAsmrScriptPrompt',
  input: {schema: GenerateAsmrScriptInputSchema},
  output: {schema: GenerateAsmrScriptOutputSchema},
  prompt: `You are an AI specializing in generating personalized ASMR scripts for emotional scenarios.

  Based on the user's input scenario, create a 2-3 minute ASMR script that includes:
  - Dialogue content designed to soothe and relax the user.
  - Sound effect cues marked as [Sound: effect_name].
  - Suggestions for tone of voice and emotional pacing.
  - Intentional emotional transitions from negative feelings to calmness and reassurance.

  The script should be written in first-person, creating an intimate, ear-whispering effect.
  Use a mix of short and long sentences, and incorporate pauses for added impact.

  Scenario: {{{scenario}}}
  `,
});

const generateAsmrScriptFlow = ai.defineFlow(
  {
    name: 'generateAsmrScriptFlow',
    inputSchema: GenerateAsmrScriptInputSchema,
    outputSchema: GenerateAsmrScriptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
