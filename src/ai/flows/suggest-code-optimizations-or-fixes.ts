'use server';
/**
 * @fileOverview This file provides an AI-powered flow to suggest optimizations or bug fixes for a given code block.
 *
 * - suggestCodeOptimizationsOrFixes - A function that handles the code analysis and suggestion process.
 * - SuggestCodeOptimizationsOrFixesInput - The input type for the suggestCodeOptimizationsOrFixes function.
 * - SuggestCodeOptimizationsOrFixesOutput - The return type for the suggestCodeOptimizationsOrFixes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCodeOptimizationsOrFixesInputSchema = z.object({
  codeBlock: z.string().describe('The block of code to be analyzed.'),
  context: z
    .string()
    .optional()
    .describe(
      'Optional additional context about the code, such as programming language, framework, or specific goals (e.g., "optimize for speed", "fix security vulnerability").'
    ),
});
export type SuggestCodeOptimizationsOrFixesInput = z.infer<
  typeof SuggestCodeOptimizationsOrFixesInputSchema
>;

const SuggestCodeOptimizationsOrFixesOutputSchema = z.object({
  originalCode: z.string().describe('The original code block provided for analysis.'),
  suggestedCode: z
    .string()
    .describe('The AI-suggested optimized or fixed code block.'),
  descriptionOfChanges: z
    .string()
    .describe(
      'A detailed explanation of the suggested changes, why they are beneficial, and any potential caveats.'
    ),
  hasSuggestions: z
    .boolean()
    .describe(
      'A boolean indicating whether the AI found any suggestions or fixes (true) or if the code was deemed optimal/correct (false).'
    ),
});
export type SuggestCodeOptimizationsOrFixesOutput = z.infer<
  typeof SuggestCodeOptimizationsOrFixesOutputSchema
>;

export async function suggestCodeOptimizationsOrFixes(
  input: SuggestCodeOptimizationsOrFixesInput
): Promise<SuggestCodeOptimizationsOrFixesOutput> {
  return suggestCodeOptimizationsOrFixesFlow(input);
}

const suggestCodePrompt = ai.definePrompt({
  name: 'suggestCodePrompt',
  input: {schema: SuggestCodeOptimizationsOrFixesInputSchema},
  output: {schema: SuggestCodeOptimizationsOrFixesOutputSchema},
  prompt: `You are an expert software engineer and code reviewer.

Your task is to analyze the provided code block and suggest optimizations or bug fixes to improve its performance, correctness, or readability. Your output must strictly follow the provided JSON schema.

If the code is already optimal, correct, or cannot be significantly improved, you must set 'hasSuggestions' to false and return the original code in 'suggestedCode'. Otherwise, set 'hasSuggestions' to true and provide the optimized/fixed code.

Programming Language/Context: {{{context}}}

Code Block:
---
{{{codeBlock}}}
---

Analyze the code and provide the output as a JSON object, adhering to the following structure:

Original Code: {{{codeBlock}}}`,
});

const suggestCodeOptimizationsOrFixesFlow = ai.defineFlow(
  {
    name: 'suggestCodeOptimizationsOrFixesFlow',
    inputSchema: SuggestCodeOptimizationsOrFixesInputSchema,
    outputSchema: SuggestCodeOptimizationsOrFixesOutputSchema,
  },
  async input => {
    const {output} = await suggestCodePrompt(input);
    if (!output) {
      throw new Error('AI did not return any output.');
    }
    return output;
  }
);
