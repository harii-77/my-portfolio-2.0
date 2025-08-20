# 🚀 Modern Portfolio Website

A modern, elegant, dark-themed portfolio website built with cutting-edge technologies. Inspired by top designer portfolios, featuring smooth animations, responsive design, and clean architecture.

## ✨ Features

- **Modern Dark Theme**: Elegant dark theme with subtle animations and gradients
- **Responsive Design**: Mobile-first approach with perfect scaling across all devices
- **Smooth Animations**: Powered by Framer Motion for buttery-smooth interactions
- **SEO Optimized**: Complete meta tags, OpenGraph, and Twitter Card support
- **TypeScript**: Full type safety and enhanced developer experience
- **Performance**: Optimized with Next.js Image component and lazy loading

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Styling**: [TailwindCSS](https://tailwindcss.com/) v4 with custom design system
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for smooth interactions
- **Typography**: [Inter](https://fonts.google.com/specimen/Inter) font family
- **Icons**: [Lucide React](https://lucide.dev/) for consistent iconography
- **Language**: [TypeScript](https://www.typescriptlang.org/) for type safety
- **Deployment**: Ready for [Vercel](https://vercel.com/) deployment

## 🎨 Design Features

### Layout Structure

- **Sidebar Navigation**: Fixed vertical sidebar with icon-only navigation and tooltips
- **Hero Section**: Animated profile with typing effects and social links
- **Ventures Grid**: 3x2 grid showcasing projects and ventures
- **Featured Work**: Project showcase with detailed cards and hover effects
- **Recent Posts**: Blog preview section with category badges
- **Clean Footer**: Simple credits and tech stack mention

### Visual Elements

- Custom scrollbar styling
- Gradient backgrounds and hover effects
- Smooth scroll behavior
- Animated floating particles
- Hover animations and micro-interactions
- Card-based layouts with subtle shadows

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd portfolio-website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (sidebar hidden, stacked layout)
- **Tablet**: 768px - 1024px (responsive grid adjustments)
- **Desktop**: 1024px+ (full sidebar navigation)

## 🎯 Customization

### Personal Information

Update your details in `src/data/portfolio.ts`:

```typescript
export const portfolioData = {
  personal: {
    name: "Your Name",
    tagline: "Your tagline here",
    bio: "Your bio description",
    // ... social links
  },
  // ... ventures, projects, blog posts
};
```

### Styling

- Colors and theme: `src/app/globals.css`
- Component styles: Individual component files
- TailwindCSS configuration: Automatic with v4

### Adding Content

- **Ventures**: Update the `ventures` array in portfolio data
- **Projects**: Update the `featuredWork` array
- **Blog Posts**: Update the `recentPosts` array

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect to Vercel**

   - Push your code to GitHub
   - Import project in Vercel dashboard
   - Deploy automatically

2. **Manual deployment**
   ```bash
   npm run build
   npx vercel
   ```

### Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
portfolio-website/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main page
│   ├── components/          # React components
│   │   ├── sidebar.tsx      # Navigation sidebar
│   │   ├── hero-section.tsx # Hero with animations
│   │   ├── ventures-section.tsx
│   │   ├── featured-work-section.tsx
│   │   ├── recent-posts-section.tsx
│   │   └── footer.tsx
│   ├── data/               # Content data
│   │   └── portfolio.ts    # Portfolio content
│   └── lib/                # Utilities
│       └── utils.ts        # Helper functions
├── public/                 # Static assets
└── package.json           # Dependencies
```

## 🎨 Color Palette

```css
/* Dark Theme */
--background: #0a0a0a      /* Main background */
--foreground: #fafafa      /* Primary text */
--card: #161616           /* Card backgrounds */
--accent: #262626         /* Accent elements */
--muted: #262626          /* Muted backgrounds */
--border: #262626         /* Border color */
```

## 📈 Performance Features

- **Next.js Image Optimization**: Automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Font Optimization**: Google Fonts with `font-display: swap`
- **Lazy Loading**: Intersection Observer for scroll animations
- **Bundle Analysis**: Built-in bundle analyzer

## 🔧 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from top portfolio websites
- [TailwindCSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for animation capabilities
- [Lucide](https://lucide.dev/) for beautiful icons
- [Vercel](https://vercel.com/) for seamless deployment

---

**Built with ❤️ and modern web technologies**
