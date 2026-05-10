"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import { projects } from "@/data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
          <p className="text-gray-400 text-lg max-w-2xl">A selection of enterprise-grade applications, SaaS platforms, and modern web experiences.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden group border border-white/5 hover:border-[var(--color-secondary)]/30 transition-all duration-300 flex flex-col"
            >
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--color-secondary)] transition-colors line-clamp-1">{project.title}</h3>
                <p className="text-sm text-gray-400 mb-5 leading-relaxed flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 text-[10px] font-medium rounded-full bg-white/5 text-gray-300 border border-white/10 uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-auto">
                  {project.github && project.github !== "#" && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[var(--color-secondary)] transition-colors">
                      <Code2 className="w-4 h-4" /> Code
                    </a>
                  )}
                  <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[var(--color-accent)] transition-colors">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
