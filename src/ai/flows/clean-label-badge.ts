'use server';

/**
 * @fileOverview AI-powered tool that analyzes the ingredient list of a product and automatically generates a 'Clean Label' badge, summarizing its compliance with clean label standards.
 *
 * - generateCleanLabelBadge - A function that generates the clean label badge.
 * - CleanLabelBadgeInput - The input type for the generateCleanLabelBadge function.
 * - CleanLabelBadgeOutput - The return type for the generateCleanLabelBadge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CleanLabelBadgeInputSchema = z.object({
  ingredientList: z
    .string()
    .describe('The list of ingredients of the product.'),
});
export type CleanLabelBadgeInput = z.infer<typeof CleanLabelBadgeInputSchema>;

const CleanLabelBadgeOutputSchema = z.object({
  badgeText: z.string().describe('The summarized text for the clean label badge.'),
});
export type CleanLabelBadgeOutput = z.infer<typeof CleanLabelBadgeOutputSchema>;

export async function generateCleanLabelBadge(input: CleanLabelBadgeInput): Promise<CleanLabelBadgeOutput> {
  return cleanLabelBadgeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cleanLabelBadgePrompt',
  input: {schema: CleanLabelBadgeInputSchema},
  output: {schema: CleanLabelBadgeOutputSchema},
  prompt: `You are an expert in food ingredients and clean label standards.

You will analyze the ingredient list provided and generate a concise summary that acts as a "Clean Label" badge for the product. This badge should highlight the product's compliance with clean label standards, such as the absence of artificial additives, preservatives, and GMOs. Be as concise as possible.

Ingredient List: {{{ingredientList}}}

Clean Label Badge Summary:`,
});

const cleanLabelBadgeFlow = ai.defineFlow(
  {
    name: 'cleanLabelBadgeFlow',
    inputSchema: CleanLabelBadgeInputSchema,
    outputSchema: CleanLabelBadgeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
