'use client';

import { useFormState } from 'react-dom';
import { savePost } from '@/lib/actions';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import type { Post, Category } from '@/lib/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

type PostFormProps = {
  post?: Post;
  categories: Category[];
};

const initialState = { message: null, errors: {} };

export function PostForm({ post, categories }: PostFormProps) {
  const [state, dispatch] = useFormState(savePost, initialState);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (state.message?.includes('successfully')) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      router.push('/');
    } else if (state.message) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, router]);

  return (
    <form action={dispatch}>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">{post ? 'Edit Post' : 'Create New Post'}</CardTitle>
          <CardDescription>Fill out the details below to {post ? 'update your' : 'publish a new'} blog post.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Post Title</Label>
            <Input id="title" name="title" placeholder="Your amazing blog post title" defaultValue={post?.title} />
            {state.errors?.title && <p className="text-sm font-medium text-destructive">{state.errors.title[0]}</p>}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea id="content" name="content" placeholder="Write your heart out... (Markdown is supported)" rows={15} defaultValue={post?.content} />
            {state.errors?.content && <p className="text-sm font-medium text-destructive">{state.errors.content[0]}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
               <Select name="category" defaultValue={post?.category.slug}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.slug}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {state.errors?.category && <p className="text-sm font-medium text-destructive">{state.errors.category[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="imageUrl">Image URL</Label>
              <Input id="imageUrl" name="imageUrl" placeholder="https://example.com/image.jpg" defaultValue={post?.imageUrl} />
               {state.errors?.imageUrl && <p className="text-sm font-medium text-destructive">{state.errors.imageUrl[0]}</p>}
            </div>
          </div>
          
          <Button type="submit" className="w-full md:w-auto">{post ? 'Update Post' : 'Publish Post'}</Button>
        </CardContent>
      </Card>
    </form>
  );
}
