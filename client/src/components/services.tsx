// 3D Service Icons Components
const AIIcon = () => (
  <svg viewBox="0 0 64 64" className="w-8 h-8">
    <defs>
      <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="50%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#1E40AF" />
      </linearGradient>
      <linearGradient id="aiHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="24" fill="url(#aiGradient)" />
    <circle cx="32" cy="32" r="24" fill="url(#aiHighlight)" />
    <circle cx="32" cy="28" r="16" fill="#1E40AF" opacity="0.8" />
    <circle cx="24" cy="28" r="3" fill="#FFFFFF" />
    <circle cx="40" cy="28" r="3" fill="#FFFFFF" />
    <path d="M20 40 Q32 48 44 40" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

const MobileIcon = () => (
  <svg viewBox="0 0 64 64" className="w-8 h-8">
    <defs>
      <linearGradient id="mobileGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#06B6D4" />
        <stop offset="50%" stopColor="#0891B2" />
        <stop offset="100%" stopColor="#0E7490" />
      </linearGradient>
    </defs>
    <rect x="18" y="8" width="28" height="48" rx="6" fill="url(#mobileGradient)" />
    <rect x="16" y="6" width="28" height="48" rx="6" fill="#0E7490" />
    <rect x="20" y="10" width="20" height="40" fill="#FFFFFF" opacity="0.9" />
    <circle cx="30" cy="46" r="2" fill="#0E7490" />
  </svg>
);

const WebIcon = () => (
  <svg viewBox="0 0 64 64" className="w-8 h-8">
    <defs>
      <linearGradient id="webGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="50%" stopColor="#7C3AED" />
        <stop offset="100%" stopColor="#6D28D9" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="24" fill="url(#webGradient)" />
    <circle cx="32" cy="32" r="20" fill="#6D28D9" opacity="0.8" />
    <path d="M12 32 Q32 12 52 32 Q32 52 12 32 Z" fill="#FFFFFF" opacity="0.2" />
    <circle cx="32" cy="24" r="2" fill="#FFFFFF" />
    <circle cx="24" cy="32" r="2" fill="#FFFFFF" />
    <circle cx="40" cy="32" r="2" fill="#FFFFFF" />
    <circle cx="32" cy="40" r="2" fill="#FFFFFF" />
    <path d="M20 20 L44 44 M44 20 L20 44" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />
  </svg>
);

const CloudIcon = () => (
  <svg viewBox="0 0 64 64" className="w-8 h-8">
    <defs>
      <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="50%" stopColor="#059669" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
    </defs>
    <ellipse cx="32" cy="40" rx="20" ry="16" fill="url(#cloudGradient)" />
    <ellipse cx="22" cy="32" rx="12" ry="10" fill="#059669" />
    <ellipse cx="42" cy="32" rx="12" ry="10" fill="#059669" />
    <ellipse cx="32" cy="24" rx="8" ry="6" fill="#10B981" />
    <ellipse cx="32" cy="40" rx="16" ry="12" fill="#FFFFFF" opacity="0.3" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg viewBox="0 0 64 64" className="w-8 h-8">
    <defs>
      <linearGradient id="analyticsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="50%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>
    <rect x="12" y="32" width="8" height="20" fill="url(#analyticsGradient)" rx="2" />
    <rect x="24" y="24" width="8" height="28" fill="#D97706" rx="2" />
    <rect x="36" y="16" width="8" height="36" fill="#F59E0B" rx="2" />
    <rect x="48" y="20" width="8" height="32" fill="url(#analyticsGradient)" rx="2" />
    <rect x="10" y="30" width="8" height="20" fill="#FFFFFF" opacity="0.3" rx="2" />
    <rect x="22" y="22" width="8" height="28" fill="#FFFFFF" opacity="0.3" rx="2" />
    <rect x="34" y="14" width="8" height="36" fill="#FFFFFF" opacity="0.3" rx="2" />
    <rect x="46" y="18" width="8" height="32" fill="#FFFFFF" opacity="0.3" rx="2" />
  </svg>
);

const TransformationIcon = () => (
  <svg viewBox="0 0 64 64" className="w-8 h-8">
    <defs>
      <linearGradient id="transformGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#EF4444" />
        <stop offset="50%" stopColor="#DC2626" />
        <stop offset="100%" stopColor="#B91C1C" />
      </linearGradient>
    </defs>
    <circle cx="20" cy="20" r="12" fill="url(#transformGradient)" />
    <circle cx="44" cy="44" r="12" fill="#DC2626" />
    <path d="M26 26 L38 38" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
    <polygon points="34,32 42,32 38,40" fill="#DC2626" />
    <circle cx="20" cy="20" r="8" fill="#FFFFFF" opacity="0.4" />
    <circle cx="44" cy="44" r="8" fill="#FFFFFF" opacity="0.4" />
  </svg>
);

export function Services() {
  const services = [
    {
      icon: AIIcon,
      title: "AI Development",
      description: "Custom AI solutions including machine learning models, natural language processing, and computer vision applications.",
      features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"]
    },
    {
      icon: MobileIcon,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications with seamless user experiences and robust functionality.",
      features: ["iOS & Android Development", "React Native & Flutter", "UI/UX Design", "App Store Optimization"]
    },
    {
      icon: WebIcon,
      title: "Web Development",
      description: "Modern, responsive web applications built with the latest technologies and best practices.",
      features: ["React & Next.js", "Node.js & Python", "Progressive Web Apps", "E-commerce Solutions"]
    },
    {
      icon: CloudIcon,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment solutions for optimal performance and reliability.",
      features: ["AWS & Azure", "DevOps & CI/CD", "Microservices", "Cloud Migration"]
    },
    {
      icon: AnalyticsIcon,
      title: "Data Analytics",
      description: "Transform your data into actionable insights with advanced analytics and visualization tools.",
      features: ["Business Intelligence", "Data Visualization", "Real-time Analytics", "Custom Dashboards"]
    },
    {
      icon: TransformationIcon,
      title: "Digital Transformation",
      description: "Complete digital transformation services to modernize your business processes and technology stack.",
      features: ["Legacy System Modernization", "Process Automation", "Digital Strategy", "Change Management"]
    }
  ];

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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="service-card neumorphism p-8 rounded-2xl">
                <div className="w-16 h-16 icon-container-3d rounded-xl flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-nexus-primary icon-3d" />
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
          })}
        </div>
      </div>
    </section>
  );
}
