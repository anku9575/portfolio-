"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/data";
import { useEffect, useState } from "react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Client <span className="text-gradient">Endorsements</span></h2>
        </motion.div>

        <div className="max-w-4xl mx-auto relative h-[400px] md:h-[300px]">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{
                opacity: idx === currentIndex ? 1 : 0,
                x: idx === currentIndex ? 0 : idx < currentIndex ? -50 : 50,
                scale: idx === currentIndex ? 1 : 0.9,
                pointerEvents: idx === currentIndex ? "auto" : "none",
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div className="glass-card p-8 md:p-12 rounded-3xl border border-white/5 h-full flex flex-col justify-center relative">
                <Quote className="absolute top-8 right-8 w-12 h-12 text-[var(--color-secondary)]/20" />
                <p className="text-lg md:text-xl text-gray-300 italic mb-8 leading-relaxed relative z-10">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-accent)] p-0.5">
                    <div className="w-full h-full bg-[#050816] rounded-full flex items-center justify-center font-bold text-white text-lg shrink-0">
                      {testimonial.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{testimonial.name}</h4>
                    <p className="text-sm text-[var(--color-secondary)]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Navigation Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "bg-[var(--color-secondary)] w-8" : "bg-white/20 hover:bg-white/40 w-2.5"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
