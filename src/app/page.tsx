import { getPosts } from '@/lib/posts';
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function Home() {
  const posts = getPosts();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12 animate-in fade-in duration-500">
        <h1 className="text-4xl md:text-6xl font-headline text-accent-foreground mb-4">
          From the Studio
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Discover the art and craft of pottery. Insights, techniques, and stories from the wheel.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-500 delay-300">
        {posts.map((post) => (
          <Link href={`/posts/${post.slug}`} key={post.slug} className="group">
            <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    width={post.image.width}
                    height={post.image.height}
                    data-ai-hint={post.image.hint}
                    className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-105"
                  />
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-6">
                <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
                <CardTitle className="font-headline text-2xl mb-2 leading-tight group-hover:text-primary">
                  {post.title}
                </CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
