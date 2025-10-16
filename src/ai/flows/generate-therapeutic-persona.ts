'use server';

/**
 * @fileOverview A flow to generate an ASMR therapeutic persona based on a user-selected scenario.
 *
 * - generateTherapeuticPersona - A function that generates an ASMR therapeutic persona.
 * - GenerateTherapeuticPersonaInput - The input type for the generateTherapeuticPersona function.
 * - GenerateTherapeuticPersonaOutput - The return type for the generateTherapeuticPersona function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTherapeuticPersonaInputSchema = z.object({
  scenario: z
    .string()
    .describe('The scenario selected by the user, e.g., "加班崩溃", "失恋失眠".'),
});
export type GenerateTherapeuticPersonaInput = z.infer<typeof GenerateTherapeuticPersonaInputSchema>;

const GenerateTherapeuticPersonaOutputSchema = z.object({
  personaDesign: z.object({
    roleName: z.string().describe('The creative name of the character, e.g., "毒舌前辈", "绘本姐姐".'),
    rolePersonality: z
      .string()
      .describe('A detailed description of the character personality, including surface and inner traits.'),
    toneStyle: z.string().describe('Specific vocal tone characteristics.'),
  }),
  therapeuticStrategy: z.object({
    coreTherapeuticInfo: z.string().describe('Key emotional information to convey.'),
    emotionalTransitionDesign: z
      .string()
      .describe('How to transition from negative emotions to calm/positive.'),
  }),
  contentFramework: z.object({
    openingRemarks: z.string().describe('1-2 sentence opening lines.'),
    mainContent: z.string().describe('3-4 content paragraph points.'),
    closingStatement: z.string().describe('A powerful closing remark.'),
  }),
  soundEffectSuggestions: z.object({
    ambientSoundEffects: z.string().describe('3-4 types of background sound effects.'),
    interactiveSoundEffects: z.string().describe('2-3 kinds of sound effects to match the lines.'),
    rhythmSuggestions: z.string().describe('Overall rhythm control.'),
  }),
});
export type GenerateTherapeuticPersonaOutput = z.infer<typeof GenerateTherapeuticPersonaOutputSchema>;

export async function generateTherapeuticPersona(
  input: GenerateTherapeuticPersonaInput
): Promise<GenerateTherapeuticPersonaOutput> {
  return generateTherapeuticPersonaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTherapeuticPersonaPrompt',
  input: {schema: GenerateTherapeuticPersonaInputSchema},
  output: {schema: GenerateTherapeuticPersonaOutputSchema},
  prompt: `请作为ASMR情绪疗愈设计师，根据用户选择的场景创建疗愈人设和内容框架。

用户选择场景：{{{scenario}}}

请按以下结构输出：

### 人设设计
- **角色名称**：[创意名称，如"毒舌前辈""绘本姐姐"]
- **角色性格**：[详细性格描述，包含表面特质和内在特质]
- **语气风格**：[具体的语音语调特点]

### 疗愈策略
- **核心疗愈信息**：[要传达的关键情感信息]
- **情绪转折设计**：[如何从负面情绪过渡到平静/积极]

### 内容框架
- **开场白**：[1-2句开场台词]
- **主体内容**：[3-4个内容段落要点]
- **收尾金句**：[1句有力的结束语]

### 音效搭配建议
- **环境音效**：[3-4种背景音效]
- **互动音效**：[2-3种与台词配合的音效]
- **节奏建议**：[整体节奏控制]

请确保内容符合ASMR疗愈特点，包含耳语、轻声等元素。`,
});

const generateTherapeuticPersonaFlow = ai.defineFlow(
  {
    name: 'generateTherapeuticPersonaFlow',
    inputSchema: GenerateTherapeuticPersonaInputSchema,
    outputSchema: GenerateTherapeuticPersonaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
