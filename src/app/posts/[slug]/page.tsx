import { getPostBySlug, getPosts } from '@/lib/posts';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

export async function generateStaticParams() {
  const posts = getPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-8 md:py-12 max-w-4xl animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl text-accent-foreground mb-4 leading-tight">{post.title}</h1>
        <p className="text-muted-foreground">{post.date}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {post.categories.map((category) => (
            <Badge key={category} variant="secondary">{category}</Badge>
          ))}
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">{tag}</Badge>
          ))}
        </div>
      </header>

      <div className="mb-8 overflow-hidden rounded-lg shadow-lg">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          width={1200}
          height={675}
          data-ai-hint={post.image.hint}
          className="w-full object-cover"
          priority
        />
      </div>

      <div
        className="prose dark:prose-invert lg:prose-xl max-w-none font-body"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
