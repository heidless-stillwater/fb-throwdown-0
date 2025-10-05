'use client';

import { PostForm } from '@/components/post-form';
import { DUMMY_POSTS, DUMMY_CATEGORIES } from '@/lib/data';
import { useAuth } from '@/context/auth-context';
import { useRouter, notFound } from 'next/navigation';
import { useEffect } from 'react';

export default function EditPostPage({ params }: { params: { id: string } }) {
  const { user } = useAuth();
  const router = useRouter();

  const post = DUMMY_POSTS.find(p => p.id === params.id);

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!post) {
    notFound();
  }

  // A simple authorization check
  if (user && post.author.id !== user.id) {
    return <div className="text-center text-destructive">You are not authorized to edit this post.</div>;
  }
  
  if(!user) {
    return <div className="text-center">Redirecting to login...</div>
  }

  return <PostForm post={post} categories={DUMMY_CATEGORIES} />;
}
