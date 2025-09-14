'use server';

/**
 * @fileOverview An AI agent to generate hero section content for a luxury wellness hospitality website.
 *
 * - generateHeroContent - A function that generates the hero section content.
 * - GenerateHeroContentInput - The input type for the generateHeroContent function.
 * - GenerateHeroContentOutput - The return type for the generateHeroContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHeroContentInputSchema = z.object({
  trendData: z
    .string()
    .describe(
      'Current trends in the luxury wellness hospitality industry, as a single string.'
    ),
});
export type GenerateHeroContentInput = z.infer<typeof GenerateHeroContentInputSchema>;

const GenerateHeroContentOutputSchema = z.object({
  title: z.string().describe('The generated title for the hero section.'),
  tagline: z.string().describe('The generated tagline for the hero section.'),
});
export type GenerateHeroContentOutput = z.infer<typeof GenerateHeroContentOutputSchema>;

export async function generateHeroContent(
  input: GenerateHeroContentInput
): Promise<GenerateHeroContentOutput> {
  return generateHeroContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHeroContentPrompt',
  input: {schema: GenerateHeroContentInputSchema},
  output: {schema: GenerateHeroContentOutputSchema},
  prompt: `You are a marketing expert specializing in luxury wellness hospitality.

  Generate a title and tagline for the hero section of a website based on the following trends:

  Trends: {{{trendData}}}

  The title should be concise and impactful.
  The tagline should be evocative and align with the wellness theme.
  The title and tagline should appeal to property owners, investors, hospitality artists, and wellness experts.
  `,
});

const generateHeroContentFlow = ai.defineFlow(
  {
    name: 'generateHeroContentFlow',
    inputSchema: GenerateHeroContentInputSchema,
    outputSchema: GenerateHeroContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
