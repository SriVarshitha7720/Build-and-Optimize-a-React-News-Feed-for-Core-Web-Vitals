export interface Author {
  name: string;
  avatarUrl: string;
}

export interface Article {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  thumbnailUrl: string;
  author: Author;
}

export interface Headline {
  id: string;
  title: string;
  category: string;
}

export const articles: Article[] = [
  {
    id: '1',
    date: '2026-06-25T10:00:00Z',
    title: 'The Rise of Quantum Computing in 2026',
    excerpt: 'Quantum computing is moving from theoretical labs to practical industrial use cases. Here is what you need to know about the latest breakthroughs.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Dr. Evelyn Foster',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '2',
    date: '2026-06-24T14:30:00Z',
    title: 'Designing Accessible User Interfaces',
    excerpt: 'Web accessibility is crucial for modern applications. Learn the best practices for building layouts that work for everyone, including ARIA standards.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Marcus Vance',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '3',
    date: '2026-06-26T08:15:00Z',
    title: 'Vite 7.0 Released: Speed Redefined',
    excerpt: 'The Vite team has announced version 7.0, featuring a completely rewritten bundler core and instant hot module replacement improvements.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Sarah Jenkins',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '4',
    date: '2026-06-23T09:00:00Z',
    title: 'CSS Container Queries in Production',
    excerpt: 'Container queries allow styling based on parent size rather than viewport. Explore how major e-commerce websites are implementing them today.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Alex Rivera',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '5',
    date: '2026-06-22T11:45:00Z',
    title: 'The Evolution of React Server Components',
    excerpt: 'React Server Components are changing how we build modern web apps. Discover how to balance client and server work to maximize SEO and UX.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Dr. Evelyn Foster',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '6',
    date: '2026-06-21T16:20:00Z',
    title: 'Clean Code: Best Practices for TypeScript in 2026',
    excerpt: 'Writing maintainable TypeScript requires leveraging advanced types while keeping the codebase clean. We examine several real-world design patterns.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Marcus Vance',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '7',
    date: '2026-06-20T10:10:00Z',
    title: 'Understanding Chrome rendering pipelines',
    excerpt: 'Delve deep into the browser rendering pipeline, exploring layout, paint, and compositing, and see how CSS properties trigger reflows.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Sarah Jenkins',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '8',
    date: '2026-06-19T13:00:00Z',
    title: 'AI Assistants: Pair Programming Paradigm',
    excerpt: 'Agentic AI coding tools have fundamentally altered software development. Developers are transitioning to system designers and orchestrators.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Alex Rivera',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '9',
    date: '2026-06-18T15:30:00Z',
    title: 'Rust for Frontend Developers: A Gentle Introduction',
    excerpt: 'With tooling like SWC and Turbopack built in Rust, understanding Rust is increasingly beneficial. We explore compiling Rust to WebAssembly.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Marcus Vance',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '10',
    date: '2026-06-17T09:15:00Z',
    title: 'The State of E-commerce Web Performance',
    excerpt: 'A study of over 10,000 online stores highlights the direct correlation between Core Web Vitals and purchase conversion rates.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Dr. Evelyn Foster',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '11',
    date: '2026-06-16T14:00:00Z',
    title: 'Mastering Cumulative Layout Shift (CLS)',
    excerpt: 'Layout shifts frustrate users and tank Lighthouse scores. We list the top five CSS mistakes that cause CLS and how to fix them.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Sarah Jenkins',
      avatarUrl: '/avatar.png'
    }
  },
  {
    id: '12',
    date: '2026-06-15T12:00:00Z',
    title: 'Vite vs. Webpack: A Detailed Build Comparison',
    excerpt: 'We benchmark build times, bundle sizes, and developer experience across several projects to see if Vite really holds up under large monorepos.',
    thumbnailUrl: '/thumbnail.png',
    author: {
      name: 'Alex Rivera',
      avatarUrl: '/avatar.png'
    }
  }
];

export const headlines: Headline[] = [
  { id: 'h1', title: 'Tech Stocks Hit Record Highs Amid AI Boom', category: 'Finance' },
  { id: 'h2', title: 'NASA Space Probe Safely Lands on Jupiter’s Moon', category: 'Science' },
  { id: 'h3', title: 'Global Climate Summit Reaches Landmark Carbon Agreement', category: 'Politics' },
  { id: 'h4', title: 'New Electric Vehicle Batteries Achieve 1000-Mile Range', category: 'Automotive' },
  { id: 'h5', title: 'Indie Video Game Tops Digital Sales Charts Globally', category: 'Gaming' }
];
