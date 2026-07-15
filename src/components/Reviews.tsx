"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

interface Review {
  id: number;
  name: string;
  location: string;
  project: string;
  rating: number;
  text: string;
}

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const reviews: Review[] = [
    {
      id: 1,
      name: "Mark D.",
      location: "Glossop",
      project: "Double Garage Conversion",
      rating: 5,
      text: "PLH converted our double garage into a premium playroom and home office. The build was seamless from start to finish. They handled all building control permissions, structural knock-throughs, insulation, and decoration. Very professional team and clean throughout!"
    },
    {
      id: 2,
      name: "Sarah & John L.",
      location: "Wilmslow, Cheshire",
      project: "Home Extension & Bi-Folds",
      rating: 5,
      text: "Excellent service from start to finish. We had a kitchen extension done with modern bi-fold doors. The team was punctual, tidy, and extremely transparent with their pricing structures. The joinery work is absolutely flawless."
    },
    {
      id: 3,
      name: "James P.",
      location: "Didsbury, Manchester",
      project: "Kitchen & Structural Renovations",
      rating: 5,
      text: "Highly recommend PLH Building Services. They completed a structural alteration to open up our kitchen/dining area and installed a luxury kitchen. Having plumbing, electrical, and plastering trades all managed in-house made the build completely stress-free."
    },
    {
      id: 4,
      name: "Rebecca T.",
      location: "Buxton, Derbyshire",
      project: "Garage Conversion to Bedroom",
      rating: 5,
      text: "Outstanding craftsmanship. PLH transformed our single garage into an annex bedroom. They completed it well within the estimated £5,500–£7,000 budget range, including all electrics and finishes. Extremely trustworthy builders."
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        handleNext();
      }, 7000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isHovered]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const setSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0
    })
  };

  return (
    <section id="reviews" className="py-24 bg-white text-black overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg font-sans"
          >
            Read reviews from satisfied homeowners who have experienced our design-and-build construction work.
          </motion.p>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative max-w-4xl mx-auto bg-gray-50 border border-gray-100 rounded-3xl p-8 md:p-16 shadow-lg min-h-[350px] flex flex-col justify-between"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Decorative quote icon */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.4, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute top-8 left-8 text-blue-100 pointer-events-none"
          >
            <Quote size={80} />
          </motion.div>

          <div className="relative overflow-hidden flex-grow flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full text-center flex flex-col items-center"
              >
                {/* Stars */}
                <div className="flex justify-center mb-6 gap-1">
                  {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ delay: i * 0.06, type: "spring", stiffness: 200, damping: 12 }}
                    >
                      <Star className="text-[#0066ff] fill-[#0066ff]" size={22} />
                    </motion.div>
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-lg md:text-2xl font-serif font-medium leading-relaxed text-gray-800 mb-8 max-w-2xl italic">
                  "{reviews[currentIndex].text}"
                </blockquote>

                {/* Client Info */}
                <div>
                  <cite className="not-italic text-lg font-bold text-black font-serif block">
                    {reviews[currentIndex].name}
                  </cite>
                  <span className="text-sm font-semibold tracking-wider text-gray-500 uppercase font-sans">
                    {reviews[currentIndex].project} &bull; {reviews[currentIndex].location}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8 border-t border-gray-200/60 pt-6">
            
            {/* Left Button */}
            <motion.button
              onClick={handlePrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-100 rounded-full transition-colors duration-200 text-gray-700 hover:text-black shadow-sm cursor-pointer"
              aria-label="Previous Review"
            >
              <ChevronLeft size={20} />
            </motion.button>

            {/* Pagination Dots */}
            <div className="flex gap-2.5">
              {reviews.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSlide(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === index
                      ? "bg-[#0066ff] w-6"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Right Button */}
            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-100 rounded-full transition-colors duration-200 text-gray-700 hover:text-black shadow-sm cursor-pointer"
              aria-label="Next Review"
            >
              <ChevronRight size={20} />
            </motion.button>

          </div>

        </div>

      </div>
    </section>
  );
}
