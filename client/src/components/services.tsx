import { Star, Smartphone, Globe, Cloud, BarChart3, Zap } from "lucide-react";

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
    <section id="services" className="py-20 bg-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            We offer comprehensive software development services powered by AI and modern technologies to help your business thrive in the digital age.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="service-card glass-effect p-8 rounded-2xl hover:bg-white/20 transition-all duration-300">
                <div className="w-16 h-16 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-200 mb-6">{service.description}</p>
                <ul className="text-sm text-gray-300 space-y-2">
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
