"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Living Room Furniture",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { name, phone, interest, message: userMessage } = formData;

    const formattedMessage = `Hi, I want to inquire about furniture.

Name: ${name}
Phone: ${phone}
Interested In: ${interest}
Message: ${userMessage}`;

    const whatsappURL = `https://wa.me/919262779321?text=${encodeURIComponent(formattedMessage)}`;

    // Slight delay for animation effect
    setTimeout(() => {
      window.open(whatsappURL, "_blank");
      setIsLoading(false);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary/5 dark:bg-zinc-800/50 rounded-[3rem] overflow-hidden p-8 md:p-16 border border-primary/10 dark:border-zinc-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary font-bold tracking-widest uppercase text-sm">
                Contact Us
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight">
                Let's Build Your <br />
                <span className="text-primary italic">Dream Space</span>
              </h2>
              <p className="text-gray-500 text-lg mb-12">
                Have questions about our furniture or want to discuss a custom project? 
                Reach out to us and we'll get back to you as soon as possible.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white dark:bg-zinc-700 rounded-2xl flex items-center justify-center text-primary shadow-sm border border-gray-100 dark:border-zinc-600">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Call Us</p>
                    <a href="tel:+919262779321" className="text-xl font-bold hover:text-primary transition-colors">
                      +91 9262779321
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white dark:bg-zinc-700 rounded-2xl flex items-center justify-center text-primary shadow-sm border border-gray-100 dark:border-zinc-600">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Visit Showroom</p>
                    <p className="text-xl font-bold">
                      Main Road, Sonpur, <br />
                      Patna, Bihar
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white dark:bg-zinc-700 rounded-2xl flex items-center justify-center text-primary shadow-sm border border-gray-100 dark:border-zinc-600">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Email Us</p>
                    <a href="mailto:u4540097@gmail.com" className="text-xl font-bold hover:text-primary transition-colors">
                      u4540097@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-white dark:bg-zinc-700 rounded-2xl flex items-center justify-center text-primary shadow-sm border border-gray-100 dark:border-zinc-600">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Working Hours</p>
                    <p className="text-xl font-bold">Mon - Sat: 10AM - 8PM</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white dark:bg-zinc-900 p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-zinc-800"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500">Full Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className="w-full px-5 py-4 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500">Interested In</label>
                  <select 
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-5 py-4 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none text-foreground"
                  >
                    <option>Living Room Furniture</option>
                    <option>Bedroom Furniture</option>
                    <option>Dining Set</option>
                    <option>Custom Project</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500">Your Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    className="w-full px-5 py-4 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none text-foreground"
                  ></textarea>
                </div>
                <button 
                  disabled={isLoading}
                  type="submit"
                  className="w-full py-5 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 flex items-center justify-center space-x-3 hover:bg-primary/90 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Redirecting...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-5 w-5" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
