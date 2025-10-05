import { AIToolClient } from './ai-tool-client';

export const metadata = {
  title: 'AI Content Tool | ThrowDown',
  description: 'Generate blog post ideas with the power of AI.',
};

export default function AIToolPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary">AI Content Tool</h1>
        <p className="text-lg text-muted-foreground">
          Stuck on what to write next? Enter a topic and let our AI generate creative blog post ideas for you.
        </p>
      </header>
      <AIToolClient />
    </div>
  );
}
