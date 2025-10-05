'use server';
/**
 * @fileOverview AI tool to generate content ideas based on popular keywords or topics and decide whether or not to include any suggested keywords.
 *
 * - generateBlogIdeas - A function that generates blog post ideas and suggests keywords.
 * - GenerateBlogIdeasInput - The input type for the generateBlogIdeas function.
 * - GenerateBlogIdeasOutput - The return type for the generateBlogIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogIdeasInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate blog post ideas.'),
  includeKeywords: z.boolean().describe('Whether or not to include suggested keywords in the blog post ideas.'),
});
export type GenerateBlogIdeasInput = z.infer<typeof GenerateBlogIdeasInputSchema>;

const GenerateBlogIdeasOutputSchema = z.object({
  ideas: z.array(
    z.object({
      title: z.string().describe('The title of the blog post idea.'),
      description: z.string().describe('A brief description of the blog post idea.'),
      suggestedKeywords: z.array(z.string()).optional().describe('Suggested keywords to include in the blog post.'),
    })
  ).describe('A list of blog post ideas.'),
});
export type GenerateBlogIdeasOutput = z.infer<typeof GenerateBlogIdeasOutputSchema>;

export async function generateBlogIdeas(input: GenerateBlogIdeasInput): Promise<GenerateBlogIdeasOutput> {
  return generateBlogIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogIdeasPrompt',
  input: {schema: GenerateBlogIdeasInputSchema},
  output: {schema: GenerateBlogIdeasOutputSchema},
  prompt: `You are a blog post idea generator. Generate 3 blog post ideas based on the given topic.
\nTopic: {{{topic}}}
\n{{#if includeKeywords}}
For each blog post idea, suggest relevant keywords to include in the blog post.
{{/if}}
\nFormat the output as a JSON object with an array of ideas. Each idea should have a title, description, and suggestedKeywords (if includeKeywords is true).
`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const generateBlogIdeasFlow = ai.defineFlow(
  {
    name: 'generateBlogIdeasFlow',
    inputSchema: GenerateBlogIdeasInputSchema,
    outputSchema: GenerateBlogIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
