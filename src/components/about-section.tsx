"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import {
  Code2,
  Palette,
  Zap,
  Users,
  Award,
  Calendar,
  MapPin,
  TrendingUp,
  Star,
} from "lucide-react";

const skills = [
  {
    category: "Frontend Development",
    icon: Code2,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "TailwindCSS", level: 90 },
      { name: "Framer Motion", level: 80 },
    ],
  },
  {
    category: "Design & UI/UX",
    icon: Palette,
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
    skills: [
      { name: "UI/UX Design", level: 95 },
      { name: "Figma", level: 90 },
      { name: "Adobe Creative Suite", level: 85 },
      { name: "Prototyping", level: 88 },
      { name: "Design Systems", level: 85 },
    ],
  },
  {
    category: "Backend & Tools",
    icon: Zap,
    color: "from-orange-500/20 to-red-500/20",
    iconColor: "text-orange-400",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Python", level: 75 },
      { name: "PostgreSQL", level: 70 },
      { name: "APIs", level: 85 },
      { name: "Cloud Services", level: 75 },
    ],
  },
  {
    category: "Leadership & Strategy",
    icon: Users,
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
    skills: [
      { name: "Team Leadership", level: 90 },
      { name: "Product Strategy", level: 85 },
      { name: "Client Relations", level: 95 },
      { name: "Problem Solving", level: 90 },
      { name: "Project Management", level: 85 },
    ],
  },
];

const experience = [
  {
    period: "2022 - Present",
    role: "Senior Product Designer & Developer",
    company: "Freelance",
    location: "Remote",
    type: "Full-time",
    description:
      "Leading design and development for multiple award-winning ventures, focusing on user experience and growth strategies.",
    achievements: [
      "Led 15+ successful product launches",
      "Increased client satisfaction by 40%",
      "Built design systems used by 10k+ users",
    ],
    technologies: ["React", "Figma", "TypeScript", "Next.js"],
  },
  {
    period: "2020 - 2022",
    role: "Product Designer",
    company: "Tech Startup",
    location: "San Francisco, CA",
    type: "Full-time",
    description:
      "Designed and implemented user interfaces for SaaS platforms, improving user engagement by 40%.",
    achievements: [
      "Redesigned core product increasing retention by 40%",
      "Established design workflow improving team efficiency",
      "Mentored 3 junior designers",
    ],
    technologies: ["Figma", "React", "JavaScript", "Adobe CC"],
  },
  {
    period: "2019 - 2020",
    role: "Junior Developer",
    company: "Digital Agency",
    location: "New York, NY",
    type: "Full-time",
    description:
      "Started my journey building responsive websites and learning modern development practices.",
    achievements: [
      "Delivered 20+ client websites on time",
      "Learned modern web development stack",
      "Contributed to agency's design system",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "WordPress"],
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-32 px-6 relative overflow-hidden lg:pl-20"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/3 to-transparent" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <motion.h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">About Me</span>
            <span className="text-foreground">.</span>
          </motion.h2>
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* About Text */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold gradient-text mb-6">
              My Journey
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Since 2019, I&apos;ve been passionate about creating digital
              experiences that matter. What started as curiosity about how
              websites work has evolved into a full-stack approach to product
              development.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I believe in the power of design-driven development, where
              beautiful interfaces meet robust functionality. My goal is to
              bridge the gap between what users need and what technology can
              deliver.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I&apos;m not coding or designing, you&apos;ll find me
              exploring new technologies, contributing to open source projects,
              or mentoring aspiring developers.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: "5+", label: "Years Experience" },
              { number: "50+", label: "Projects Completed" },
              { number: "15+", label: "Happy Clients" },
              { number: "3", label: "Award-Winning Projects" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="premium-card p-8 text-center rounded-3xl"
              >
                <div className="text-3xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Enhanced Skills Section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold gradient-text mb-4">
              Skills & Expertise
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and proficiency
              levels across different domains
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -2 }}
                className="premium-card p-8 rounded-3xl group"
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`w-16 h-16 bg-gradient-to-br ${skillGroup.color} flex items-center justify-center relative overflow-hidden`}
                  >
                    <skillGroup.icon
                      className={`w-8 h-8 ${skillGroup.iconColor} relative z-10`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                  <div>
                    <h4 className="font-bold text-xl">{skillGroup.category}</h4>
                    <p className="text-sm text-muted-foreground">
                      Professional proficiency
                    </p>
                  </div>
                </div>

                {/* Skills with Progress Bars */}
                <div className="space-y-6">
                  {skillGroup.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.1 + skillIndex * 0.05,
                        duration: 0.5,
                      }}
                      className="group/skill"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">
                          {skill.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${skillGroup.color.replace(
                            "/20",
                            "/60"
                          )} transition-all duration-300`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{
                            delay: index * 0.1 + skillIndex * 0.1,
                            duration: 0.8,
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Enhanced Experience Timeline */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold gradient-text mb-4">
              Professional Experience
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My career journey and key milestones in design and development
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 via-blue-400 to-cyan-400 hidden md:block" />

            <div className="space-y-12">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.2 + 0.3, duration: 0.5 }}
                    className="absolute left-6 w-5 h-5 bg-gradient-to-r from-purple-400 to-blue-400 shadow-lg shadow-purple-400/50 z-10 hidden md:block"
                  />

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="md:ml-20 premium-card p-8 rounded-3xl group hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                      {/* Main Content */}
                      <div className="flex-1">
                        {/* Header */}
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <div className="flex items-center gap-2 text-sm bg-purple-500/10 px-3 py-1.5">
                            <Calendar className="w-4 h-4 text-purple-400" />
                            <span className="text-purple-400 font-medium">
                              {exp.period}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm bg-blue-500/10 px-3 py-1.5">
                            <MapPin className="w-4 h-4 text-blue-400" />
                            <span className="text-blue-400 font-medium">
                              {exp.location}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm bg-green-500/10 px-3 py-1.5">
                            <TrendingUp className="w-4 h-4 text-green-400" />
                            <span className="text-green-400 font-medium">
                              {exp.type}
                            </span>
                          </div>
                        </div>

                        {/* Role & Company */}
                        <h4 className="text-2xl font-bold mb-2 group-hover:gradient-text transition-all duration-300">
                          {exp.role}
                        </h4>
                        <p className="text-purple-400 font-semibold mb-4 text-lg">
                          {exp.company}
                        </p>

                        {/* Description */}
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {exp.description}
                        </p>

                        {/* Key Achievements */}
                        <div className="mb-6">
                          <h5 className="font-semibold mb-3 flex items-center gap-2">
                            <Star className="w-4 h-4 text-yellow-400" />
                            Key Achievements
                          </h5>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{
                                  delay: index * 0.2 + i * 0.1,
                                  duration: 0.5,
                                }}
                                className="flex items-start gap-3 text-sm text-muted-foreground"
                              >
                                <div className="w-1.5 h-1.5 bg-gradient-to-r from-purple-400 to-blue-400 mt-2 flex-shrink-0" />
                                {achievement}
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h5 className="font-semibold mb-3 text-sm">
                            Technologies Used
                          </h5>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 text-xs bg-secondary border border-border text-muted-foreground hover:bg-purple-500/10 hover:border-purple-500/20 hover:text-purple-400 transition-all duration-300 cursor-pointer"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
