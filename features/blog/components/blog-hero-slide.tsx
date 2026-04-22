import { BACKEND_HOST } from "@/configs/env";
import type { Slide } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface HeroSlideProps {
  slide: Slide;
  isActive: boolean;
}

const BlogHeroSlide: React.FC<HeroSlideProps> = ({ slide, isActive }) => {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Background Image Card */}
          <div
            className="card card-side rounded-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${BACKEND_HOST + slide.backgroundImage})`,
            }}
          >
            {/* Gradient Overlay */}
            <div className="card-body bg-gradient-to-t from-black/70 via-black/40 to-transparent p-3 sm:p-5">
              <div className="flex flex-col justify-end h-full">
                <div className="w-full mt-auto">
                  <div className="w-full md:w-10/12 lg:w-7/12">
                    {/* Category Badge */}
                    <a
                      href="#"
                      className={`badge ${slide.category.color} gap-2 mb-4 border-0`}
                    >
                      <div className="w-2 h-2 rounded-full bg-current opacity-70"></div>
                      {slide.category.label}
                    </a>

                    {/* Title */}
                    <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-normal mb-4">
                      <a
                        href="/post-single-4.html"
                        className="link link-hover no-underline hover:text-primary transition-colors"
                      >
                        {slide.title}
                      </a>
                    </h2>

                    {/* Description */}
                    <p className="text-white text-lg mb-6 opacity-90">
                      {slide.description}
                    </p>

                    {/* Author Info */}
                    <div className="flex flex-wrap items-center text-white gap-4">
                      {/* Author */}
                      <div className="flex items-center space-x-3">
                        <div className="avatar">
                          <div className="w-8 h-8 rounded-full">
                            <img
                              src={slide.author.avatar}
                              alt={slide.author.name}
                              className="rounded-full"
                            />
                          </div>
                        </div>
                        <span>
                          by{" "}
                          <a
                            href="#"
                            className="link link-hover no-underline hover:text-primary transition-colors"
                          >
                            {slide.author.name}
                          </a>
                        </span>
                      </div>

                      {/* Date */}
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline">{slide.date}</span>

                      {/* Read Time */}
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {slide.readTime}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BlogHeroSlide;
