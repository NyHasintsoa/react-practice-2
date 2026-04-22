import { CardOverlayIcon } from "@/components/icons";
import { BACKEND_HOST } from "@/configs/env";

interface GridBlogPost {
  id: number;
  title: string;
  image: string;
  author: string;
  date: string;
  overlayIcon?: {
    type: "rating" | "video" | "audio";
    value: string;
    color: string;
  };
}

interface GridBlogCardProps {
  post: GridBlogPost;
}

const GridBlogCard: React.FC<GridBlogCardProps> = ({ post }) => {
  return (
    <div className="card bg-base-100 shadow-sm hover:shadow-md transition-all duration-300 mb-6 group">
      <div className="relative overflow-hidden">
        <img
          className="card-image w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          src={BACKEND_HOST + post.image}
          alt={post.title}
        />

        {post.overlayIcon && (
          <CardOverlayIcon
            type={post.overlayIcon.type}
            value={post.overlayIcon.value}
            color={post.overlayIcon.color}
          />
        )}
      </div>

      {/* Card Body */}
      <div className="card-body p-0 pt-3">
        <h4 className="card-title text-lg font-bold line-clamp-2 mb-2">
          <a
            href="/post-single.html"
            className="link link-hover text-base-content no-underline hover:text-primary transition-colors"
          >
            {post.title}
          </a>
        </h4>

        {/* Card Info */}
        <div className="flex items-center text-xs uppercase tracking-wide text-base-content/60 space-x-2">
          <a
            href="#"
            className="link link-hover no-underline hover:text-primary transition-colors"
          >
            {post.author}
          </a>
          <span className="text-base-content/40">•</span>
          <span> {post.date} </span>
        </div>
      </div>
    </div>
  );
};

export default GridBlogCard;
