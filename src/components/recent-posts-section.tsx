"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  BookOpen,
  MessageCircle,
  Heart,
  Share,
} from "lucide-react";
import { portfolioData, type BlogPost } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";

// Enhanced blog post type with additional user-friendly properties
interface EnhancedBlogPost extends BlogPost {
  likes: number;
  comments: number;
  shares: number;
  difficulty: string;
  featured: boolean;
}

// Enhanced blog post data with more user-friendly information
const enhancedPosts: EnhancedBlogPost[] = portfolioData.recentPosts.map(
  (post, index) => ({
    ...post,
    likes: index === 0 ? 42 : 28,
    comments: index === 0 ? 8 : 5,
    shares: index === 0 ? 12 : 7,
    difficulty: "Beginner Friendly",
    featured: index === 0,
  })
);

function BlogPostCard({
  post,
  index,
}: {
  post: EnhancedBlogPost;
  index: number;
}) {
  return (
    <motion.article
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.15, duration: 0.8 }}
      whileHover={{ y: -4 }}
      className={cn(
        "group premium-card rounded-3xl overflow-hidden",
        post.featured && "border border-pink-500/20"
      )}
    >
      {/* Post header */}
      <div className="relative bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-orange-500/10 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400/20 to-purple-400/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-pink-400" />
            </div>
            <div>
              <span className="inline-block px-2 py-1 text-xs bg-pink-500/10 text-pink-400 border border-pink-500/20 font-medium mb-1">
                {post.category}
              </span>
              {post.featured && (
                <div className="flex items-center gap-1">
                  <span className="text-xs text-pink-400 font-medium">
                    ✨ Featured Post
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Post meta */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(post.date)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{post.readTime}</span>
          </div>
          <span className="px-2 py-0.5 bg-secondary text-green-400 border border-green-500/20">
            {post.difficulty}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-bold mb-3 group-hover:gradient-text-secondary transition-colors duration-300 leading-tight">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-6 group-hover:text-foreground/80 transition-colors duration-300">
          {post.excerpt}
        </p>

        {/* Engagement stats */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Heart className="w-3 h-3" />
              <span>{post.likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3" />
              <span>{post.comments}</span>
            </div>
            <div className="flex items-center gap-1">
              <Share className="w-3 h-3" />
              <span>{post.shares}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white font-medium transition-all duration-300 group/btn"
          >
            <span>Read Article</span>
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center w-11 h-11 bg-card hover:bg-card/80 border border-border hover:border-foreground/20 transition-all duration-300"
            aria-label="Share post"
          >
            <Share className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export function RecentPostsSection() {
  return (
    <section
      id="posts"
      className="py-32 px-6 relative overflow-hidden lg:pl-20"
    >
      {/* Simplified background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-500/3 to-transparent" />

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
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-pink-500/10 border border-pink-500/20 rounded-full mb-4"
              >
                <BookOpen className="w-4 h-4 text-pink-400" />
                <span className="text-sm font-medium text-pink-400">
                  Latest Insights
                </span>
              </motion.div>

              <motion.h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                <span className="gradient-text-secondary">From the Blog</span>
              </motion.h2>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg text-muted-foreground max-w-2xl"
              >
                Thoughts, tutorials, and insights about design, development, and
                the creative process.
              </motion.p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white font-medium transition-all duration-300 group"
            >
              <span>Read All Posts</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </motion.button>
          </div>

          <motion.div
            className="w-36 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mt-6"
            initial={{ width: 0 }}
            whileInView={{ width: 144 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          />
        </motion.div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {enhancedPosts.map((post, index) => (
            <BlogPostCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* Newsletter signup */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="premium-card p-8 max-w-2xl mx-auto rounded-3xl">
            <h3 className="text-2xl font-bold gradient-text-secondary mb-3">
              Stay Updated
            </h3>
            <p className="text-muted-foreground mb-6">
              Get notified when I publish new articles about design,
              development, and creativity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-input border border-border focus:border-pink-400/50 focus:ring-2 focus:ring-pink-400/20 transition-all duration-300 focus:outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white font-semibold transition-all duration-300"
              >
                Subscribe
              </motion.button>
            </div>

            <p className="text-xs text-muted-foreground mt-3">
              No spam, unsubscribe at any time.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
