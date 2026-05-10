"use client";

import { motion } from "framer-motion";
import { experience } from "@/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Career <span className="text-gradient">Journey</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl">A decade of engineering excellence, leading teams and delivering scalable solutions.</p>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12 pb-12">
          {experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-[var(--color-secondary)] shadow-[0_0_15px_var(--color-secondary)]" />
              
              <div className="glass-card rounded-2xl p-6 md:p-8 border border-white/5 hover:border-[var(--color-secondary)]/30 transition-colors group">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[var(--color-secondary)] transition-colors">{exp.role}</h3>
                    <h4 className="text-lg font-medium text-gray-300">{exp.company}</h4>
                  </div>
                  <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)] text-sm font-bold border border-[var(--color-accent)]/30 w-fit shrink-0">
                    {exp.year}
                  </span>
                </div>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
