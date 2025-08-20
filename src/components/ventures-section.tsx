"use client";

import { motion } from "framer-motion";
import { portfolioData, type Venture } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Star, Users, Calendar } from "lucide-react";

// Enhanced venture type with additional user-friendly properties
interface EnhancedVenture extends Venture {
  status: "Active" | "Growing" | "Launched";
  team: string;
  year: string;
  category: string;
}

// Enhanced venture data with more user-friendly information
const enhancedVentures: EnhancedVenture[] = portfolioData.ventures.map(
  (venture, index) => ({
    ...venture,
    status: index < 2 ? "Active" : index < 4 ? "Growing" : "Launched",
    team: index < 2 ? "5-10 people" : index < 4 ? "3-5 people" : "2-3 people",
    year: "2023-2024",
    category:
      index < 2
        ? "SaaS Platform"
        : index < 4
        ? "Developer Tools"
        : "Automation",
  })
);

function VentureCard({
  venture,
  index,
}: {
  venture: EnhancedVenture;
  index: number;
}) {
  const statusColors = {
    Active: "bg-green-500/10 text-green-400 border-green-500/20",
    Growing: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Launched: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  };

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -2 }}
      className="group relative premium-card p-6 rounded-3xl cursor-pointer"
    >
      {/* Simplified gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />

      <div className="relative z-10">
        {/* Header with status */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-2xl">
              {venture.logo}
            </div>
            <div>
              <h3 className="font-bold text-lg group-hover:gradient-text transition-colors duration-300">
                {venture.name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {venture.category}
              </p>
            </div>
          </div>

          <span
            className={cn(
              "px-2 py-1 text-xs border font-medium",
              statusColors[venture.status]
            )}
          >
            {venture.status}
          </span>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 group-hover:text-foreground/80 transition-colors duration-300">
          {venture.description}
        </p>

        {/* Project info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            <span>{venture.team}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{venture.year}</span>
          </div>
        </div>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-card hover:bg-card/80 border border-border hover:border-foreground/20 transition-all duration-300 text-sm font-medium group/btn"
        >
          <span>Learn More</span>
          <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
        </motion.button>
      </div>
    </motion.div>
  );
}

export function VenturesSection() {
  return (
    <section id="ventures" className="py-32 px-6 relative lg:pl-20">
      {/* Simplified background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/3 to-transparent" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Enhanced header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4"
              >
                <Star className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-blue-400">
                  My Ventures
                </span>
              </motion.div>

              <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                <span className="gradient-text">Building the Future</span>
              </motion.h2>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg text-muted-foreground max-w-2xl"
              >
                Innovative projects and companies I&apos;ve founded or
                co-founded, each solving real problems with cutting-edge
                technology.
              </motion.p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white font-medium transition-all duration-300 group"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </motion.button>
          </div>

          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mt-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          />
        </motion.div>

        {/* Ventures grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enhancedVentures.map((venture, index) => (
            <VentureCard key={venture.id} venture={venture} index={index} />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="premium-card p-8 max-w-2xl mx-auto rounded-3xl">
            <h3 className="text-2xl font-bold gradient-text mb-3">
              Interested in collaborating?
            </h3>
            <p className="text-muted-foreground mb-6">
              I&apos;m always open to discussing new opportunities and
              partnerships.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white font-semibold transition-all duration-300"
            >
              Let&apos;s Connect
              <ArrowUpRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
