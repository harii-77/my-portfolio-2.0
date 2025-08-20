"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Github,
  Star,
  Eye,
} from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Enhanced project type with additional user-friendly properties
interface EnhancedProject extends Project {
  status: "Live" | "In Development" | "Completed";
  views: string;
  likes: number;
  difficulty: string;
}

// Enhanced project data with more user-friendly information
const enhancedProjects: EnhancedProject[] = portfolioData.featuredWork.map(
  (project, index) => ({
    ...project,
    status: index === 0 ? "Live" : index === 1 ? "In Development" : "Completed",
    views: index === 0 ? "2.5K" : index === 1 ? "1.8K" : "3.2K",
    likes: index === 0 ? 128 : index === 1 ? 94 : 156,
    difficulty:
      index === 0 ? "Advanced" : index === 1 ? "Intermediate" : "Complex",
  })
);

function ProjectCard({
  project,
  index,
}: {
  project: EnhancedProject;
  index: number;
}) {
  const statusColors = {
    Live: "bg-green-500/10 text-green-400 border-green-500/20",
    "In Development": "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Completed: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  };

  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      whileHover={{ y: -4 }}
      className="group premium-card rounded-3xl overflow-hidden"
    >
      {/* Project preview */}
      <div className="relative aspect-video bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 flex items-center justify-center">
            <ExternalLink className="w-8 h-8 text-cyan-400" />
          </div>
          <p className="text-sm font-medium text-cyan-400">
            {project.category}
          </p>
        </div>

        {/* Status badge */}
        <div className="absolute top-4 left-4">
          <span
            className={cn(
              "px-3 py-1.5 text-xs border font-medium",
              statusColors[project.status]
            )}
          >
            {project.status}
          </span>
        </div>

        {/* Stats */}
        <div className="absolute top-4 right-4 flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            <span>{project.views}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3" />
            <span>{project.likes}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Project meta */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{project.year}</span>
            </div>
            <span>•</span>
            <span>{project.difficulty}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-3 group-hover:gradient-text-accent transition-colors duration-300 leading-tight">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 group-hover:text-foreground/80 transition-colors duration-300">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mb-6">
          <p className="text-xs font-medium text-muted-foreground mb-2">
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag: string) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="px-2 py-1 text-xs bg-secondary text-muted-foreground border border-border">
                +{project.tags.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-medium transition-all duration-300 group/btn"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center w-11 h-11 bg-card hover:bg-card/80 border border-border hover:border-foreground/20 transition-all duration-300"
            aria-label="View on GitHub"
          >
            <Github className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedWorkSection() {
  return (
    <section id="work" className="py-32 px-6 relative overflow-hidden lg:pl-20">
      {/* Simplified background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/3 to-transparent" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Enhanced header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-4"
              >
                <Star className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-medium text-cyan-400">
                  Featured Projects
                </span>
              </motion.div>

              <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                <span className="gradient-text-accent">Selected Work</span>
              </motion.h2>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg text-muted-foreground max-w-2xl"
              >
                A curated collection of projects that showcase my expertise in
                design and development.
              </motion.p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-medium transition-all duration-300 group"
            >
              <span>Browse All Work</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </motion.button>
          </div>

          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mt-6"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          />
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {enhancedProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* CTA section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="premium-card p-8 max-w-3xl mx-auto rounded-3xl">
            <h3 className="text-2xl font-bold gradient-text-accent mb-3">
              Like what you see?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              I&apos;m currently available for freelance projects and full-time
              opportunities. Let&apos;s create something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold transition-all duration-300"
              >
                Hire Me
                <ArrowUpRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-2 px-8 py-3 bg-card hover:bg-card/80 border border-border hover:border-foreground/20 text-foreground font-semibold transition-all duration-300"
              >
                Download Resume
                <ArrowUpRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
