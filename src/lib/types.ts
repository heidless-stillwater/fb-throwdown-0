export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
};

export type Comment = {
  id: string;
  text: string;
  author: User;
  createdAt: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Tag = {
  id: string;
  name: string;
  slug: string;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  imageUrl: string;
  videoUrl?: string;
  imageHint: string;
  author: User;
  category: Category;
  tags: Tag[];
  comments: Comment[];
  createdAt: string;
};
