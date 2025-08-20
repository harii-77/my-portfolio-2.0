import { HeroSection } from "@/components/hero-section";
import { VenturesSection } from "@/components/ventures-section";
import { FeaturedWorkSection } from "@/components/featured-work-section";
import { RecentPostsSection } from "@/components/recent-posts-section";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="relative">
      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content */}
      <div className="relative">
        <HeroSection />
        <AboutSection />
        <VenturesSection />
        <FeaturedWorkSection />
        <RecentPostsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
