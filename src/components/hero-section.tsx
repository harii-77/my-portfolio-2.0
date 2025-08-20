"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Github, Linkedin, Twitter, Instagram, ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface Particle {
  id: number;
  x: string;
  y: string;
  delay: number;
  duration: number;
}

export function HeroSection() {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isClient, setIsClient] = useState(false);
  const fullText = portfolioData.personal.tagline;

  // Initialize minimal particles
  useEffect(() => {
    setIsClient(true);

    const initialParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 100}%`,
      delay: Math.random() * 4,
      duration: Math.random() * 3 + 3,
    }));
    setParticles(initialParticles);
  }, []);

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const socialIcons = [
    {
      icon: Github,
      href: portfolioData.personal.social.github,
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: portfolioData.personal.social.linkedin,
      label: "LinkedIn",
    },
    {
      icon: Twitter,
      href: portfolioData.personal.social.twitter,
      label: "Twitter",
    },
    {
      icon: Instagram,
      href: portfolioData.personal.social.instagram,
      label: "Instagram",
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden lg:pl-20"
    >
      {/* Beautiful 3-Gradient Background Animation */}
      <div className="absolute inset-0">
        {/* Base dark background */}
        <div className="absolute inset-0 bg-background" />

        {/* Gradient 1 - Blue */}
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full hero-gradient-1"
          style={{
            background:
              "radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0.05) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{
            x: ["-20%", "50%", "20%", "-10%", "-20%"],
            y: ["-10%", "30%", "60%", "10%", "-10%"],
            scale: [1, 1.2, 0.8, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Gradient 2 - Purple */}
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full hero-gradient-2"
          style={{
            background:
              "radial-gradient(circle, rgba(147, 51, 234, 0.18) 0%, rgba(147, 51, 234, 0.08) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{
            x: ["70%", "10%", "80%", "40%", "70%"],
            y: ["80%", "20%", "70%", "90%", "80%"],
            scale: [1, 0.9, 1.3, 0.8, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        {/* Gradient 3 - Cyan */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full hero-gradient-3"
          style={{
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(6, 182, 212, 0.06) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{
            x: ["40%", "90%", "30%", "60%", "40%"],
            y: ["30%", "80%", "40%", "10%", "30%"],
            scale: [1, 1.1, 0.9, 1.2, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
        />
      </div>

      {/* Elegant floating particles */}
      {isClient && (
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute"
              initial={{
                x: particle.x,
                y: particle.y,
              }}
              animate={{
                y: [0, -80, 0],
                opacity: [0, 0.6, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400/40 to-purple-400/40 shadow-lg" />
            </motion.div>
          ))}
        </div>
      )}

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Professional Avatar Design */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
          className="relative inline-block mb-10"
        >
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-xl" />

            {/* Middle ring with subtle animation */}
            <motion.div
              animate={{
                rotate: 360,
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-400/30 via-purple-400/30 to-cyan-400/30"
            />

            {/* Main avatar container */}
            <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 border-2 border-white/10 shadow-2xl overflow-hidden avatar-container">
              {/* Inner gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 avatar-overlay" />

              {/* Letter S with better styling */}
              <div className="relative w-full h-full flex items-center justify-center">
                <span className="text-5xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent drop-shadow-lg avatar-letter">
                  {portfolioData.personal.name[0]}
                </span>
              </div>

              {/* Subtle inner highlight */}
              <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20 avatar-ring" />
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
        >
          <div className="overflow-hidden">
            {portfolioData.personal.name.split("").map((char, index) => (
              <motion.span
                key={index}
                className="gradient-text inline-block"
                initial={{
                  y: 100,
                  opacity: 0,
                  rotateX: -90,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  rotateX: 0,
                }}
                transition={{
                  delay: 0.5 + index * 0.05,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100,
                  damping: 12,
                }}
                whileHover={{
                  scale: 1.2,
                  y: -8,
                  rotateZ: Math.random() * 10 - 5,
                  transition: { duration: 0.2 },
                }}
                style={{
                  display: char === " " ? "inline" : "inline-block",
                  marginRight: char === " " ? "0.5rem" : "0",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </div>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-8 h-10"
        >
          {displayedText}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block w-0.5 h-8 bg-gradient-to-b from-blue-400 to-purple-400 ml-1"
          />
        </motion.p>

        {/* Bio */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed px-4"
        >
          {portfolioData.personal.bio}
        </motion.p>

        {/* Social Links and CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex items-center justify-center gap-6 md:gap-8 flex-wrap"
        >
          {socialIcons.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-2xl",
                "bg-foreground/8 hover:bg-foreground/15 border border-foreground/10 hover:border-foreground/20",
                "transition-all duration-300 backdrop-blur-sm"
              )}
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5 md:w-6 md:h-6 text-foreground/70 hover:text-foreground transition-colors duration-300" />
            </motion.a>
          ))}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "flex items-center gap-3 px-8 py-4 md:px-10 md:py-5 rounded-2xl",
              "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400",
              "text-white font-semibold text-base md:text-lg",
              "hover:shadow-lg transition-all duration-300"
            )}
          >
            Reach out
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
