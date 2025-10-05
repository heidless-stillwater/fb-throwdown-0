'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateAction, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useRef } from 'react';

const initialState: FormState = {
  message: null,
  imageUrl: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Generating...' : 'Generate Image'}
    </Button>
  );
}

export function GenerateImageForm() {
  const [state, formAction] = useFormState(generateAction, initialState);
  const { pending } = useFormStatus();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!pending && state.message) {
      // Reset form on successful submission
      if(state.imageUrl) {
        formRef.current?.reset();
      }
    }
  }, [pending, state]);


  return (
    <Card>
      <CardContent className="p-6">
        <form ref={formRef} action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Textarea
              name="description"
              placeholder="e.g., A rustic terracotta vase with a minimalist white glaze pattern, sitting on a wooden table."
              className="min-h-[100px]"
              required
            />
            {state.errors?.description && (
              <p className="text-sm text-destructive">{state.errors.description[0]}</p>
            )}
          </div>
          <SubmitButton />
        </form>

        {pending && (
          <div className="mt-6 space-y-4">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <Skeleton className="h-4 w-1/2 mx-auto" />
          </div>
        )}

        {state.message && !state.errors && !pending && (
          <div className="mt-6">
            {state.imageUrl ? (
              <div className="space-y-4">
                <Alert>
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>Success!</AlertTitle>
                  <AlertDescription>Your image has been generated.</AlertDescription>
                </Alert>
                <div className="aspect-square w-full overflow-hidden rounded-lg border">
                  <Image
                    src={state.imageUrl}
                    alt={state.message || 'Generated pottery image'}
                    width={512}
                    height={512}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            ) : (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
