import type { BlogPost } from "../types";
import AuthorInfo from "./author-info";
import CategoryBadge from "./category-badge";

interface BlogCardProps {
  post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <div className="card border border-base-300 rounded-3 p-4 mb-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Content - Categories, Title, Author */}
        <div className="lg:col-span-5">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-3">
            {post.categories.map((category, index) => (
              <CategoryBadge
                key={index}
                label={category.label}
                color={category.color}
              />
            ))}
          </div>
          
          {/* Title */}
          <h2 className="card-title text-2xl font-bold mb-4">
            <a 
              href="/post-single-6.html" 
              className="link link-hover text-base-content no-underline hover:text-primary transition-colors"
            >
              {post.title}
            </a>
          </h2>
          
          {/* Author Info */}
          <AuthorInfo
            author={post.author}
            date={post.date}
            readTime={post.readTime}
          />
        </div>
        
        {/* Middle Content - Excerpt */}
        <div className="lg:col-span-4">
          <p className="text-base-content/70 leading-relaxed">
            {post.excerpt}
          </p>
        </div>
        
        {/* Right Content - Image */}
        <div className="lg:col-span-3">
          <div className="aspect-w-4 aspect-h-3 rounded-3 overflow-hidden">
            <img 
              className="w-full h-48 object-cover rounded-3" 
              src={post.image} 
              alt={post.title}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogCard