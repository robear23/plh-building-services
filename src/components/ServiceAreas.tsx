"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function ServiceAreas() {
  const regions = ["Manchester", "Cheshire", "Yorkshire", "Derbyshire"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 12
      }
    }
  };

  return (
    <section id="areas" className="py-24 bg-black text-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-[#0066ff]/20 blur-3xl z-0" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-[#0066ff]/20 blur-3xl z-0" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold mb-6"
        >
          Our Service Areas
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto font-sans"
        >
          Primary base in <strong className="text-white">Glossop, United Kingdom</strong>. We are mobile and fully equipped to deploy experienced building teams across major northern counties.
        </motion.p>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-4xl mx-auto"
        >
          {regions.map((region, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                borderColor: "#0066ff",
                boxShadow: "0 0 20px rgba(0, 102, 255, 0.35)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="flex items-center bg-gray-900 border border-gray-800 px-6 py-4 rounded-full shadow-lg cursor-pointer transition-colors duration-300"
            >
              <MapPin className="text-[#0066ff] mr-3" size={20} />
              <span className="font-bold text-lg">{region}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
