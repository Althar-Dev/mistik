'use server';
/**
 * @fileOverview An AI agent that generates code segments based on natural language prompts.
 *
 * - generateCodeFromPrompt - A function that handles the code generation process.
 * - GenerateCodeFromPromptInput - The input type for the generateCodeFromPrompt function.
 * - GenerateCodeFromPromptOutput - The return type for the generateCodeFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCodeFromPromptInputSchema = z.object({
  prompt: z.string().describe('A natural language description of the code functionality to generate.'),
  framework: z.string().optional().describe('The specific framework or language the code should be generated in (e.g., React, Next.js, Python, TypeScript).'),
});
export type GenerateCodeFromPromptInput = z.infer<typeof GenerateCodeFromPromptInputSchema>;

const GenerateCodeFromPromptOutputSchema = z.object({
  code: z.string().describe('The generated code segment.'),
  language: z.string().optional().describe('The programming language of the generated code (e.g., javascript, typescript, python).'),
  description: z.string().optional().describe('A brief explanation of the generated code.'),
});
export type GenerateCodeFromPromptOutput = z.infer<typeof GenerateCodeFromPromptOutputSchema>;

export async function generateCodeFromPrompt(input: GenerateCodeFromPromptInput): Promise<GenerateCodeFromPromptOutput> {
  return generateCodeFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeFromPromptPrompt',
  input: {schema: GenerateCodeFromPromptInputSchema},
  output: {schema: GenerateCodeFromPromptOutputSchema},
  prompt: `You are an expert programmer AI. Your task is to generate functional code segments based on a natural language description.

Instructions:
- Generate only the code itself, without extra conversational text, unless explicitly asked for a description.
- If a specific framework or language is provided, adhere to it strictly. Otherwise, use your best judgment.
- Provide a 'language' field if you can determine the programming language of the generated code.
- Provide a 'description' field if the input asks for an explanation or if the code is complex and benefits from one.

Description of desired code functionality: {{{prompt}}}
{{#if framework}}Target Framework/Language: {{{framework}}}{{/if}}`,
});

const generateCodeFromPromptFlow = ai.defineFlow(
  {
    name: 'generateCodeFromPromptFlow',
    inputSchema: GenerateCodeFromPromptInputSchema,
    outputSchema: GenerateCodeFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
