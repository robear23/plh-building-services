"use client";

import { motion } from "framer-motion";
import { Home, Hammer, Droplet, Zap } from "lucide-react";

export default function ServicesGrid() {
  const services = [
    {
      title: "Garage Conversions",
      description: "Transforming underutilized garage spaces into offices, playrooms, bedrooms, or annexes. All-inclusive packages handling building control, knock-throughs, and decoration.",
      icon: <Home className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Structural Building & Extensions",
      description: "Full-scale home extensions, brickwork, repointing, and structural updates. Supplying and fitting modern bi-fold doors to open up indoor-outdoor living spaces.",
      icon: <Hammer className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Kitchen & Bathroom",
      description: "Complete supply, plumbing, tiling, and fitting of modern bathrooms and luxury kitchens tailored to your exact specifications.",
      icon: <Droplet className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Multi-Trade Construction",
      description: "In-house trade capabilities including Joinery, Plastering, Plumbing, and Certified Electrical work for a seamless build process.",
      icon: <Zap className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 60,
        damping: 14
      }
    }
  };

  return (
    <section id="services" className="py-24 bg-white text-black">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Our Core Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg font-sans"
          >
            Operating as a complete design-and-build contractor, we offer specialized services to elevate your home.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -6,
                boxShadow: "0 20px 30px -10px rgba(0, 102, 255, 0.25)"
              }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="group relative overflow-hidden rounded-2xl h-80 cursor-pointer border border-transparent hover:border-[#0066ff]/20"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 transition-colors duration-500 group-hover:bg-black/70" />
              </div>
              
              {/* Content */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-8">
                <div className="text-[#0066ff] mb-4 bg-white/10 backdrop-blur-sm p-3 rounded-full w-max">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 font-serif group-hover:-translate-y-2 transition-transform duration-500">
                  {service.title}
                </h3>
                
                {/* Hover Reveal Description */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500">
                  <div className="overflow-hidden">
                    <p className="text-gray-200 mt-2 font-sans text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
