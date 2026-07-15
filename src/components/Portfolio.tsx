"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: number;
  title: string;
  category: "Garage Conversions" | "Extensions & Structural" | "Kitchens & Bathrooms";
  location: string;
  image: string;
}

export default function Portfolio() {
  const categories = ["All", "Garage Conversions", "Extensions & Structural", "Kitchens & Bathrooms"] as const;
  const [activeTab, setActiveTab] = useState<string>("All");

  const projects: Project[] = [
    {
      id: 1,
      title: "Premium Garage to Cozy Home Office",
      category: "Garage Conversions",
      location: "Glossop, Derbyshire",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 2,
      title: "Double Garage Annex Conversion",
      category: "Garage Conversions",
      location: "Altrincham, Manchester",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 3,
      title: "Modern Rear Extension & Bi-Fold Doors",
      category: "Extensions & Structural",
      location: "Wilmslow, Cheshire",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 4,
      title: "Traditional Brick Extension & Landscaping",
      category: "Extensions & Structural",
      location: "Buxton, Derbyshire",
      image: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 5,
      title: "Luxury Kitchen Installation & Joinery",
      category: "Kitchens & Bathrooms",
      location: "Didsbury, Manchester",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: 6,
      title: "High-End Tile & Bathroom Fitting",
      category: "Kitchens & Bathrooms",
      location: "Knutsford, Cheshire",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const tabContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const tabItemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
  };

  const filteredProjects = activeTab === "All"
    ? projects
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="portfolio" className="py-24 bg-gray-50 text-black">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Our Work Portfolio
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg font-sans"
          >
            Explore a curated selection of our elite garage conversions, extensions, and high-end remodeling projects across the North West and Midlands.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <motion.div 
          variants={tabContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              variants={tabItemVariants}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer ${
                activeTab === cat
                  ? "bg-[#0066ff] text-white shadow-lg shadow-blue-500/20"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.12)" }}
                transition={{ duration: 0.4 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 h-96 flex flex-col justify-end cursor-pointer"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-[750ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block bg-[#0066ff]/90 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
                    {project.category}
                  </span>
                  
                  <h3 className="text-xl font-bold font-serif leading-snug mb-2 group-hover:text-blue-100 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm font-medium font-sans mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-1.5 text-[#0066ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {project.location}
                  </p>

                  <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 overflow-hidden transition-all duration-300 pt-2 border-t border-white/20">
                    <p className="text-xs text-gray-300 italic">
                      Completed to building control standards with in-house plumbing & electrics.
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
