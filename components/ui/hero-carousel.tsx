import { cn } from "@/libs/utils";
import { PauseIcon, PlayIcon } from "lucide-react";
import type { ReactNode } from "react";
import type React from "react";

interface HeroCarouselProps {
  carouselHook: {
    currentSlide: number;
    isAutoPlaying: boolean;
    setIsAutoPlaying: React.Dispatch<React.SetStateAction<boolean>>;
    nextSlide: () => void;
    prevSlide: () => void;
    goToSlide: (index: number) => void;
  };
  slides: Array<unknown>;
  className?: string;
  children: ReactNode;
}

function HeroCarousel({
  carouselHook,
  slides,
  className,
  children,
}: HeroCarouselProps) {
  return (
    <section className="pt-0">
      <div className="container mx-auto px-4">
        <div className="flex flex-col">
          <div className="w-full">
            <div className="relative rounded-3 overflow-hidden">
              <div
                className={cn(
                  "relative overflow-hidden",
                  !className && "h-96 sm:h-[500px] md:h-[600px]"
                )}
              >
                {children}
              </div>

              <button
                onClick={carouselHook.prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 btn btn-circle btn-sm glass text-white hover:bg-white/20 transition-all duration-300"
                aria-label="Previous slide"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={carouselHook.nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 btn btn-circle btn-sm glass text-white hover:bg-white/20 transition-all duration-300"
                aria-label="Next slide"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => carouselHook.goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === carouselHook.currentSlide
                        ? "bg-white scale-125"
                        : "bg-white/50 hover:bg-white/70"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Auto-play Toggle */}
              <button
                onClick={() =>
                  carouselHook.setIsAutoPlaying(!carouselHook.isAutoPlaying)
                }
                className="absolute bottom-6 right-6 z-20 btn btn-sm glass text-white hover:bg-white/20 transition-all duration-300"
              >
                {carouselHook.isAutoPlaying ? (
                  <PlayIcon className="shrink-0" />
                ) : (
                  <PauseIcon className="shrink-0" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroCarousel;
