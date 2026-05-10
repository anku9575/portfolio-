"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Dynamic Background Lighting */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 pointer-events-none"
        animate={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, var(--color-secondary), transparent 70%)`,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.2 }}
      />
      
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[var(--color-accent)] rounded-full blur-[150px] opacity-20 animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[var(--color-secondary)] rounded-full blur-[150px] opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card w-fit border border-white/10"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-gray-300">Available for new opportunities</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            Hi, I'm <br />
            <span className="text-gradient">Ankit Solanki</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-gray-300">
            Senior Full Stack Developer
          </h2>

          <p className="text-xl md:text-2xl text-gray-400 max-w-xl">
            10+ Years Building Scalable Modern Web Applications.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2 group"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full glass-card font-semibold hover:bg-white/10 transition-colors border border-white/10"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Right Content - Code Editor Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative lg:h-[500px] w-full hidden md:block"
        >
          <div className="absolute inset-0 glass-card rounded-2xl border border-white/10 overflow-hidden flex flex-col shadow-2xl">
            {/* Editor Header */}
            <div className="h-12 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="mx-auto text-xs text-gray-400 font-mono flex items-center gap-2">
                <Terminal className="w-3 h-3" /> architecture.ts
              </div>
            </div>
            
            {/* Editor Body */}
            <div className="p-6 font-mono text-sm overflow-hidden flex-1 relative">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <p className="text-gray-500">{"// System Architecture Design"}</p>
                <p className="text-blue-400 mt-2">import {"{ Microfrontend, GraphQL, NextJS }"} <span className="text-gray-300">from</span> <span className="text-green-300">"@tech/core"</span>;</p>
                <br />
                <p className="text-purple-400">class <span className="text-yellow-300">ScalableSystem</span> <span className="text-gray-300">{"{"}</span></p>
                <div className="pl-4 mt-2">
                  <p className="text-gray-300">constructor() {"{"}</p>
                  <div className="pl-4">
                    <p className="text-gray-300"><span className="text-blue-400">this</span>.frontend = <span className="text-blue-400">new</span> <span className="text-yellow-300">NextJS</span>();</p>
                    <p className="text-gray-300"><span className="text-blue-400">this</span>.api = <span className="text-blue-400">new</span> <span className="text-yellow-300">GraphQL</span>();</p>
                    <p className="text-gray-300"><span className="text-blue-400">this</span>.performance = <span className="text-orange-300">"100/100"</span>;</p>
                  </div>
                  <p className="text-gray-300">{"}"}</p>
                  <br />
                  <p className="text-blue-400">deploy<span className="text-gray-300">() {"{"}</span></p>
                  <div className="pl-4">
                    <p className="text-purple-400">return <span className="text-gray-300">{"{"}</span></p>
                    <div className="pl-4">
                      <p className="text-gray-300">success: <span className="text-purple-400">true</span>,</p>
                      <p className="text-gray-300">uptime: <span className="text-orange-300">"99.99%"</span>,</p>
                      <p className="text-gray-300">latency: <span className="text-orange-300">"&lt;10ms"</span></p>
                    </div>
                    <p className="text-gray-300">{"}"}</p>
                  </div>
                  <p className="text-gray-300">{"}"}</p>
                </div>
                <p className="text-gray-300">{"}"}</p>
              </motion.div>
              
              {/* Floating Tech Icons */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-10 right-10 w-12 h-12 glass-card rounded-xl flex items-center justify-center shadow-lg border border-white/10"
              >
                <span className="font-bold text-[var(--color-secondary)]">TS</span>
              </motion.div>
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 right-20 w-12 h-12 glass-card rounded-xl flex items-center justify-center shadow-lg border border-white/10"
              >
                <span className="font-bold text-[var(--color-accent)]">Re</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
