import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";

// Import the 3D service icons from services component
const AIIcon = () => (
  <svg viewBox="0 0 64 64" width="32" height="32">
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
  <svg viewBox="0 0 64 64" width="32" height="32">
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
  <svg viewBox="0 0 64 64" width="32" height="32">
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
  <svg viewBox="0 0 64 64" width="32" height="32">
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
  <svg viewBox="0 0 64 64" width="32" height="32">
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
  <svg viewBox="0 0 64 64" width="32" height="32">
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

export default function ServicesPage() {
  const services = [
    {
      icon: AIIcon,
      title: "AI Development",
      description: "Custom AI solutions including machine learning models, natural language processing, and computer vision applications.",
      features: [
        "Machine Learning Models",
        "Natural Language Processing", 
        "Computer Vision",
        "Predictive Analytics",
        "AI Integration & APIs",
        "Custom AI Training"
      ],
      technologies: ["TensorFlow", "PyTorch", "OpenAI", "Hugging Face", "scikit-learn"],
      pricing: "Starting from $15,000"
    },
    {
      icon: MobileIcon,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications with seamless user experiences and robust functionality.",
      features: [
        "iOS & Android Development",
        "React Native & Flutter",
        "UI/UX Design", 
        "App Store Optimization",
        "Push Notifications",
        "In-App Purchases"
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      pricing: "Starting from $12,000"
    },
    {
      icon: WebIcon,
      title: "Web Development",
      description: "Modern, responsive web applications built with the latest technologies and best practices.",
      features: [
        "React & Next.js",
        "Node.js & Python",
        "Progressive Web Apps",
        "E-commerce Solutions",
        "API Development",
        "Database Design"
      ],
      technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
      pricing: "Starting from $8,000"
    },
    {
      icon: CloudIcon,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment solutions for optimal performance and reliability.",
      features: [
        "AWS & Azure",
        "DevOps & CI/CD",
        "Microservices",
        "Cloud Migration",
        "Container Orchestration",
        "Auto-scaling Infrastructure"
      ],
      technologies: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform"],
      pricing: "Starting from $10,000"
    },
    {
      icon: AnalyticsIcon,
      title: "Data Analytics",
      description: "Transform your data into actionable insights with advanced analytics and visualization tools.",
      features: [
        "Business Intelligence",
        "Data Visualization",
        "Real-time Analytics",
        "Custom Dashboards",
        "Data Pipeline Design",
        "Predictive Modeling"
      ],
      technologies: ["Tableau", "Power BI", "Python", "R", "Apache Spark"],
      pricing: "Starting from $7,000"
    },
    {
      icon: TransformationIcon,
      title: "Digital Transformation",
      description: "Complete digital transformation services to modernize your business processes and technology stack.",
      features: [
        "Legacy System Modernization",
        "Process Automation",
        "Digital Strategy",
        "Change Management",
        "System Integration",
        "Performance Optimization"
      ],
      technologies: ["RPA Tools", "API Gateway", "Microservices", "Cloud Native"],
      pricing: "Starting from $20,000"
    }
  ];

  return (
    <div className="bg-nexus-bg text-nexus-text font-inter overflow-x-hidden">
      <Helmet>
        <title>Our Services - Nexus App Developers | AI, Mobile, Web & Cloud Development</title>
        <meta name="description" content="Comprehensive software development services including AI solutions, mobile apps, web development, cloud infrastructure, data analytics, and digital transformation. Get expert development today." />
        <meta name="keywords" content="AI development services, mobile app development, web development, cloud solutions, data analytics, digital transformation, custom software development" />
        <meta property="og:title" content="Professional Software Development Services - Nexus App Developers" />
        <meta property="og:description" content="Expert AI, mobile, web, and cloud development services. Transform your business with our cutting-edge technology solutions." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/services" />
      </Helmet>

      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-nexus-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-nexus-primary hover:text-nexus-primary-light mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-nexus-text">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-nexus-text-light max-w-4xl mx-auto">
              Comprehensive software development services powered by AI and modern technologies to help your business thrive in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-nexus-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="service-card neumorphism p-8 rounded-2xl">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-16 h-16 icon-container-3d rounded-xl flex items-center justify-center flex-shrink-0">
                      <IconComponent />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3 text-nexus-text">{service.title}</h3>
                      <p className="text-nexus-text-light">{service.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-nexus-text mb-3">Key Features:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center">
                            <CheckCircle className="w-4 h-4 text-nexus-primary mr-2 flex-shrink-0" />
                            <span className="text-sm text-nexus-text-light">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-nexus-text mb-3">Technologies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="bg-nexus-primary/10 text-nexus-primary px-3 py-1 rounded-full text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-4 border-t border-nexus-border/50">
                      <div>
                        <span className="text-sm text-nexus-text-light">Pricing</span>
                        <div className="text-lg font-bold text-nexus-primary">{service.pricing}</div>
                      </div>
                      <Link 
                        href="/contact" 
                        className="inline-flex items-center bg-nexus-primary text-white px-4 py-2 rounded-lg hover:bg-nexus-primary-light transition-colors"
                      >
                        Get Quote
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-nexus-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
              Our Development <span className="gradient-text">Process</span>
            </h2>
            <p className="text-lg text-nexus-text-light max-w-3xl mx-auto">
              We follow a proven methodology to ensure successful project delivery and client satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery & Planning",
                description: "We analyze your requirements, define project scope, and create a detailed roadmap."
              },
              {
                step: "02", 
                title: "Design & Prototyping",
                description: "Our team creates wireframes, mockups, and interactive prototypes for validation."
              },
              {
                step: "03",
                title: "Development & Testing",
                description: "Agile development with continuous testing and quality assurance throughout."
              },
              {
                step: "04",
                title: "Deployment & Support",
                description: "Seamless deployment with ongoing maintenance and support services."
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-nexus-primary text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-nexus-text">{step.title}</h3>
                <p className="text-nexus-text-light text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-nexus-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-nexus-text">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-nexus-text-light mb-8">
            Let's discuss how we can help transform your ideas into powerful digital solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-nexus-primary text-white px-8 py-3 rounded-lg hover:bg-nexus-primary-light transition-colors inline-flex items-center justify-center"
            >
              Get Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link 
              href="/about" 
              className="border border-nexus-primary text-nexus-primary px-8 py-3 rounded-lg hover:bg-nexus-primary/10 transition-colors"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}