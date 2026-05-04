"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 overflow-hidden bg-secondary/20 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero.png" // Reusing hero image for about context
                alt="About Hariom Enterprises"
                width={600}
                height={700}
                className="object-cover h-[500px] w-full"
              />
            </div>
            {/* Decorative boxes */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
            
            <div className="absolute bottom-10 -left-6 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-xl z-20 border border-gray-100 dark:border-zinc-800">
               <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-xl text-white">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Located In</p>
                    <p className="text-lg font-bold">Sonpur, Patna</p>
                  </div>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight">
              Crafting Comfort for <br />
              <span className="text-primary">Generations</span>
            </h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              Hariom Enterprises has been a trusted name in high-quality furniture across the Sonpur and Patna region. 
              We believe that every piece of furniture tells a story and should be as unique as the people who use it.
            </p>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              Our craftsmen combine traditional woodworking techniques with modern design sensibilities 
              to create pieces that are not only beautiful but also built to last. From cozy sofas to 
              grand dining tables, we bring your vision to life.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <a href="tel:+919262779321" className="text-lg font-bold hover:text-primary transition-colors">
                  +91 9262779321
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <a href="mailto:u4540097@gmail.com" className="text-lg font-bold hover:text-primary transition-colors">
                  u4540097@gmail.com
                </a>
              </div>
            </div>
            
            <button className="mt-12 px-10 py-4 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
              Learn More
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
