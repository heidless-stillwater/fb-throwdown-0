'use client';

import { PostForm } from '@/components/post-form';
import { DUMMY_CATEGORIES } from '@/lib/data';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CreatePostPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);
  
  if(!user) {
    return <div className="text-center">Redirecting to login...</div>
  }

  return <PostForm categories={DUMMY_CATEGORIES} />;
}
