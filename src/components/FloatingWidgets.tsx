"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function FloatingWidgets() {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <Link
          href="https://wa.me/9216161322?text=Hi%20DigiNova%21%20I%27m%20ready%20to%20stop%20doing%20everything%20myself.%20Let%27s%20chat%20about%20how%20you%20can%20help."
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 theme-cta-btn rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform relative group glow-sm"
        >
          <MessageCircle className="w-8 h-8 relative z-10" />
          <span className="absolute inset-0 rounded-full animate-ping theme-ping" style={{ backgroundColor: "var(--cta-btn-bg)", opacity: "var(--ping-opacity)" }} />
        </Link>
      </motion.div>
    </div>
  );
}
