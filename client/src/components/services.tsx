import { useQuery } from "@tanstack/react-query";

// 3D Service Icons Components with Enhanced Highlighting
const AIIcon = () => (
  <svg viewBox="0 0 64 64" width="40" height="40" className="drop-shadow-lg">
    <defs>
      <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="50%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#1E40AF" />
      </linearGradient>
      <linearGradient id="aiHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
      </linearGradient>
      <filter id="aiGlow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge> 
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="32" cy="32" r="26" fill="url(#aiGradient)" filter="url(#aiGlow)" />
    <circle cx="32" cy="32" r="26" fill="url(#aiHighlight)" />
    <circle cx="32" cy="28" r="18" fill="#1E40AF" opacity="0.9" />
    <circle cx="24" cy="28" r="4" fill="#FFFFFF" />
    <circle cx="40" cy="28" r="4" fill="#FFFFFF" />
    <path d="M18 42 Q32 50 46 42" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

const MobileIcon = () => (
  <svg viewBox="0 0 64 64" width="40" height="40" className="drop-shadow-lg">
    <defs>
      <linearGradient id="mobileGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06B6D4" />
        <stop offset="50%" stopColor="#0891B2" />
        <stop offset="100%" stopColor="#0E7490" />
      </linearGradient>
      <filter id="mobileGlow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge> 
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <rect x="16" y="6" width="32" height="52" rx="8" fill="url(#mobileGradient)" filter="url(#mobileGlow)" />
    <rect x="14" y="4" width="32" height="52" rx="8" fill="#0E7490" />
    <rect x="18" y="8" width="24" height="44" fill="#FFFFFF" opacity="0.95" rx="2" />
    <circle cx="32" cy="50" r="3" fill="#0E7490" />
    <rect x="26" y="12" width="12" height="2" rx="1" fill="#0E7490" opacity="0.3" />
  </svg>
);

const WebIcon = () => (
  <svg viewBox="0 0 64 64" width="40" height="40" className="drop-shadow-lg">
    <defs>
      <linearGradient id="webGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="50%" stopColor="#7C3AED" />
        <stop offset="100%" stopColor="#6D28D9" />
      </linearGradient>
      <filter id="webGlow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge> 
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="32" cy="32" r="26" fill="url(#webGradient)" filter="url(#webGlow)" />
    <circle cx="32" cy="32" r="22" fill="#6D28D9" opacity="0.9" />
    <path d="M10 32 Q32 10 54 32 Q32 54 10 32 Z" fill="#FFFFFF" opacity="0.3" />
    <circle cx="32" cy="22" r="3" fill="#FFFFFF" />
    <circle cx="22" cy="32" r="3" fill="#FFFFFF" />
    <circle cx="42" cy="32" r="3" fill="#FFFFFF" />
    <circle cx="32" cy="42" r="3" fill="#FFFFFF" />
    <path d="M18 18 L46 46 M46 18 L18 46" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
  </svg>
);

const CloudIcon = () => (
  <svg viewBox="0 0 64 64" width="40" height="40" className="drop-shadow-lg">
    <defs>
      <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="50%" stopColor="#059669" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
      <filter id="cloudGlow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge> 
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <ellipse cx="32" cy="42" rx="22" ry="18" fill="url(#cloudGradient)" filter="url(#cloudGlow)" />
    <ellipse cx="20" cy="32" rx="14" ry="12" fill="#059669" />
    <ellipse cx="44" cy="32" rx="14" ry="12" fill="#059669" />
    <ellipse cx="32" cy="22" rx="10" ry="8" fill="#10B981" />
    <ellipse cx="32" cy="42" rx="18" ry="14" fill="#FFFFFF" opacity="0.4" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg viewBox="0 0 64 64" width="40" height="40" className="drop-shadow-lg">
    <defs>
      <linearGradient id="analyticsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="50%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
      <filter id="analyticsGlow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge> 
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <rect x="10" y="34" width="10" height="24" fill="url(#analyticsGradient)" rx="3" filter="url(#analyticsGlow)" />
    <rect x="22" y="26" width="10" height="32" fill="#D97706" rx="3" filter="url(#analyticsGlow)" />
    <rect x="34" y="18" width="10" height="40" fill="#F59E0B" rx="3" filter="url(#analyticsGlow)" />
    <rect x="46" y="22" width="10" height="36" fill="url(#analyticsGradient)" rx="3" filter="url(#analyticsGlow)" />
    <rect x="10" y="34" width="10" height="24" fill="#FFFFFF" opacity="0.4" rx="3" />
    <rect x="22" y="26" width="10" height="32" fill="#FFFFFF" opacity="0.4" rx="3" />
    <rect x="34" y="18" width="10" height="40" fill="#FFFFFF" opacity="0.4" rx="3" />
    <rect x="46" y="22" width="10" height="36" fill="#FFFFFF" opacity="0.4" rx="3" />
  </svg>
);

const TransformationIcon = () => (
  <svg viewBox="0 0 64 64" width="40" height="40" className="drop-shadow-lg">
    <defs>
      <linearGradient id="transformGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EF4444" />
        <stop offset="50%" stopColor="#DC2626" />
        <stop offset="100%" stopColor="#B91C1C" />
      </linearGradient>
      <filter id="transformGlow">
        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
        <feMerge> 
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="18" cy="18" r="14" fill="url(#transformGradient)" filter="url(#transformGlow)" />
    <circle cx="46" cy="46" r="14" fill="#DC2626" filter="url(#transformGlow)" />
    <path d="M24 24 L40 40" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
    <polygon points="36,34 44,34 40,42" fill="#DC2626" />
    <circle cx="18" cy="18" r="10" fill="#FFFFFF" opacity="0.5" />
    <circle cx="46" cy="46" r="10" fill="#FFFFFF" opacity="0.5" />
  </svg>
);

const iconComponents = {
  ai: AIIcon,
  mobile: MobileIcon,
  web: WebIcon,
  cloud: CloudIcon,
  analytics: AnalyticsIcon,
  transformation: TransformationIcon,
};

interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  isActive: boolean;
  order: number;
}

export function Services() {
  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: async () => {
      const response = await fetch("/api/services");
      if (!response.ok) throw new Error("Failed to fetch services");
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return (
    <section id="services" className="py-20 bg-nexus-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-nexus-text-light max-w-3xl mx-auto">
            We offer comprehensive software development services powered by AI and modern technologies to help your business thrive in the digital age.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {isLoading ? (
            // Loading skeleton
            [...Array(6)].map((_, index) => (
              <div key={index} className="service-card neumorphism p-8 rounded-2xl animate-pulse">
                <div className="w-16 h-16 bg-nexus-surface rounded-xl mb-6"></div>
                <div className="h-6 bg-nexus-surface rounded mb-4"></div>
                <div className="h-16 bg-nexus-surface rounded mb-6"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-nexus-surface rounded w-3/4"></div>
                  <div className="h-4 bg-nexus-surface rounded w-1/2"></div>
                  <div className="h-4 bg-nexus-surface rounded w-2/3"></div>
                </div>
              </div>
            ))
          ) : services && services.length > 0 ? (
            services.filter(service => service.isActive).map((service) => {
              const IconComponent = iconComponents[service.icon as keyof typeof iconComponents] || AIIcon;
              return (
                <div key={service.id} className="service-card neumorphism p-8 rounded-2xl">
                  <div className="w-16 h-16 icon-container-3d rounded-xl flex items-center justify-center mb-6 icon-3d">
                    <IconComponent />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-nexus-text">{service.title}</h3>
                  <p className="text-nexus-text-light mb-6">{service.description}</p>
                  <ul className="text-sm text-nexus-text-light space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-nexus-text-secondary">No services available at the moment.</p>
            </div>
          )}
        </div>
        
        <div className="text-center">
          <a href="/services" className="inline-flex items-center px-8 py-4 text-white bg-nexus-primary hover:bg-nexus-primary-dark rounded-lg transition-colors group text-lg">
            View All Services
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
