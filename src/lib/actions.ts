'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const postSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  content: z.string().min(1, 'Content is required.'),
  category: z.string().min(1, 'Category is required.'),
  imageUrl: z.string().url('Must be a valid image URL.'),
});

export async function savePost(prevState: any, formData: FormData) {
  // In a real app, you would save the post to a database.
  // We'll simulate a success or failure for demonstration.

  const validatedFields = postSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    category: formData.get('category'),
    imageUrl: formData.get('imageUrl'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to save post. Please check the fields.',
    };
  }

  // Simulate database operation
  console.log('Saving post:', validatedFields.data);
  
  // Revalidate the home page to show the new post
  revalidatePath('/');
  revalidatePath('/posts/[slug]', 'page');

  return { message: 'Post saved successfully!', errors: {} };
}

export async function addComment(prevState: any, formData: FormData) {
    const comment = formData.get('comment');
    const postId = formData.get('postId');

    if (!comment || typeof comment !== 'string' || comment.trim() === '') {
        return { message: 'Comment cannot be empty.', success: false };
    }

    // In a real app, find the post and add the comment.
    console.log(`Adding comment "${comment}" to post ${postId}`);
    revalidatePath(`/posts/${postId}`);

    return { message: 'Comment added!', success: true };
}
