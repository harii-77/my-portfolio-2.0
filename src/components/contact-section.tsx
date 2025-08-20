"use client";

import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  MessageCircle,
  Calendar,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Me",
    subtitle: "For project inquiries",
    value: "hello@hariharan.dev",
    href: "mailto:hello@hariharan.dev",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
    hoverColor: "group-hover:text-blue-300",
  },
  {
    icon: Phone,
    title: "Call Me",
    subtitle: "Let&apos;s have a chat",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
    hoverColor: "group-hover:text-green-300",
  },
  {
    icon: MapPin,
    title: "Visit Me",
    subtitle: "San Francisco, CA",
    value: "Available for meetups",
    href: "#",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
    hoverColor: "group-hover:text-purple-300",
  },
];

const socialPlatforms = [
  {
    icon: Github,
    href: portfolioData.personal.social.github,
    label: "GitHub",
    username: "@harii-77",
    color: "hover:bg-gray-600/20 hover:border-gray-500/30",
  },
  {
    icon: Linkedin,
    href: portfolioData.personal.social.linkedin,
    label: "LinkedIn",
    username: "/in/harii77",
    color: "hover:bg-blue-600/20 hover:border-blue-500/30",
  },
  {
    icon: Twitter,
    href: portfolioData.personal.social.twitter,
    label: "Twitter",
    username: "@hariharanmurugan",
    color: "hover:bg-cyan-600/20 hover:border-cyan-500/30",
  },
  {
    icon: Instagram,
    href: portfolioData.personal.social.instagram,
    label: "Instagram",
    username: "@hari____77",
    color: "hover:bg-pink-600/20 hover:border-pink-500/30",
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 px-6 relative overflow-hidden lg:pl-20"
    >
      {/* Enhanced Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-cyan-500/10 to-transparent blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-radial from-purple-500/10 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Friendly Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6"
          >
            <MessageCircle className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">
              Let&apos;s Connect
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="gradient-text-accent">Ready to collaborate?</span>
          </motion.h2>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            I&apos;m always excited to work on new projects and meet amazing
            people. Drop me a message and let&apos;s create something
            extraordinary together!
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Methods */}
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.title}
              href={method.href}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group premium-card p-6 text-center rounded-3xl block relative overflow-hidden"
            >
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                  method.color
                )}
              />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={cn(
                    "w-16 h-16 mx-auto mb-4 bg-card/50 border border-border flex items-center justify-center",
                    method.iconColor
                  )}
                >
                  <method.icon className="w-8 h-8" />
                </motion.div>

                <h3
                  className={cn(
                    "font-bold text-lg mb-1 transition-colors duration-300",
                    method.hoverColor
                  )}
                >
                  {method.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-2">
                  {method.subtitle}
                </p>

                <p
                  className={cn(
                    "font-medium transition-colors duration-300",
                    method.hoverColor
                  )}
                >
                  {method.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Enhanced Contact Form */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="premium-card p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                  <Send className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold">Send me a message</h3>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="group">
                    <label className="block text-sm font-medium mb-2 text-muted-foreground group-focus-within:text-cyan-400 transition-colors">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-input border border-border focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 focus:outline-none placeholder:text-muted-foreground/50"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="group">
                    <label className="block text-sm font-medium mb-2 text-muted-foreground group-focus-within:text-cyan-400 transition-colors">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-input border border-border focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 focus:outline-none placeholder:text-muted-foreground/50"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium mb-2 text-muted-foreground group-focus-within:text-cyan-400 transition-colors">
                    Project Type
                  </label>
                  <select className="w-full px-4 py-3 bg-input border border-border focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 focus:outline-none">
                    <option value="">Select a project type</option>
                    <option value="web-development">Web Development</option>
                    <option value="ui-ux-design">UI/UX Design</option>
                    <option value="consultation">Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium mb-2 text-muted-foreground group-focus-within:text-cyan-400 transition-colors">
                    Tell me about your project *
                  </label>
                  <textarea
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-input border border-border focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300 focus:outline-none resize-none placeholder:text-muted-foreground/50"
                    placeholder="Describe your project, goals, timeline, and budget..."
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 group"
                >
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>

                <p className="text-xs text-muted-foreground text-center">
                  I&apos;ll get back to you within 24 hours!
                </p>
              </form>
            </div>
          </motion.div>

          {/* Quick Info Sidebar */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Availability Status */}
            <div className="premium-card p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span className="font-semibold text-green-400">
                  Available for Projects
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Currently accepting new projects for Q2 2024. Let&apos;s discuss
                your ideas!
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>Response time: 24 hours</span>
              </div>
            </div>

            {/* Social Platforms */}
            <div className="premium-card p-6 rounded-3xl">
              <h4 className="font-semibold mb-4">Find me on</h4>
              <div className="space-y-3">
                {socialPlatforms.map((platform) => (
                  <motion.a
                    key={platform.label}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className={cn(
                      "flex items-center gap-3 p-3 border border-white/10 transition-all duration-300",
                      platform.color
                    )}
                  >
                    <platform.icon className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-sm">
                        {platform.label}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {platform.username}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="premium-card p-6 rounded-3xl">
              <h4 className="font-semibold mb-4">Quick FAQ</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium mb-1">Project timeline?</p>
                  <p className="text-muted-foreground">
                    Typically 2-8 weeks depending on scope
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-1">Work remotely?</p>
                  <p className="text-muted-foreground">
                    Yes, I work with clients worldwide
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-1">Free consultation?</p>
                  <p className="text-muted-foreground">
                    30-minute discovery call is always free
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
