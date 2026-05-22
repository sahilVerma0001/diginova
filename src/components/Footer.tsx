"use client";

import Link from "next/link";
import { Mail, MapPin, X, Briefcase, Aperture, Sparkles } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="theme-bg pt-32 pb-16 relative overflow-hidden" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="font-heading font-bold text-xl md:text-2xl tracking-tight theme-text">
                Digi<span className="text-primary">Nova</span>
              </span>
            </Link>
            <p className="theme-text-secondary max-w-sm leading-relaxed">
              Your all-in-one partner for virtual assistants, web development, digital marketing, and creative services. We help businesses grow without the growing pains.
            </p>
            <div className="flex gap-4">
              {[X, Briefcase, Aperture].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-xl glass flex items-center justify-center theme-text-secondary hover:theme-text transition-all group" style={{ border: "1px solid var(--border-hover)" }}>
                  <Icon size={18} className="group-hover:scale-110 transition-transform" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="theme-text font-bold mb-8 uppercase tracking-widest text-[10px]">Services</h4>
            <ul className="space-y-4">
              {["Virtual Assistant", "Web Development", "Digital Marketing", "Video & Photo Editing"].map((link) => (
                <li key={link}>
                  <Link href="#services" className="text-sm theme-text-secondary transition-colors hover:text-primary">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="theme-text font-bold mb-8 uppercase tracking-widest text-[10px]">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm theme-text-secondary">
                <Mail size={16} className="text-primary" />
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=diginovasolutions77@gmail.com&su=Inquiry%20about%20DigiNova%20Services" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">diginovasolutions77@gmail.com</a>
              </li>
              <li className="flex items-center gap-3 text-sm theme-text-secondary">
                <MapPin size={16} className="text-primary" />
                <span>Available Worldwide (Remote)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6" style={{ borderTop: "1px solid var(--border)" }}>
          <p className="text-[10px] font-bold theme-text-faint uppercase tracking-widest">
            &copy; {currentYear} DigiNova Solutions. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-[10px] font-bold theme-text-faint uppercase tracking-widest hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-[10px] font-bold theme-text-faint uppercase tracking-widest hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-primary/5 blur-[150px] -z-10" />
    </footer>
  );
}
