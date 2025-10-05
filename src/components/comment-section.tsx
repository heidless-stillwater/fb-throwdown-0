'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import type { Comment as CommentType } from '@/lib/types';
import { addComment } from '@/lib/actions';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { useAuth } from '@/context/auth-context';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Posting...' : 'Post Comment'}
    </Button>
  );
}

export function CommentSection({ postId, comments }: { postId: string; comments: CommentType[] }) {
  const { user } = useAuth();
  const [state, formAction] = useFormState(addComment, { message: null, success: false });
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
            title: "Success!",
            description: state.message
        });
        formRef.current?.reset();
      } else {
        toast({
            title: "Error",
            description: state.message,
            variant: "destructive"
        });
      }
    }
  }, [state, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Comments ({comments.length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {user ? (
          <form ref={formRef} action={formAction} className="space-y-4">
            <input type="hidden" name="postId" value={postId} />
            <Textarea name="comment" placeholder="Write a comment..." rows={3} />
            <SubmitButton />
          </form>
        ) : (
          <p className="text-muted-foreground">Please log in to post a comment.</p>
        )}
        <div className="space-y-6">
          {comments.map(comment => (
            <div key={comment.id} className="flex gap-4">
              <Avatar>
                <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
                <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-grow">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{comment.author.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(comment.createdAt).toLocaleString()}
                  </p>
                </div>
                <p className="mt-1 text-sm text-foreground/90">{comment.text}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
