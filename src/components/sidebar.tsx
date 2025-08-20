"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Home,
  User,
  Briefcase,
  FolderOpen,
  FileText,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { id: "home", icon: Home, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "ventures", icon: Briefcase, label: "Ventures" },
  { id: "work", icon: FolderOpen, label: "Work" },
  { id: "posts", icon: FileText, label: "Posts" },
  { id: "contact", icon: Mail, label: "Contact" },
];

export function Sidebar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  // Track active section on scroll and show sidebar after hero
  useEffect(() => {
    const handleScroll = () => {
      const sections = navigationItems.map((item) => item.id);
      const scrollPosition = window.scrollY + 100;

      // Show sidebar after scrolling past 200px
      setIsVisible(window.scrollY > 200);

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{
        x: isVisible ? 0 : -100,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed left-4 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-2"
    >
      {/* Minimal floating navigation with icons */}
      <div className="relative flex flex-col gap-1.5 p-2 rounded-2xl bg-card/80 backdrop-blur-md border border-border">
        {/* Navigation buttons with icons */}
        {navigationItems.map((item, index) => {
          const isActive = activeSection === item.id;

          return (
            <motion.button
              key={item.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.08, duration: 0.3 }}
              onClick={() => scrollToSection(item.id)}
              className={cn(
                "relative flex h-8 w-8 items-center justify-center rounded-xl",
                "transition-all duration-300 ease-out group",
                "focus:outline-none hover:scale-110",
                isActive
                  ? "bg-primary/20 shadow-sm"
                  : "bg-primary/5 hover:bg-primary/15"
              )}
              aria-label={item.label}
            >
              <item.icon
                className={cn(
                  "h-4 w-4 transition-colors duration-300",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground group-hover:text-foreground"
                )}
              />

              {/* Clean tooltip */}
              <div className="absolute left-full ml-3 px-2 py-1.5 bg-popover/95 backdrop-blur-sm text-popover-foreground text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-lg border border-border">
                {item.label}
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.aside>
  );
}
