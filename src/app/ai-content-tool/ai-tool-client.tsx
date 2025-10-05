'use client';

import { useState } from 'react';
import { generateBlogIdeas, type GenerateBlogIdeasOutput } from '@/ai/flows/incorporate-suggested-keywords';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Loader2, Wand2 } from 'lucide-react';

export function AIToolClient() {
  const [topic, setTopic] = useState('');
  const [includeKeywords, setIncludeKeywords] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateBlogIdeasOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const ideas = await generateBlogIdeas({ topic, includeKeywords });
      setResult(ideas);
    } catch (err) {
      setError('An error occurred while generating ideas. Please try again.');
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Idea Generator</CardTitle>
          <CardDescription>Enter a topic and choose whether to include suggested keywords.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Textarea
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., 'digital marketing for beginners', 'healthy breakfast recipes'"
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="include-keywords"
                checked={includeKeywords}
                onCheckedChange={setIncludeKeywords}
              />
              <Label htmlFor="include-keywords">Include Suggested Keywords</Label>
            </div>
            <Button type="submit" disabled={loading || !topic}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Ideas
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <Card className="bg-destructive/10 border-destructive">
            <CardHeader>
                <CardTitle className="text-destructive">Error</CardTitle>
                <CardDescription className="text-destructive/80">{error}</CardDescription>
            </CardHeader>
        </Card>
      )}

      {result && (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold font-headline text-center">Generated Ideas</h2>
          {result.ideas.map((idea, index) => (
            <Card key={index} className="overflow-hidden">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{idea.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{idea.description}</p>
                {idea.suggestedKeywords && idea.suggestedKeywords.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold mb-2">Suggested Keywords:</h4>
                    <div className="flex flex-wrap gap-2">
                      {idea.suggestedKeywords.map((keyword, kwIndex) => (
                        <Badge key={kwIndex} variant="secondary">{keyword}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
