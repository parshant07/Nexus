import { Star, Smartphone, Globe, Cloud, BarChart3, Zap } from "lucide-react";
import { AIBackground } from "./ai-background";

export function Services() {
  const services = [
    {
      icon: Star,
      title: "AI Development",
      description: "Custom AI solutions including machine learning models, natural language processing, and computer vision applications.",
      features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"]
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications with seamless user experiences and robust functionality.",
      features: ["iOS & Android Development", "React Native & Flutter", "UI/UX Design", "App Store Optimization"]
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Modern, responsive web applications built with the latest technologies and best practices.",
      features: ["React & Next.js", "Node.js & Python", "Progressive Web Apps", "E-commerce Solutions"]
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment solutions for optimal performance and reliability.",
      features: ["AWS & Azure", "DevOps & CI/CD", "Microservices", "Cloud Migration"]
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Transform your data into actionable insights with advanced analytics and visualization tools.",
      features: ["Business Intelligence", "Data Visualization", "Real-time Analytics", "Custom Dashboards"]
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description: "Complete digital transformation services to modernize your business processes and technology stack.",
      features: ["Legacy System Modernization", "Process Automation", "Digital Strategy", "Change Management"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-nexus-bg relative overflow-hidden">
      {/* AI Background Animation for Services */}
      <div className="absolute inset-0 opacity-20">
        <AIBackground />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
                <div className="w-16 h-16 neumorphism-inset rounded-xl flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-nexus-primary" />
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
