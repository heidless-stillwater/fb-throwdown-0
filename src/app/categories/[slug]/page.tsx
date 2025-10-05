import { DUMMY_CATEGORIES, DUMMY_POSTS } from '@/lib/data';
import { PostCard } from '@/components/post-card';
import { notFound } from 'next/navigation';

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = DUMMY_CATEGORIES.find(c => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const posts = DUMMY_POSTS.filter(p => p.category.slug === params.slug);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold text-primary">Category</p>
        <h1 className="text-4xl font-bold font-headline">{category.name}</h1>
      </header>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-headline font-semibold">No Posts Found</h2>
          <p className="text-muted-foreground mt-2">There are no posts in this category yet.</p>
        </div>
      )}
    </div>
  );
}
