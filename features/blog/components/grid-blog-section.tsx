import { gridBlogPosts } from "../constants";
import GridBlogCard from "./grid-blog-card";

function GridBlogSection() {
  return (
    <section className="py-4">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gridBlogPosts.map((post) => (
            <GridBlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default GridBlogSection;
