import { DUMMY_POSTS } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { CommentSection } from '@/components/comment-section';
import { Calendar, Tag as TagIcon } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function PostPage({ params }: { params: { id: string } }) {
  const post = DUMMY_POSTS.find(p => p.slug === params.id || p.id === params.id);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto space-y-8">
      <header className="space-y-4">
        <div className="relative h-96 rounded-lg overflow-hidden">
          <Image src={post.imageUrl} alt={post.title} fill className="object-cover" data-ai-hint={post.imageHint} />
        </div>
        <Badge variant="secondary">{post.category.name}</Badge>
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={post.author.avatarUrl} />
                    <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{post.author.name}</span>
            </div>
            <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleDateString()}</time>
            </div>
        </div>
      </header>
      
      <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-headline prose-headings:text-primary prose-a:text-accent hover:prose-a:text-accent/80">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      {post.videoUrl && (
        <div className="aspect-video">
            <iframe 
                width="100%" 
                height="100%" 
                src={post.videoUrl} 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="rounded-lg"
            ></iframe>
        </div>
      )}

      <div className="flex items-center gap-2">
        <TagIcon className="h-5 w-5 text-muted-foreground" />
        {post.tags.map(tag => (
          <Link key={tag.id} href={`/tags/${tag.slug}`}>
            <Badge variant="outline">{tag.name}</Badge>
          </Link>
        ))}
      </div>

      <CommentSection postId={post.id} comments={post.comments} />
    </article>
  );
}
