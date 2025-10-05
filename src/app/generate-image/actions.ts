'use server';

import { z } from 'zod';
import { generatePotteryImage } from '@/ai/flows/generate-pottery-image';

const schema = z.object({
  description: z.string().min(10, { message: 'Please provide a more detailed description (at least 10 characters).' }),
});

export type FormState = {
  message: string | null;
  imageUrl: string | null;
  errors: {
    description?: string[];
  } | null;
};

export async function generateAction(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = schema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed.',
      imageUrl: null,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generatePotteryImage({ description: validatedFields.data.description });
    if (!result.imageUrl) {
      throw new Error('Image generation failed to return a URL.');
    }
    return {
      message: 'Image generated successfully.',
      imageUrl: result.imageUrl,
      errors: null,
    };
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return {
      message: `Error: ${errorMessage}`,
      imageUrl: null,
      errors: null,
    };
  }
}
