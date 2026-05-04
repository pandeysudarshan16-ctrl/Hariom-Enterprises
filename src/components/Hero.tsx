"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-height-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background with slight parallax effect */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Premium Furniture"
          fill
          className="object-cover object-center brightness-[0.7]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-accent text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm border border-accent/20">
              Luxury Furniture Store
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Premium Furniture for <br />
              <span className="text-accent">Modern Living</span>
            </h1>
            <p className="text-xl text-gray-200 mb-10 max-w-lg leading-relaxed">
              Crafted with quality & elegance. Discover our exclusive collection 
              designed to transform your house into a premium home.
            </p>

            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold text-lg flex items-center justify-center space-x-2 shadow-xl shadow-primary/30"
              >
                <span>Shop Now</span>
                <ChevronRight className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-lg flex items-center justify-center space-x-2 backdrop-blur-md border border-white/30"
              >
                <div className="bg-white text-primary p-1 rounded-full">
                  <Play className="h-4 w-4 fill-current" />
                </div>
                <span>Contact Us</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50"
      >
        <p className="text-xs uppercase tracking-[0.3em] mb-2">Scroll to explore</p>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
