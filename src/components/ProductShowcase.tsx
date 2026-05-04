"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";

const products = [
  {
    id: 1,
    title: "Premium Velvet Sofa",
    category: "Sofas",
    price: "₹45,999",
    image: "/images/sofa.png",
    rating: 4.9,
  },
  {
    id: 2,
    title: "Royal King Size Bed",
    category: "Beds",
    price: "₹65,000",
    image: "/images/bed.png",
    rating: 4.8,
  },
  {
    id: 3,
    title: "Modern Dining Set",
    category: "Dining Tables",
    price: "₹38,500",
    image: "/images/dining.png",
    rating: 4.7,
  },
  {
    id: 4,
    title: "Luxury Wooden Wardrobe",
    category: "Wardrobes",
    price: "₹52,000",
    image: "/images/wardrobe.png",
    rating: 4.9,
  },
];

const getWhatsAppLink = (productName: string) => {
  return `https://wa.me/919262779321?text=${encodeURIComponent(
    `Hi I want to buy ${productName} from Hariom Enterprises`
  )}`;
};

const ProductCard = ({ product, index }: { product: any; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-zinc-800"
    >
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider shadow-sm">
            {product.category}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-primary text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
          <ShoppingCart className="h-4 w-4" />
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-xs font-bold text-gray-500">{product.rating}</span>
          </div>
        </div>
        <p className="text-2xl font-black text-primary mb-6">{product.price}</p>
        
        <a 
          href={getWhatsAppLink(product.title)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 bg-secondary dark:bg-zinc-800 text-foreground font-bold rounded-xl hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
        >
          <span>Buy Now</span>
        </a>
      </div>
    </motion.div>
  );
};

const ProductShowcase = () => {
  return (
    <section id="products" className="py-24 bg-secondary/30 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-widest uppercase text-sm"
          >
            Our Collection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mt-4 mb-6"
          >
            Exquisite Designs for Every Room
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg"
          >
            Explore our curated selection of premium furniture pieces, handcrafted 
            to bring luxury and comfort to your living spaces.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="px-10 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold rounded-full transition-all duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
