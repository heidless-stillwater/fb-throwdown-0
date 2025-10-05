import { PlaceHolderImages } from './placeholder-images';

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
    hint: string;
  };
  tags: string[];
  categories: string[];
};

const getImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    return {
      src: 'https://picsum.photos/seed/fallback/600/400',
      width: 600,
      height: 400,
      alt: 'Fallback placeholder image',
      hint: 'placeholder',
    };
  }
  const url = new URL(image.imageUrl);
  // For unsplash URLs, width is in query param 'w'. Let's assume a 16:9 aspect ratio for height.
  const width = url.searchParams.get('w') ? parseInt(url.searchParams.get('w')!, 10) : 1080;
  const height = Math.round(width * 9 / 16);

  return {
    src: image.imageUrl,
    width: width,
    height: height,
    alt: image.description,
    hint: image.imageHint,
  };
};

const posts: Post[] = [
  {
    slug: 'the-zen-of-the-wheel',
    title: 'The Zen of the Pottery Wheel',
    date: 'May 20, 2024',
    excerpt: 'Finding mindfulness and flow while shaping clay. A journey into the meditative practice of pottery.',
    content: `
<p>There's a unique state of mind one enters when sitting at the pottery wheel. The gentle whir of the motor, the cool, yielding feel of the clay in your hands, and the intense focus required to center it create a bubble of tranquility. This is the zen of the pottery wheel—a meditative state where the outside world fades away, leaving only you and the form taking shape beneath your fingers.</p>
<p>It's a practice in patience and acceptance. Some days, the clay seems to have a will of its own, resisting every effort to center it. Other days, it glides effortlessly into the shape you envision. Both experiences teach valuable lessons: about letting go of control, about persisting through challenges, and about finding beauty in imperfection.</p>
<p>This process is more than just making a pot; it's a form of active meditation that grounds you in the present moment. The physical connection to the earth through clay is profoundly calming, offering a much-needed antidote to the digital saturation of modern life.</p>`,
    image: getImage('post2'),
    tags: ['Mindfulness', 'Technique', 'Beginners'],
    categories: ['Philosophy'],
  },
  {
    slug: 'glazing-basics-from-drab-to-fab',
    title: 'Glazing Basics: From Drab to Fab',
    date: 'May 15, 2024',
    excerpt: 'An introduction to the magical world of glazes. Learn how to turn your bisque-fired pieces into vibrant works of art.',
    content: `
<p>Glazing is where the magic happens. It's the process that transforms a plain, porous bisque-fired piece into a vibrant, durable, and functional work of art. But for beginners, the world of glazes can be intimidating. With countless colors, finishes, and application techniques, where do you start?</p>
<p>This guide breaks down the basics. We'll cover the three main types of glazes: transparent, opaque, and matte. We'll explore different application methods like dipping, brushing, and spraying, and discuss the importance of thickness for achieving the desired result.</p>
<h3>Key Takeaways:</h3>
<ul>
  <li><strong>Always Test:</strong> Glazes can look completely different on the test tile versus your final piece. Always run a test fire.</li>
  <li><strong>Consistency is Key:</strong> Ensure your glaze is mixed to the right consistency (think heavy cream) for an even coat.</li>
  <li><strong>Safety First:</strong> Many glazes contain materials that can be harmful if inhaled. Always work in a well-ventilated area and wear a mask.</li>
</ul>
<p>Embrace experimentation! The happy accidents in glazing often lead to the most beautiful and unexpected results.</p>`,
    image: getImage('post3'),
    tags: ['Glazing', 'Colors', 'Tutorial'],
    categories: ['Techniques'],
  },
  {
    slug: 'discovering-wabi-sabi-in-pottery',
    title: 'Discovering Wabi-Sabi in Pottery',
    date: 'May 10, 2024',
    excerpt: 'Exploring the Japanese aesthetic of finding beauty in imperfection and how it applies to handmade ceramics.',
    content: `
<p>In a world that often strives for flawless perfection, the Japanese philosophy of wabi-sabi offers a refreshing perspective. Wabi-sabi is the art of finding beauty in imperfection, appreciating the transient and incomplete. In pottery, this translates to embracing the quirks and unique characteristics of a handmade object.</p>
<p>A slightly asymmetrical rim, an uneven glaze, the visible mark of the potter's thumb—these are not flaws. They are the story of the piece, the evidence of its creation by human hands. This philosophy encourages us to move away from mass-produced uniformity and celebrate the individual character of each creation.</p>
<p>Creating with a wabi-sabi mindset means letting go of the pursuit of a perfect outcome and instead focusing on the process. It's about honoring the natural qualities of the clay and allowing for serendipity. The result is pottery that feels authentic, humble, and deeply connected to nature.</p>`,
    image: getImage('post1'),
    tags: ['Wabi-Sabi', 'Philosophy', 'Handmade'],
    categories: ['Inspiration', 'Styles'],
  },
  {
    slug: 'essential-tools-for-the-beginner-potter',
    title: 'Essential Tools for the Beginner Potter',
    date: 'May 5, 2024',
    excerpt: 'Starting your pottery journey? Here are the must-have tools to get you started on the right foot.',
    content: `
<p>Walking into a pottery supply store for the first time can be overwhelming. The walls are lined with tools of all shapes and sizes. What do you actually need? While the list of potential gadgets is endless, a beginner can get started with just a few essential items.</p>
<h3>The Starter Kit:</h3>
<ul>
  <li><strong>Sponge:</strong> A natural or synthetic sponge is crucial for smoothing, shaping, and managing water on the wheel.</li>
  <li><strong>Wire Clay Cutter:</strong> A simple wire tool for slicing through clay and removing your finished piece from the wheel head or bat.</li>
  <li><strong>Wooden Rib:</strong> A kidney-shaped wooden tool used for shaping and smoothing walls.</li>
  <li><strong>Needle Tool:</strong> A sharp needle for trimming the rim of your pot and for scoring and slipping.</li>
  <li><strong>Trimming Tools:</strong> A set of looped tools for carving away excess clay from the base of your leather-hard pieces.</li>
  <li><strong>Bucket:</strong> A dedicated bucket for water and creating slip.</li>
</ul>
<p>That's it! With these basic tools, you can create a wide variety of forms. As you advance, you'll naturally discover other tools that suit your specific style and projects, but this simple kit is the perfect foundation for any aspiring potter.</p>`,
    image: getImage('post6'),
    tags: ['Tools', 'Beginners', 'Guide'],
    categories: ['Getting Started'],
  },
];

export function getPosts() {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}
