import type { User, Category, Tag, Post, Comment } from './types';

export const DUMMY_USERS: User[] = [
  { id: 'user-1', name: 'Alex Doe', email: 'alex@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=alex' },
  { id: 'user-2', name: 'Jane Smith', email: 'jane@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=jane' },
];

export const DUMMY_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Getting Started', slug: 'getting-started' },
  { id: 'cat-2', name: 'Monetization', slug: 'monetization' },
  { id: 'cat-3', name: 'SEO', slug: 'seo' },
  { id: 'cat-4', name: 'Content Strategy', slug: 'content-strategy' },
];

export const DUMMY_TAGS: Tag[] = [
  { id: 'tag-1', name: 'Beginner', slug: 'beginner' },
  { id: 'tag-2', name: 'Advanced', slug: 'advanced' },
  { id: 'tag-3', name: 'Marketing', slug: 'marketing' },
  { id: 'tag-4', name: 'Tools', slug: 'tools' },
  { id: 'tag-5', name: 'Productivity', slug: 'productivity' },
];

const DUMMY_COMMENTS: Comment[] = [
  { id: 'comment-1', text: 'This is a great article, thanks for sharing!', author: DUMMY_USERS[1], createdAt: '2023-10-27T10:30:00Z' },
  { id: 'comment-2', text: 'I found this very helpful. Looking forward to more posts.', author: DUMMY_USERS[0], createdAt: '2023-10-27T11:00:00Z' },
];

export const DUMMY_POSTS: Post[] = [
  {
    id: 'post-1',
    title: 'Your First Month of Blogging: A Complete Guide',
    slug: 'your-first-month-of-blogging',
    content: `
## Introduction
Starting a blog can be an exhilarating journey. In this guide, we'll walk you through everything you need to know to make your first month a resounding success. From choosing a niche to publishing your first post, we've got you covered.

## Step 1: Choosing Your Niche
The foundation of any successful blog is a well-defined niche. A niche is the specific topic or area of interest that your blog will focus on. Think about what you're passionate about, what you're knowledgeable in, and what audiences are looking for.

### Brainstorming Ideas
- What topics do you enjoy reading about?
- What problems can you solve for others?
- Is there a market for this niche?

## Step 2: Setting Up Your Blog
Once you have a niche, it's time to set up your platform. This involves choosing a domain name, selecting a hosting provider, and installing a content management system like WordPress.

- **Domain Name:** Keep it short, memorable, and relevant to your niche.
- **Hosting:** Choose a reliable provider that offers good performance and support.

## Step 3: Creating Your First Post
With your blog set up, it's time to create content. Your first post should introduce you and your blog's purpose to your readers. Make it engaging, well-structured, and visually appealing.

### Content Tips
- Use headings and subheadings to break up your text.
- Include high-quality images.
- End with a call-to-action, such as asking readers to comment or subscribe.

## Conclusion
Your first month is all about laying the groundwork. Don't worry about perfection; focus on consistency and providing value to your audience. Happy blogging!
    `,
    excerpt: 'Everything you need to know to make your first month of blogging a success, from choosing a niche to publishing your first post.',
    imageUrl: 'https://picsum.photos/seed/101/1200/800',
    imageHint: 'desk laptop',
    author: DUMMY_USERS[0],
    category: DUMMY_CATEGORIES[0],
    tags: [DUMMY_TAGS[0], DUMMY_TAGS[3]],
    comments: DUMMY_COMMENTS,
    createdAt: '2023-10-26T14:00:00Z',
  },
  {
    id: 'post-2',
    title: '10 Proven Ways to Monetize Your Blog in 2024',
    slug: 'monetize-your-blog-2024',
    content: `
## Turning Passion into Profit
Monetizing a blog is a goal for many content creators. In this post, we explore ten proven strategies to turn your blog into a revenue-generating asset.

1.  **Affiliate Marketing:** Promote products you love and earn a commission on sales.
2.  **Display Advertising:** Use networks like Google AdSense to show ads on your site.
3.  **Sponsored Posts:** Partner with brands to create content for them.
4.  **Selling Digital Products:** Create and sell ebooks, courses, or templates.
5.  **Offering Services:** Use your expertise to offer consulting or freelance services.
6.  **Memberships:** Create a premium content section for paying members.
7.  **Physical Products:** Sell merchandise related to your blog's niche.
8.  **Donations:** Allow readers to support you through platforms like Patreon or Ko-fi.
9.  **Webinars:** Host paid online workshops.
10. **Lead Generation:** Sell leads to other businesses in your niche.

Each of these methods has its pros and cons. The key is to find what works best for your audience and your content.
    `,
    excerpt: 'Discover ten effective strategies for turning your blog into a revenue-generating machine, from affiliate marketing to selling your own products.',
    imageUrl: 'https://picsum.photos/seed/104/1200/800',
    imageHint: 'analytics chart',
    author: DUMMY_USERS[1],
    category: DUMMY_CATEGORIES[1],
    tags: [DUMMY_TAGS[1], DUMMY_TAGS[2]],
    comments: [],
    createdAt: '2023-10-25T09:00:00Z',
  },
  {
    id: 'post-3',
    title: 'The Ultimate SEO Checklist for Bloggers',
    slug: 'seo-checklist-for-bloggers',
    content: `
## Rank Higher, Get More Traffic
Search Engine Optimization (SEO) is critical for driving organic traffic to your blog. This checklist covers the essential on-page, off-page, and technical SEO practices.

### On-Page SEO
- Keyword research and placement
- Compelling title tags and meta descriptions
- Optimized headings (H1, H2, H3)
- Internal and external linking
- Image alt text

### Off-Page SEO
- Building high-quality backlinks
- Social media promotion
- Guest blogging on authoritative sites

### Technical SEO
- Mobile-friendliness
- Site speed optimization
- Clean URL structure
- XML sitemap

By consistently applying these SEO best practices, you'll improve your blog's visibility in search engine results and attract a steady stream of readers.
    `,
    excerpt: 'A comprehensive checklist covering on-page, off-page, and technical SEO to help you rank higher and drive more organic traffic.',
    imageUrl: 'https://picsum.photos/seed/105/1200/800',
    imageHint: 'SEO strategy',
    author: DUMMY_USERS[0],
    category: DUMMY_CATEGORIES[2],
    tags: [DUMMY_TAGS[1], DUMMY_TAGS[3]],
    comments: [],
    createdAt: '2023-10-24T18:00:00Z',
  },
  {
    id: 'post-4',
    title: 'How to Create a Content Strategy That Drives Engagement',
    slug: 'create-content-strategy',
    content: `
## Content is King, But Strategy is Queen
Creating great content isn't enough; you need a strategy to ensure it reaches the right people and achieves your goals. A solid content strategy acts as a roadmap for your blog.

### Key Components of a Content Strategy
1.  **Define Your Goals:** What do you want to achieve? (e.g., increase traffic, build an email list, generate leads)
2.  **Know Your Audience:** Create detailed reader personas.
3.  **Content Pillars:** Identify 3-5 core topics that your blog will revolve around.
4.  **Content Calendar:** Plan your posts in advance to maintain consistency.
5.  **Promotion Plan:** Decide how you will distribute your content (social media, email, etc.).
6.  **Measure and Adapt:** Use analytics to track your performance and refine your strategy.

A well-thought-out content strategy will save you time, keep you focused, and dramatically increase your chances of success.
    `,
    excerpt: 'Learn how to build a robust content strategy that aligns with your goals, resonates with your audience, and drives meaningful engagement.',
    imageUrl: 'https://picsum.photos/seed/102/1200/800',
    imageHint: 'brainstorming ideas',
    author: DUMMY_USERS[1],
    category: DUMMY_CATEGORIES[3],
    tags: [DUMMY_TAGS[2], DUMMY_TAGS[4]],
    comments: [],
    createdAt: '2023-10-23T11:00:00Z',
  }
];
