export interface BlogPost {
  id: number;
  categories: { label: string; color: string }[];
  title: string;
  excerpt: string;
  author: {
    name: string;
    avatar: string;
    initials?: string;
  };
  date: string;
  readTime: string;
  image: string;
}

export interface GridBlogPost {
  id: number;
  title: string;
  image: string;
  author: string;
  date: string;
  overlayIcon?: {
    type: 'rating' | 'video' | 'audio';
    value: string;
    color: string;
  };
}

export interface Slide {
  id: number;
  backgroundImage: string;
  category: {
    label: string;
    color: string;
  };
  title: string;
  description: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  readTime: string;
}