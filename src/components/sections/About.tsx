"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ from, to, suffix = "", text }: { from: number; to: number; suffix?: string; text: string }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let current = from;
      const increment = to > from ? 1 : -1;
      const stepTime = Math.abs(Math.floor(2000 / (to - from)));
      
      const timer = setInterval(() => {
        current += increment;
        setCount(current);
        if (current === to) {
          clearInterval(timer);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [from, to, isInView]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 glass-card rounded-2xl border border-white/5">
      <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base text-gray-400 font-medium text-center">{text}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Photo Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-md aspect-square lg:order-1 order-2 mt-8 lg:mt-0"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-secondary)] to-[var(--color-accent)] rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
            <div className="relative h-full w-full rounded-3xl glass-card overflow-hidden border border-white/10 p-2 group">
              <div className="h-full w-full rounded-2xl overflow-hidden bg-black/50 relative">
                <img 
                  src="/profile.jpg" 
                  alt="Ankit Solanki" 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to a placeholder silhouette if profile.jpg is missing
                    e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"; 
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left lg:order-2 order-1"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Architecting the <span className="text-gradient">Future of Web</span></h2>
            <div className="text-base md:text-lg text-gray-400 leading-relaxed space-y-6">
              <p>
                Hi, I’m <span className="text-white font-medium">Ankit Solanki</span> — a Senior Full Stack Developer with 10+ years of experience building scalable, high-performance web applications and modern digital products.
              </p>
              <p>
                I specialize in frontend architecture using <span className="text-white font-medium">Angular, React, and Next.js</span>, along with backend development using <span className="text-white font-medium">Node.js</span>. Over the years, I’ve worked on enterprise-grade applications, SaaS platforms, admin dashboards, and scalable microfrontend architectures focused on performance, maintainability, and exceptional user experiences.
              </p>
              <p>
                My expertise includes building responsive modern interfaces with <span className="text-white font-medium">Tailwind CSS, SCSS</span>, and advanced UI engineering practices, while also designing robust backend systems powered by <span className="text-white font-medium">MongoDB and MySQL</span>.
              </p>
              <p>
                I’m passionate about clean architecture, scalable systems, and transforming complex ideas into elegant digital experiences that deliver real business impact.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <Counter from={0} to={10} suffix="+" text="Years Experience" />
          <Counter from={0} to={50} suffix="+" text="Projects Delivered" />
          <Counter from={0} to={20} suffix="+" text="Technologies Mastered" />
          <Counter from={0} to={15} suffix="+" text="Global Clients" />
        </div>
      </div>
    </section>
  );
}
