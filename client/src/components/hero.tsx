import { Logo } from "./logo";
import { useQuery } from "@tanstack/react-query";

interface HeroContent {
  title: string;
  subtitle: string;
  backgroundImage?: string;
}

interface SiteContent {
  id: string;
  section: string;
  content: HeroContent;
}

export function Hero() {
  const { data: heroContent, isLoading } = useQuery<SiteContent>({
    queryKey: ["content", "hero"],
    queryFn: async () => {
      const response = await fetch("/api/content/hero");
      if (!response.ok) throw new Error("Failed to fetch hero content");
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-nexus-bg via-nexus-surface to-nexus-bg"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-nexus-primary opacity-20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-nexus-primary-light opacity-15 rounded-full blur-3xl animate-float animation-delay-3000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fade-in">
          {isLoading ? (
            <>
              <div className="h-20 bg-nexus-surface rounded mb-6 animate-pulse"></div>
              <div className="h-16 bg-nexus-surface rounded mb-8 max-w-3xl mx-auto animate-pulse"></div>
            </>
          ) : (
            <>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-nexus-text">
                {heroContent?.content.title || "Engineering Global Digital Disruption with AI-Native Solutions"}
              </h1>
              <p className="text-lg md:text-xl text-nexus-text-light mb-8 max-w-3xl mx-auto leading-relaxed">
                {heroContent?.content.subtitle || "We are a cutting-edge software development company specializing in AI-driven solutions, mobile applications, and digital transformation. Our mission is to craft intelligent digital experiences that drive business growth."}
              </p>
            </>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="neumorphism-button text-nexus-primary px-8 py-4 rounded-xl font-semibold"
            >
              Start Your Project
            </button>
            <button
              onClick={() => document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" })}
              className="neumorphism-button text-nexus-text px-8 py-4 rounded-xl font-semibold"
            >
              View Our Work
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-slide-up">
          <div className="neumorphism p-6 rounded-xl text-center">
            <div className="text-3xl md:text-4xl font-bold text-nexus-primary">150+</div>
            <div className="text-sm text-nexus-text-light mt-2">Projects Delivered</div>
          </div>
          <div className="neumorphism p-6 rounded-xl text-center">
            <div className="text-3xl md:text-4xl font-bold text-nexus-primary">50+</div>
            <div className="text-sm text-nexus-text-light mt-2">Happy Clients</div>
          </div>
          <div className="neumorphism p-6 rounded-xl text-center">
            <div className="text-3xl md:text-4xl font-bold text-nexus-primary">25+</div>
            <div className="text-sm text-nexus-text-light mt-2">AI Models Deployed</div>
          </div>
          <div className="neumorphism p-6 rounded-xl text-center">
            <div className="text-3xl md:text-4xl font-bold text-nexus-primary">5+</div>
            <div className="text-sm text-nexus-text-light mt-2">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
