"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function TrustSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="trust" className="py-24 bg-gray-50 text-black overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif font-bold mb-6">
              End-to-End Project Management
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-600 text-lg mb-8 font-sans">
              We handle the entire conversion lifecycle, including legal building control permissions, structural adjustments, and certified trade installations. Our wide regional reach ensures we deploy fully equipped teams across the North West and Midlands.
            </motion.p>
            
            <motion.ul variants={containerVariants} className="space-y-4 mb-10">
              {[
                "Legal Building Control Permissions",
                "Complete Structural Adjustments",
                "Certified Trade Installations",
                "Experienced Building Teams"
              ].map((item, idx) => (
                <motion.li key={idx} variants={itemVariants} className="flex items-center text-lg font-semibold">
                  <CheckCircle2 className="text-[#0066ff] mr-3" size={24} />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            variants={itemVariants}
            className="relative group/pricing"
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="absolute inset-0 bg-[#0066ff] rounded-3xl translate-x-4 translate-y-4 -z-10 transition-transform duration-300 group-hover/pricing:translate-x-6 group-hover/pricing:translate-y-6" />
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 transition-shadow duration-300 group-hover/pricing:shadow-2xl">
              <h3 className="text-2xl font-bold mb-8 font-serif">Transparent Pricing Guides</h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-gray-100 pb-4">
                  <div>
                    <h4 className="text-lg font-bold">Single Structures</h4>
                    <p className="text-sm text-gray-500">Materials, electrics & finishes</p>
                  </div>
                  <div className="text-[#0066ff] font-bold text-xl">£5,500 – £7,000</div>
                </div>
                
                <div className="flex justify-between items-end border-b border-gray-100 pb-4">
                  <div>
                    <h4 className="text-lg font-bold">Double Structures</h4>
                    <p className="text-sm text-gray-500">Materials, electrics & finishes</p>
                  </div>
                  <div className="text-[#0066ff] font-bold text-xl">£10,000 – £13,000</div>
                </div>
                
                <p className="text-sm text-gray-500 mt-6 italic">
                  * Pricing is indicative. Contact us for a bespoke, transparent estimate tailored to your exact property requirements.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
