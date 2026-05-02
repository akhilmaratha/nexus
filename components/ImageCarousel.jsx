"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const carouselImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=500&fit=crop",
    title: "Learn Together",
    description: "Join thousands of students in our vibrant learning community",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=500&fit=crop",
    title: "Expert Instructors",
    description: "Learn from industry professionals and experienced educators",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=500&fit=crop",
    title: "Flexible Learning",
    description: "Study at your own pace, anytime, anywhere",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&h=500&fit=crop",
    title: "Certified Courses",
    description: "Earn recognized certifications upon completion",
  },
];

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay]);

  const goToPrevious = () => {
    setCurrent((prev) =>
      prev === 0 ? carouselImages.length - 1 : prev - 1
    );
    setAutoplay(false);
  };

  const goToNext = () => {
    setCurrent((prev) => (prev + 1) % carouselImages.length);
    setAutoplay(false);
  };

  return (
    <div
      className="relative w-full h-96 sm:h-125 overflow-hidden rounded-2xl shadow-2xl group"
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            fill
            sizes="100vw"
           
            src={carouselImages[current].src}
            alt={carouselImages[current].title}
            className="object-cover"
            style={{ objectPosition: "center" }}
          />
          {/* Gradient Overlay */}
          {/* <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent" /> */}

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="absolute bottom-0 left-0 right-0 px-6 sm:px-12 py-8 sm:py-12 text-white"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">
              {carouselImages[current].title}
            </h2>
            <p className="text-base sm:text-lg text-gray-200">
              {carouselImages[current].description}
            </p>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft size={24} />
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100"
      >
        <ChevronRight size={24} />
      </motion.button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {carouselImages.map((_, idx) => (
          <motion.button
            key={idx}
            onClick={() => {
              setCurrent(idx);
              setAutoplay(false);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === current ? "bg-white w-8" : "bg-white/50 w-2"
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Autoplay Indicator */}
      <div className="absolute top-4 right-4 z-10 text-white text-xs bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
        {current + 1} / {carouselImages.length}
      </div>
    </div>
  );
}
