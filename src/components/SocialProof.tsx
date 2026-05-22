"use client";

import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "E-Commerce Founder",
    content: <>I was drowning in emails and admin work. DigiNova's VA took over and I got <strong className="theme-text">25 hours back every week</strong>. Plus, they rebuilt my website and <strong className="theme-text">sales jumped 180%</strong>. Best decision I made this year.</>,
    image: "https://i.pravatar.cc/150?u=sarah22"
  },
  {
    name: "James Rivera",
    role: "Marketing Agency Owner",
    content: <>I used to juggle 4 different freelancers. Now DigiNova handles my VA needs, web updates, and video editing — all in one place. It's like having a <strong className="theme-text">full team for a fraction of the cost</strong>.</>,
    image: "https://i.pravatar.cc/150?u=james33"
  },
  {
    name: "Priya Sharma",
    role: "Startup Founder",
    content: <>They built our landing page in 5 days and it <strong className="theme-text">converts at 12%</strong>. Their VA manages all our client communication. I finally have time to focus on growth instead of putting out fires.</>,
    image: "https://i.pravatar.cc/150?u=priya44"
  }
];

export default function SocialProof() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <span className="text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
              // Don't take our word for it
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl md:text-4xl font-bold theme-text mb-4"
          >
            They switched to DigiNova. <span className="text-gradient">Here's what happened.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="theme-text-secondary max-w-xl mx-auto"
          >
            Real results from real business owners who stopped doing everything themselves.
          </motion.p>
        </div>

        <div className="relative flex flex-col md:flex-row justify-center items-center gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass p-8 rounded-3xl w-full max-w-sm relative group hover:glow-sm transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 transition-colors" style={{ borderColor: "var(--border-hover)" }}>
                  <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                </div>
                <div>
                  <h4 className="text-sm font-bold theme-text leading-tight">{testimonial.name}</h4>
                  <p className="text-[10px] theme-text-muted uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="mb-6 relative">
                <Quote className="absolute -top-2 -left-2 w-8 h-8" style={{ color: "var(--border)" }} />
                <p className="theme-text-secondary text-sm leading-relaxed relative z-10">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between pt-6" style={{ borderTop: "1px solid var(--border)" }}>
                <div className="flex gap-0.5 text-yellow-500">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={12} className="fill-current" />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-emerald-500" />
                  <span className="text-[10px] theme-text-faint font-mono">Verified Client</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 blur-[150px] -z-10" />
    </section>
  );
}
