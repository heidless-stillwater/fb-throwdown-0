'use server';

/**
 * @fileOverview Generates images of pottery based on a text description.
 *
 * - generatePotteryImage - A function that generates pottery images.
 * - GeneratePotteryImageInput - The input type for the generatePotteryImage function.
 * - GeneratePotteryImageOutput - The return type for the generatePotteryImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePotteryImageInputSchema = z.object({
  description: z.string().describe('A description of the pottery image to generate.'),
});
export type GeneratePotteryImageInput = z.infer<typeof GeneratePotteryImageInputSchema>;

const GeneratePotteryImageOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated pottery image.'),
});
export type GeneratePotteryImageOutput = z.infer<typeof GeneratePotteryImageOutputSchema>;

export async function generatePotteryImage(input: GeneratePotteryImageInput): Promise<GeneratePotteryImageOutput> {
  return generatePotteryImageFlow(input);
}

const generatePotteryImageFlow = ai.defineFlow(
  {
    name: 'generatePotteryImageFlow',
    inputSchema: GeneratePotteryImageInputSchema,
    outputSchema: GeneratePotteryImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate an image of pottery with the following description: ${input.description}`,
    });

    if (!media?.url) {
      throw new Error('No image was generated.');
    }

    return {imageUrl: media.url};
  }
);
