"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Garage Conversion",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const projectOptions = [
    "Garage Conversion",
    "Home Extension & Structural",
    "Kitchen & Bathroom",
    "Joinery & Carpentry",
    "Multi-Trade Support / Other"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) tempErrors.phone = "Phone number is required";
    if (!formData.message.trim()) tempErrors.message = "Message details are required";
    return tempErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tempErrors = validate();
    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "Garage Conversion",
      message: ""
    });
  };

  const listContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 } 
    }
  };

  const formContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  };

  const formRowVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 } 
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 text-black border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Business Details */}
          <div className="lg:col-span-5">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif font-bold mb-6"
            >
              Get in Touch
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-600 text-lg mb-10 font-sans"
            >
              Ready to start your garage conversion or home extension? Contact our team for an elite, end-to-end building solution and a transparent project estimate.
            </motion.p>

            <motion.div 
              variants={listContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8 font-sans"
            >
              
              <motion.div variants={listItemVariants} className="flex items-start">
                <div className="bg-[#0066ff] text-white p-3.5 rounded-full mr-5 shadow-md shadow-blue-500/10">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Phone Number</h4>
                  <a href="tel:+447794725652" className="text-xl font-bold hover:text-[#0066ff] transition-colors">
                    +44 7794 725652
                  </a>
                </div>
              </motion.div>

              <motion.div variants={listItemVariants} className="flex items-start">
                <div className="bg-[#0066ff] text-white p-3.5 rounded-full mr-5 shadow-md shadow-blue-500/10">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</h4>
                  <a href="mailto:hall7ie7@live.co.uk" className="text-xl font-bold hover:text-[#0066ff] transition-colors">
                    hall7ie7@live.co.uk
                  </a>
                </div>
              </motion.div>

              <motion.div variants={listItemVariants} className="flex items-start">
                <div className="bg-[#0066ff] text-white p-3.5 rounded-full mr-5 shadow-md shadow-blue-500/10">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Main Office</h4>
                  <p className="text-lg font-semibold text-black">
                    Glossop, United Kingdom
                  </p>
                </div>
              </motion.div>

              <motion.div variants={listItemVariants} className="flex items-start">
                <div className="bg-[#0066ff] text-white p-3.5 rounded-full mr-5 shadow-md shadow-blue-500/10">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Working Hours</h4>
                  <p className="text-lg font-semibold text-black">
                    Mon - Fri: 8:00 AM - 6:00 PM <br />
                    Sat: 9:00 AM - 2:00 PM
                  </p>
                </div>
              </motion.div>

            </motion.div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 relative min-h-[500px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    variants={formContainerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <motion.div variants={formRowVariants}>
                      <h3 className="text-2xl font-serif font-bold text-black mb-2">
                        Request a Consultation
                      </h3>
                      <p className="text-sm text-gray-500 mb-6 font-sans">
                        Fill out the form below and an expert builder will contact you within 24 hours.
                      </p>
                    </motion.div>

                    <motion.div variants={formRowVariants} className="grid md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-sans">
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`bg-gray-50 border px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-sans font-medium transition-all ${
                            errors.name ? "border-red-500" : "border-gray-200"
                          }`}
                          placeholder="e.g. John Doe"
                        />
                        {errors.name && <span className="text-xs text-red-500 mt-1 font-semibold">{errors.name}</span>}
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-sans">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`bg-gray-50 border px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-sans font-medium transition-all ${
                            errors.phone ? "border-red-500" : "border-gray-200"
                          }`}
                          placeholder="e.g. +44 7794 725652"
                        />
                        {errors.phone && <span className="text-xs text-red-500 mt-1 font-semibold">{errors.phone}</span>}
                      </div>
                    </motion.div>

                    <motion.div variants={formRowVariants} className="grid md:grid-cols-2 gap-6">
                      {/* Email */}
                      <div className="flex flex-col">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-sans">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`bg-gray-50 border px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-sans font-medium transition-all ${
                            errors.email ? "border-red-500" : "border-gray-200"
                          }`}
                          placeholder="e.g. john@example.com"
                        />
                        {errors.email && <span className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</span>}
                      </div>

                      {/* Project Type */}
                      <div className="flex flex-col">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-sans">
                          Project Type
                        </label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleInputChange}
                          className="bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-sans font-semibold text-gray-800"
                        >
                          {projectOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </motion.div>

                    {/* Message */}
                    <motion.div variants={formRowVariants} className="flex flex-col">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 font-sans">
                        Project Details / Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className={`bg-gray-50 border px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-sans font-medium transition-all resize-none ${
                          errors.message ? "border-red-500" : "border-gray-200"
                        }`}
                        placeholder="Please describe your space, sizing, design needs, and locations..."
                      />
                      {errors.message && <span className="text-xs text-red-500 mt-1 font-semibold">{errors.message}</span>}
                    </motion.div>

                    {/* Submit Button */}
                    <motion.button
                      variants={formRowVariants}
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#0066ff] text-white py-4 px-6 rounded-xl font-bold text-sm tracking-wide uppercase hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-500/10 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Book consultation</span>
                        </>
                      )}
                    </motion.button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center flex flex-col items-center py-12"
                  >
                    <CheckCircle className="text-green-500 w-20 h-20 mb-6 animate-bounce" />
                    <h3 className="text-3xl font-bold font-serif text-black mb-3">
                      Message Sent!
                    </h3>
                    <p className="text-gray-600 text-lg max-w-md font-sans mb-8">
                      Thank you for contacting PLH Building Services. Our garage conversion and structural team will review your details and get back to you shortly.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 bg-gray-900 text-white font-bold rounded-xl text-sm uppercase hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
