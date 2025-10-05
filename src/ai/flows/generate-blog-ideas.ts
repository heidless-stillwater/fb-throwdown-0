'use server';

/**
 * @fileOverview AI tool to suggest blog post ideas based on popular keywords or topics.
 *
 * - generateBlogIdeas - A function that generates blog post ideas.
 * - GenerateBlogIdeasInput - The input type for the generateBlogIdeas function.
 * - GenerateBlogIdeasOutput - The return type for the generateBlogIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogIdeasInputSchema = z.object({
  keywords: z
    .string()
    .describe(
      'Keywords or topics to generate blog post ideas from. Separate multiple keywords with commas.'
    ),
  numIdeas: z
    .number()
    .min(1)
    .max(5)
    .default(3)
    .describe('The number of blog post ideas to generate.'),
  includeKeywords: z
    .boolean()
    .default(true)
    .describe(
      'Whether or not to include the specified keywords in the blog post ideas. If set to true, the ideas generated will include the keywords, and if set to false, the ideas will not include any keywords.'
    ),
});
export type GenerateBlogIdeasInput = z.infer<typeof GenerateBlogIdeasInputSchema>;

const GenerateBlogIdeasOutputSchema = z.object({
  ideas: z
    .array(z.string())
    .describe('An array of blog post ideas based on the provided keywords.'),
});
export type GenerateBlogIdeasOutput = z.infer<typeof GenerateBlogIdeasOutputSchema>;

export async function generateBlogIdeas(
  input: GenerateBlogIdeasInput
): Promise<GenerateBlogIdeasOutput> {
  return generateBlogIdeasFlow(input);
}

const generateIdeasPrompt = ai.definePrompt({
  name: 'generateIdeasPrompt',
  input: {schema: GenerateBlogIdeasInputSchema},
  output: {schema: GenerateBlogIdeasOutputSchema},
  prompt: `You are a blog post idea generator. Generate {{numIdeas}} blog post ideas based on the following keywords: {{{keywords}}}.

  {{~#if includeKeywords}}
  The ideas MUST include some or all of the keywords provided.
  {{~else}}
  The ideas MUST NOT include any of the keywords provided.
  {{~/if}}
  
  Return the ideas as a JSON array of strings. Do not include any additional text or explanations. Here's an example of the output format:
  
  {
    "ideas": [
      "Blog post idea 1",
      "Blog post idea 2",
      "Blog post idea 3"
    ]
  }`,
});

const generateBlogIdeasFlow = ai.defineFlow(
  {
    name: 'generateBlogIdeasFlow',
    inputSchema: GenerateBlogIdeasInputSchema,
    outputSchema: GenerateBlogIdeasOutputSchema,
  },
  async input => {
    const {output} = await generateIdeasPrompt(input);
    return output!;
  }
);
