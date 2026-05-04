import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import WhyChooseUs from "@/components/WhyChooseUs";
import About from "@/components/About";
import Contact from "@/components/Contact";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Hariom Enterprises - Premium Furniture in Sonpur Patna",
  description: "High-quality, elegant furniture for modern living. Best furniture store in Sonpur and Patna featuring sofas, beds, dining tables, and custom furniture.",
  keywords: "Furniture, Hariom Enterprises, Sonpur, Patna, Sofa, Bed, Dining Table, Wardrobe, Bihar",
};

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <ProductShowcase />
      <WhyChooseUs />
      <About />
      <Contact />
      <WhatsAppButton />
      <Footer />
    </main>
  );
}
