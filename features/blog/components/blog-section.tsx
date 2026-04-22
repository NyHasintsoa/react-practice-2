import { blogPosts } from "../constants";
import BlogCard from "./blog-card";

function BlogSection() {
  return (
    <section className="pt-0">
      <div className="container mx-auto px-4">
        <div className="flex flex-col">
          <div className="w-full">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}

            {/* Load more button */}
            <button
              type="button"
              className="btn btn-primary btn-outline w-full mt-6"
            >
              Load more post
              <svg
                className="w-4 h-4 ml-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
