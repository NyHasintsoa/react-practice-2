import { blogCarouselSlide as slides } from "../constants";
import BlogHeroSlide from "./blog-hero-slide";
import { useCarousel } from "@/hooks/useCarousel";
import { HeroCarousel } from "@/components/ui";

export const BlogCarousel = () => {
  const carouselHook = useCarousel({ slides });

  return (
    <HeroCarousel carouselHook={carouselHook} slides={slides}>
      {slides.map((slide, index) => (
        <BlogHeroSlide
          key={slide.id}
          slide={slide}
          isActive={index === carouselHook.currentSlide}
        />
      ))}
    </HeroCarousel>
  );
};
