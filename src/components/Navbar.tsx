"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileLocOpen, setMobileLocOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Reviews", href: "#reviews" },
  ];

  const locations = [
    { name: "Manchester", slug: "manchester" },
    { name: "Cheshire", slug: "cheshire" },
    { name: "Derbyshire", slug: "derbyshire" },
    { name: "Yorkshire", slug: "yorkshire" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-gray-100 ${
        scrolled ? "shadow-md py-3" : "py-4"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center">
          <a href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="PLH Building Services"
              width={130}
              height={40}
              className="w-auto h-10 md:h-12 object-contain cursor-pointer"
            />
            <span className="hidden sm:inline-block border-l border-gray-200 pl-3 text-xs md:text-sm font-semibold text-gray-600 tracking-wide uppercase">
              Building Services &amp; Garage Conversions
            </span>
          </a>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold tracking-wide uppercase text-gray-800 hover:text-[#0066ff] transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}

          {/* Locations Dropdown */}
          <div className="relative group py-2">
            <button className="flex items-center text-sm font-semibold tracking-wide uppercase text-gray-800 hover:text-[#0066ff] transition-colors duration-200 cursor-pointer">
              <span>Locations</span>
              <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50 transform scale-95 opacity-0 pointer-events-none group-hover:scale-100 group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 origin-top-left">
              {locations.map((loc) => (
                <a
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-blue-50 hover:text-[#0066ff] transition-colors font-medium"
                >
                  {loc.name}
                </a>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="bg-[#0066ff] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 hover:shadow-[0_0_15px_rgba(0,102,255,0.5)] transition-all duration-300"
          >
            Get a Quote
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-black hover:text-[#0066ff] transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl flex flex-col py-6 px-6 space-y-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-800 font-semibold uppercase tracking-wide hover:text-[#0066ff] transition-colors"
              >
                {link.name}
              </a>
            ))}

            {/* Mobile Locations Accordion */}
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => setMobileLocOpen(!mobileLocOpen)}
                className="flex items-center justify-between text-gray-800 font-semibold uppercase tracking-wide hover:text-[#0066ff] transition-colors w-full text-left"
              >
                <span>Locations</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileLocOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileLocOpen && (
                <div className="pl-4 flex flex-col space-y-2 border-l-2 border-blue-100 mt-2">
                  {locations.map((loc) => (
                    <a
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-gray-600 font-semibold text-sm hover:text-[#0066ff] py-1 transition-colors"
                    >
                      {loc.name}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-[#0066ff] text-white text-center px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors"
            >
              Get a Quote
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


