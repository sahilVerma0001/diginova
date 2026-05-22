"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Zap } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "TechFlow SaaS",
    category: "Web Development + VA",
    results: "+210% Lead Conversion",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    strategy: "Rebuilt landing page to focus on pain points. VA took over demo scheduling, saving 15hrs/week.",
  },
  {
    title: "GreenLeaf Commerce",
    category: "E-Commerce + Marketing",
    results: "$45K Revenue in 90 Days",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    strategy: "Optimized checkout flow and launched targeted social ads managed by our dedicated digital marketer.",
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
                // Real results, real businesses
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading text-3xl md:text-4xl font-bold theme-text leading-tight"
            >
              We don't just promise results. <span className="text-gradient">We prove them.</span>
            </motion.h2>
          </div>
          <Link 
            href="#contact" 
            className="group flex items-center gap-2 text-sm font-bold theme-text hover:text-primary transition-colors pb-2" style={{ borderBottom: "1px solid var(--border-hover)" }}
          >
            See all case studies
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-[40px] overflow-hidden glass p-2 transition-all duration-700 group-hover:glow-sm group-hover:scale-[1.02]" style={{ border: "1px solid var(--border)" }}>
                <div className="w-full h-full rounded-[38px] overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 transition-opacity duration-500 bg-black/60 group-hover:bg-black/80" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex justify-between items-end mb-4">
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{project.category}</p>
                        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{project.title}</h3>
                      </div>
                      <div className="px-4 py-2 rounded-full glass flex items-center gap-2" style={{ border: "1px solid var(--border-hover)" }}>
                        <Zap size={14} className="text-primary fill-current" />
                        <span className="text-xs font-bold text-white whitespace-nowrap">{project.results}</span>
                      </div>
                    </div>
                    
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 max-h-0 group-hover:max-h-40 overflow-hidden">
                      <div className="pt-4 mt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                        <p className="text-sm text-gray-300 leading-relaxed">
                          <span className="font-bold text-white">Strategy:</span> {project.strategy}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
