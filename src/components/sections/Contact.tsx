"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone, MessageCircle } from "lucide-react";

export default function Contact() {

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Let's <span className="text-gradient">Connect</span></h2>
          <p className="text-gray-400 text-lg">Ready to transform your ideas into scalable reality? I'm currently available for freelance projects and full-time opportunities.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center space-y-8"
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center text-[var(--color-secondary)]">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">Email Me</h4>
                <a href="mailto:ankit.solanki.corp@gmail.com" className="text-gray-400 hover:text-[var(--color-secondary)] transition-colors">ankit.solanki.corp@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center text-[var(--color-accent)]">
                <MapPin className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">Location</h4>
                <p className="text-gray-400">Indore, India</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center text-green-400">
                <Phone className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">Status</h4>
                <p className="text-gray-400 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  Available for new projects
                </p>
              </div>
            </div>
          </motion.div>

          {/* WhatsApp Lead */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/5 w-full text-center space-y-8">
              <div className="w-20 h-20 mx-auto rounded-full bg-green-500/20 flex items-center justify-center">
                <MessageCircle className="w-10 h-10 text-green-500" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Chat on WhatsApp</h3>
                <p className="text-gray-400">
                  The fastest way to reach me! Send a message and let's discuss your next project.
                </p>
              </div>
              <a
                href="https://wa.me/917415138677"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] text-white font-bold text-lg rounded-xl px-4 py-4 hover:bg-[#20ba59] transition-all flex items-center justify-center gap-2 group"
              >
                Start Conversation
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
