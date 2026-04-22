import type { BlogPost } from "../types";

const blogPosts: BlogPost[] = [
  {
    id: 1,
    categories: [
      { label: 'Marketing', color: 'badge-error' },
      { label: 'Startups', color: 'badge-neutral' }
    ],
    title: '7 common mistakes everyone makes while traveling',
    excerpt: 'For who thoroughly her boy estimating conviction. Removed demands expense account in outward tedious do. Particular way thoroughly unaffected projection favorable Mrs can be projecting own...',
    author: {
      name: 'Lori Ferguson',
      avatar: '/assets/images/avatar/07.jpg'
    },
    date: 'Mar 07, 2022',
    readTime: '5 min read',
    image: '/assets/images/blog/4by3/07.jpg'
  },
  {
    id: 2,
    categories: [
      { label: 'Travel', color: 'badge-success' }
    ],
    title: 'Never underestimate the influence of social media',
    excerpt: 'Perceived end knowledge certainly day sweetness why cordially. Ask a quick six seven offer see among. Handsome met debating sir dwelling age material...',
    author: {
      name: 'Samuel Bishop',
      avatar: '/assets/images/avatar/02.jpg'
    },
    date: 'Jul 15, 2020',
    readTime: '9 min read',
    image: '/assets/images/blog/4by3/02.jpg'
  },
  {
    id: 3,
    categories: [
      { label: 'Investment', color: 'badge-warning' },
      { label: 'Business', color: 'badge-primary' }
    ],
    title: 'Best Twitter accounts for learning about investment',
    excerpt: 'Speedily say has suitable disposal add boy. On forth doubt miles of child. Exercise joy man children rejoiced. Yet uncommonly his ten who diminution astonished...',
    author: {
      name: 'Joan Wallace',
      avatar: '/assets/images/avatar/03.jpg'
    },
    date: 'Dec 18, 2022',
    readTime: '2 min read',
    image: '/assets/images/blog/4by3/01.jpg'
  },
  {
    id: 4,
    categories: [
      { label: 'Covid-19', color: 'badge-neutral' }
    ],
    title: '10 facts about business that will instantly put you in a good mood',
    excerpt: 'Comfort reached gay perhaps chamber his six detract besides add. Moonlight newspaper up its enjoyment agreeable depending. Timed voice share led him to widen noisy young...',
    author: {
      name: 'Bryan Knight',
      initials: 'BK',
      avatar: ''
    },
    date: 'May 30, 2022',
    readTime: '5 min read',
    image: '/assets/images/blog/4by3/03.jpg'
  },
  {
    id: 5,
    categories: [
      { label: 'Tricks', color: 'badge-primary' },
      { label: 'Photography', color: 'badge-neutral' }
    ],
    title: '10 biggest problem of startups, and how you can fix it',
    excerpt: 'Yet remarkably appearance get him his projection. Diverted endeavor bed peculiar men the not desirous. Acuteness abilities ask can offending furnished fulfilled sex...',
    author: {
      name: 'Billy Vasquez',
      avatar: '/assets/images/avatar/04.jpg'
    },
    date: 'Aug 15, 2022',
    readTime: '18 min read',
    image: '/assets/images/blog/4by3/02.jpg'
  }
];

export default blogPosts;