"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, Zap, Truck } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "High Quality Materials",
    description: "We use only the finest wood and premium fabrics to ensure long-lasting durability.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: ShieldCheck,
    title: "Affordable Pricing",
    description: "Get luxury designs at competitive prices without compromising on quality.",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    icon: Zap,
    title: "Custom Furniture",
    description: "Need something unique? We specialize in tailoring furniture to your specific needs.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and safe delivery to your doorstep across Sonpur and Patna.",
    color: "bg-purple-100 text-purple-600",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-24 bg-white dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              Our Values
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight">
              Why Homeowners Choose <br />
              <span className="text-primary italic">Hariom Enterprises</span>
            </h2>
            <p className="text-gray-500 text-lg mb-12 leading-relaxed">
              With decades of experience in the furniture industry, we have built a reputation for excellence 
              in Sonpur and Patna. Our commitment to craftsmanship and customer satisfaction is what 
              sets us apart.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <span className="text-4xl font-black text-primary mb-1">15+</span>
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-primary mb-1">5000+</span>
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Happy Clients</span>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-8 bg-secondary/50 dark:bg-zinc-800 rounded-3xl border border-gray-50 dark:border-zinc-700"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 shadow-inner`}>
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
