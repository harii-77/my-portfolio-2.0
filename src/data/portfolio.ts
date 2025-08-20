export const portfolioData = {
  personal: {
    name: "Hariharan Murugan",
    tagline: "The digital home for Hariharan's creations.",
    bio: "Since 2019, I began my journey as a self-taught product designer and developer. Now that the 3+ years I've built a portfolio of award-winning ventures, focusing on design and growth. Read more",
    avatar: "/avatar.jpg",
    social: {
      twitter: "https://twitter.com/hariharanmurugan",
      linkedin: "https://linkedin.com/in/harii77",
      github: "https://github.com/harii-77",
      instagram: "https://instagram.com/hari____77",
    },
  },

  ventures: [
    {
      id: "webmate",
      name: "Webmate",
      logo: "🌐",
      description: "AI-powered web development platform",
    },
    {
      id: "codebase",
      name: "Codebase",
      logo: "💻",
      description: "Developer collaboration tools",
    },
    {
      id: "launchway",
      name: "Launchway",
      logo: "🚀",
      description: "Product launch automation",
    },
    {
      id: "crest",
      name: "Crest",
      logo: "⚡",
      description: "Performance optimization suite",
    },
    {
      id: "alpiek",
      name: "Alpiek",
      logo: "🎯",
      description: "Marketing analytics platform",
    },
    {
      id: "weaver",
      name: "Weaver",
      logo: "🔗",
      description: "API integration framework",
    },
  ],

  featuredWork: [
    {
      id: "myesp",
      title: "My ESP - AI-Powered Personalized Shopping Experience",
      description:
        "An intelligent e-commerce platform that provides personalized shopping recommendations using advanced AI algorithms.",
      year: "2024",
      category: "E-commerce",
      image: "/projects/myesp.jpg",
      tags: ["AI", "E-commerce", "React", "Node.js"],
      featured: true,
    },
    {
      id: "phoenix",
      title: "Phoenix - AI Assistant Platform Landing Page",
      description:
        "A comprehensive landing page design for an AI assistant platform with modern animations and responsive design.",
      year: "2024",
      category: "Web Design",
      image: "/projects/phoenix.jpg",
      tags: ["Design", "Landing Page", "AI", "Animations"],
      featured: true,
    },
    {
      id: "soulcall",
      title: "SoulCall - AI-Powered Cold Outreach Platform",
      description:
        "A complete redesign of a cold outreach platform featuring AI-powered personalization and advanced analytics.",
      year: "2024",
      category: "SaaS Platform",
      image: "/projects/soulcall.jpg",
      tags: ["SaaS", "AI", "Analytics", "Redesign"],
      featured: true,
    },
  ],

  recentPosts: [
    {
      id: "greater-fool",
      title: "The Greater Fool: Why I Chose the Hard Path",
      excerpt:
        "On following risk, turning from 'sure' wins and - before the accomplishment path leads to the most meaningful growth.",
      date: "2024-08-15",
      image: "/posts/greater-fool.jpg",
      readTime: "5 min read",
      category: "Personal Growth",
    },
  ],
};

export type Venture = (typeof portfolioData.ventures)[0];
export type Project = (typeof portfolioData.featuredWork)[0];
export type BlogPost = (typeof portfolioData.recentPosts)[0];
