import type { GridBlogPost } from "../types";

const gridBlogPosts: GridBlogPost[] = [
  {
    id: 1,
    title: '7 common mistakes everyone makes while traveling',
    image: '/images/blog/posts/grid-blog-posts.jpg',
    author: 'Louis Ferguson',
    date: 'Mar 07, 2022'
  },
  {
    id: 2,
    title: 'Skills that you can learn from business',
    image: '/images/blog/posts/grid-blog-posts.jpg',
    author: 'Samuel Bishop',
    date: 'Aug 15, 2022',
    overlayIcon: {
      type: 'rating',
      value: '8.5',
      color: 'bg-white bg-opacity-10 bg-blur text-white'
    }
  },
  {
    id: 3,
    title: '10 tell-tale signs you need to get a new business',
    image: '/images/blog/posts/grid-blog-posts.jpg',
    author: 'Dennis Barrett',
    date: 'Jun 01, 2022'
  },
  {
    id: 4,
    title: 'This is why this year will be the year of startups',
    image: '/images/blog/posts/grid-blog-posts.jpg',
    author: 'Bryan Knight',
    date: 'Dec 07, 2022'
  },
  {
    id: 5,
    title: 'Best Pinterest Boards for learning about business',
    image: '/images/blog/posts/grid-blog-posts.jpg',
    author: 'Judy Nguyen',
    date: 'Sep 07, 2022',
    overlayIcon: {
      type: 'video',
      value: 'video',
      color: 'bg-success text-white'
    }
  },
  {
    id: 6,
    title: 'How did we get here? The real history of our business',
    image: '/images/blog/posts/grid-blog-posts.jpg',
    author: 'Amanda Reed',
    date: 'Aug 06, 2022'
  },
  {
    id: 7,
    title: 'Facts about business that will put you in a good mood',
    image: '/images/blog/posts/grid-blog-posts.jpg',
    author: 'Joan Wallace',
    date: 'Feb 18, 2022'
  },
  {
    id: 8,
    title: 'Questions everyone working in IT should know how to answer',
    image: '/images/blog/posts/grid-blog-posts.jpg',
    author: 'Lori Stevens',
    date: 'Jun 03, 2022',
    overlayIcon: {
      type: 'audio',
      value: 'audio',
      color: 'bg-danger text-white'
    }
  }
];

export default gridBlogPosts