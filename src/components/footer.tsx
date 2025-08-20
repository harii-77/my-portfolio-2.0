"use client";

import { motion } from "framer-motion";
import { Heart, Code, Palette } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 relative overflow-hidden border-t border-border/50">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-gradient-radial from-purple-500/10 to-transparent blur-3xl" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Main Footer Text */}
          <motion.p
            className="text-lg font-medium mb-4"
            whileHover={{ scale: 1.02 }}
          >
            <span className="text-muted-foreground">© {currentYear} </span>
            <span className="gradient-text">Hariharan Murugan</span>
            <span className="text-muted-foreground">
              . Crafted with precision and passion.
            </span>
          </motion.p>

          {/* Tech Stack with Icons */}
          <motion.div
            className="flex items-center justify-center gap-6 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <motion.div
              className="flex items-center gap-2 text-sm text-muted-foreground/80 hover:text-blue-400 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <Code className="w-4 h-4" />
              <span>Next.js</span>
            </motion.div>

            <span className="w-1 h-1 bg-muted-foreground/50 rounded-full" />

            <motion.div
              className="flex items-center gap-2 text-sm text-muted-foreground/80 hover:text-purple-400 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <Palette className="w-4 h-4" />
              <span>TailwindCSS</span>
            </motion.div>

            <span className="w-1 h-1 bg-muted-foreground/50 rounded-full" />

            <motion.div
              className="flex items-center gap-2 text-sm text-muted-foreground/80 hover:text-cyan-400 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Heart className="w-4 h-4" />
              </motion.div>
              <span>Framer Motion</span>
            </motion.div>
          </motion.div>

          {/* Animated Divider */}
          <motion.div
            className="w-24 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto mb-4"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          />

          {/* Subtle Credits */}
          <motion.p
            className="text-muted-foreground/60 text-xs"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <span className="hover:gradient-text-accent transition-all duration-300 cursor-default">
              Built with ❤️ and modern web technologies
            </span>
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}
