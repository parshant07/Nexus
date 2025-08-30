import { useQuery } from "@tanstack/react-query";

interface AboutContent {
  heading: string;
  paragraph: string;
  image?: string;
}

interface SiteContent {
  id: string;
  section: string;
  content: AboutContent;
}

export function About() {
  const { data: aboutContent, isLoading } = useQuery<SiteContent>({
    queryKey: ["content", "about"],
    queryFn: async () => {
      const response = await fetch("/api/content/about");
      if (!response.ok) throw new Error("Failed to fetch about content");
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
  return (
    <section id="about" className="py-20 bg-nexus-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {isLoading ? (
              <>
                <div className="h-16 bg-nexus-surface rounded mb-6 animate-pulse"></div>
                <div className="h-24 bg-nexus-surface rounded mb-6 animate-pulse"></div>
                <div className="h-16 bg-nexus-surface rounded mb-8 animate-pulse"></div>
              </>
            ) : (
              <>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
                  {aboutContent?.content.heading || "Transforming Ideas Into Intelligent Solutions"}
                </h2>
                <p className="text-lg text-nexus-text-light mb-6 leading-relaxed">
                  {aboutContent?.content.paragraph || "Nexus App Developers is a forward-thinking software development company that specializes in creating AI-native applications and digital solutions. With our team of expert developers, designers, and AI specialists, we help businesses leverage cutting-edge technology to stay ahead of the competition."}
                </p>
                <p className="text-lg text-nexus-text-light mb-8 leading-relaxed">
                  Our approach combines technical excellence with creative innovation, ensuring that every project we deliver not only meets but exceeds our clients' expectations. We pride ourselves on our ability to transform complex business requirements into elegant, user-friendly solutions.
                </p>
              </>
            )}

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="neumorphism p-4 rounded-xl">
                <div className="text-2xl font-bold text-nexus-primary mb-2">AI-First</div>
                <div className="text-sm text-nexus-text-light">Development Approach</div>
              </div>
              <div className="neumorphism p-4 rounded-xl">
                <div className="text-2xl font-bold text-nexus-primary mb-2">99%</div>
                <div className="text-sm text-nexus-text-light">Client Satisfaction</div>
              </div>
              <div className="neumorphism p-4 rounded-xl">
                <div className="text-2xl font-bold text-nexus-primary mb-2">24/7</div>
                <div className="text-sm text-nexus-text-light">Support Available</div>
              </div>
              <div className="neumorphism p-4 rounded-xl">
                <div className="text-2xl font-bold text-nexus-primary mb-2">Agile</div>
                <div className="text-sm text-nexus-text-light">Methodology</div>
              </div>
            </div>
            
            <a href="/about" className="inline-flex items-center px-6 py-3 text-white bg-nexus-primary hover:bg-nexus-primary-dark rounded-lg transition-colors group">
              More About Us
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="relative">
{isLoading ? (
              <div className="w-full h-96 bg-nexus-surface rounded-2xl animate-pulse"></div>
            ) : (
              <img
                src={aboutContent?.content.image || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"}
                alt="Professional software development team"
                className="rounded-2xl w-full neumorphism"
              />
            )}
            <div className="absolute -bottom-6 -left-6 neumorphism p-6 rounded-xl">
              <div className="text-sm text-nexus-text-light">Innovation Score</div>
              <div className="text-2xl font-bold text-nexus-primary">9.8/10</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
