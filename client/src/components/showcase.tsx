import { useQuery } from "@tanstack/react-query";

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  technologies: string[];
  category: string;
  isActive: boolean;
  order: number;
}

export function Showcase() {
  const { data: projects, isLoading } = useQuery<PortfolioProject[]>({
    queryKey: ["portfolio"],
    queryFn: async () => {
      const response = await fetch("/api/portfolio");
      if (!response.ok) throw new Error("Failed to fetch portfolio");
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const stats = [
    { value: "95%", label: "Client Retention Rate" },
    { value: "40%", label: "Average Performance Boost" },
    { value: "2x", label: "Faster Development" },
    { value: "100%", label: "On-Time Delivery" }
  ];

  return (
    <section id="showcase" className="py-20 bg-nexus-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-lg text-nexus-text-light max-w-3xl mx-auto">
            Discover how we've helped businesses transform their digital presence with innovative solutions and cutting-edge technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {isLoading ? (
            // Loading skeleton
            [...Array(2)].map((_, index) => (
              <div key={index} className="neumorphism rounded-2xl overflow-hidden animate-pulse">
                <div className="w-full h-64 bg-nexus-surface"></div>
                <div className="p-8">
                  <div className="h-8 bg-nexus-surface rounded mb-4"></div>
                  <div className="h-16 bg-nexus-surface rounded mb-6"></div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-6 w-20 bg-nexus-surface rounded"></div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="h-6 w-24 bg-nexus-surface rounded"></div>
                    <div className="h-6 w-32 bg-nexus-surface rounded"></div>
                  </div>
                </div>
              </div>
            ))
          ) : projects && projects.length > 0 ? (
            projects.filter(project => project.isActive).slice(0, 2).map((project) => (
              <div key={project.id} className="neumorphism rounded-2xl overflow-hidden">
                <img
                  src={project.imageUrl || "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 text-nexus-text">{project.title}</h3>
                  <p className="text-nexus-text-light mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="neumorphism-inset text-nexus-primary px-3 py-1 rounded-lg text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-nexus-text-light">Category</div>
                      <div className="text-nexus-primary font-semibold">{project.category}</div>
                    </div>
                    <a href="/portfolio" className="text-nexus-primary hover:text-nexus-text transition-colors">
                      View Case Study →
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-nexus-text-secondary">No portfolio projects available at the moment.</p>
            </div>
          )}
        </div>

        <div className="text-center mb-16">
          <a href="/portfolio" className="inline-flex items-center px-8 py-4 text-white bg-nexus-primary hover:bg-nexus-primary-dark rounded-lg transition-colors group text-lg">
            View Complete Portfolio
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Project Statistics */}
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center neumorphism p-6 rounded-xl">
              <div className="text-3xl font-bold text-nexus-primary mb-2">{stat.value}</div>
              <div className="text-sm text-nexus-text-light">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
