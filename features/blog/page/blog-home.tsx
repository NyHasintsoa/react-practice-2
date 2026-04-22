import { BlogCarousel } from "../components/blog-carousel";
import BlogSection from "../components/blog-section";
import GridBlogSection from "../components/grid-blog-section";

export function BlogHome() {
  return (
    <>
      <BlogCarousel />

      <BlogSection />

      <GridBlogSection />
    </>
  );
}
