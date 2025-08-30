import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  price: string;
  duration: string;
  isActive: boolean;
  category: string;
  icon?: string;
}

export function Services() {
  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: async () => {
      const response = await fetch("/api/services");
      if (!response.ok) return getDefaultServices();
      const data = await response.json();
      return data.length > 0 ? data : getDefaultServices();
    },
  });

  function getDefaultServices(): Service[] {
    return [
      {
        id: "1",
        title: "AI-Powered Web Applications",
        description: "Custom web applications integrated with artificial intelligence to automate processes and enhance user experiences.",
        features: [
          "Machine Learning Integration",
          "Natural Language Processing",
          "Predictive Analytics",
          "Automated Workflows",
          "Real-time Data Processing",
          "Custom AI Models"
        ],
        technologies: ["React", "Python", "TensorFlow", "Node.js", "PostgreSQL"],
        price: "$15,000 - $50,000",
        duration: "3-6 months",
        isActive: true,
        category: "AI Development",
        icon: "🤖"
      },
      {
        id: "2", 
        title: "Mobile App Development",
        description: "Native and cross-platform mobile applications with modern UI/UX design and robust backend integration.",
        features: [
          "iOS & Android Development",
          "Cross-platform Solutions",
          "Push Notifications",
          "Offline Functionality",
          "App Store Optimization",
          "Backend Integration"
        ],
        technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
        price: "$10,000 - $35,000",
        duration: "2-4 months",
        isActive: true,
        category: "Mobile Development",
        icon: "📱"
      },
      {
        id: "3",
        title: "Full-Stack Web Development",
        description: "Complete web solutions from frontend to backend with modern frameworks and scalable architecture.",
        features: [
          "Responsive Web Design",
          "RESTful API Development",
          "Database Design & Optimization",
          "Cloud Deployment",
          "Security Implementation",
          "Performance Optimization"
        ],
        technologies: ["React", "Node.js", "Express", "PostgreSQL", "AWS"],
        price: "$8,000 - $25,000",
        duration: "2-3 months",
        isActive: true,
        category: "Web Development",
        icon: "🌐"
      },
      {
        id: "4",
        title: "Digital Transformation Consulting",
        description: "Strategic guidance to modernize your business processes with digital solutions and AI automation.",
        features: [
          "Process Analysis & Optimization",
          "Technology Strategy",
          "Digital Roadmap Creation",
          "Legacy System Migration",
          "Change Management",
          "Training & Support"
        ],
        technologies: ["Various", "Custom Solutions", "Cloud Platforms"],
        price: "$5,000 - $20,000",
        duration: "1-3 months",
        isActive: true,
        category: "Consulting",
        icon: "🚀"
      },
      {
        id: "5",
        title: "E-commerce Solutions",
        description: "Complete online store development with payment integration, inventory management, and admin panels.",
        features: [
          "Custom E-commerce Platform",
          "Payment Gateway Integration",
          "Inventory Management",
          "Order Tracking System",
          "Customer Analytics",
          "Mobile-Responsive Design"
        ],
        technologies: ["React", "Node.js", "Stripe", "PayPal", "MongoDB"],
        price: "$12,000 - $40,000",
        duration: "3-5 months",
        isActive: true,
        category: "E-commerce",
        icon: "🛒"
      },
      {
        id: "6",
        title: "API Development & Integration",
        description: "Robust API development and third-party service integrations for seamless data exchange.",
        features: [
          "RESTful API Design",
          "GraphQL Implementation",
          "Third-party Integrations",
          "API Documentation",
          "Rate Limiting & Security",
          "Microservices Architecture"
        ],
        technologies: ["Node.js", "Express", "GraphQL", "Docker", "Kubernetes"],
        price: "$3,000 - $15,000",
        duration: "1-2 months",
        isActive: true,
        category: "Backend Development",
        icon: "🔗"
      }
    ];
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-nexus-bg">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-nexus-surface rounded w-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-nexus-surface rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const serviceList = services || getDefaultServices();
  const categories = Array.from(new Set(serviceList.map(service => service.category)));

  return (
    <>
      <Helmet>
        <title>Our Services - Nexus App Developers | AI & Software Development</title>
        <meta 
          name="description" 
          content="Explore our comprehensive software development services including AI-powered web apps, mobile development, full-stack solutions, and digital transformation consulting." 
        />
        <meta property="og:title" content="Software Development Services - AI, Mobile, Web Solutions" />
        <meta property="og:description" content="Professional software development services: AI integration, mobile apps, web development, e-commerce solutions, and digital transformation consulting." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/services" />
      </Helmet>

      <div className="min-h-screen bg-nexus-bg">
        <Navigation />
        
        {/* Back to Home Link */}
        <section className="pt-32 pb-8">
          <div className="container mx-auto px-4">
            <Link href="/" className="inline-flex items-center text-nexus-primary hover:text-nexus-primary-light transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </div>
        </section>
        {/* Hero Section */}
        <section className="pb-20 lg:pb-32">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-nexus-text mb-6">
                Our Services
              </h1>
              <p className="text-xl text-nexus-text-secondary leading-relaxed mb-8">
                From AI-powered applications to mobile development, we offer comprehensive software solutions 
                that transform your business ideas into digital reality.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-nexus-primary hover:bg-nexus-primary-dark text-white">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Services by Category */}
        {categories.map((category) => (
          <section key={category} className="py-16">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-nexus-text mb-4">
                  {category}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {serviceList
                  .filter(service => service.category === category)
                  .map((service) => (
                    <Card key={service.id} className="bg-nexus-surface border-nexus-border shadow-nexus hover:shadow-nexus-lg transition-all duration-300 h-full">
                      <CardHeader className="pb-4">
                        <div className="text-center mb-4">
                          <div className="text-4xl mb-3">{service.icon}</div>
                          <CardTitle className="text-2xl text-nexus-text mb-2">
                            {service.title}
                          </CardTitle>
                          <p className="text-nexus-text-secondary">
                            {service.description}
                          </p>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-6">
                        {/* Features */}
                        <div>
                          <h4 className="font-semibold text-nexus-text mb-3">What's Included:</h4>
                          <ul className="space-y-2">
                            {service.features.map((feature, index) => (
                              <li key={index} className="flex items-center text-sm text-nexus-text-secondary">
                                <Check className="h-4 w-4 text-nexus-primary mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="font-semibold text-nexus-text mb-3">Technologies:</h4>
                          <div className="flex flex-wrap gap-2">
                            {service.technologies.map((tech, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Pricing & Duration */}
                        <div className="border-t border-nexus-border pt-4">
                          <div className="flex justify-between items-center mb-4">
                            <div>
                              <p className="text-sm text-nexus-text-secondary">Starting from</p>
                              <p className="text-lg font-bold text-nexus-primary">{service.price}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-nexus-text-secondary">Timeline</p>
                              <p className="text-sm font-medium text-nexus-text">{service.duration}</p>
                            </div>
                          </div>
                          
                          <Link href="/contact">
                            <Button className="w-full bg-nexus-primary hover:bg-nexus-primary-dark text-white">
                              Get Quote
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </section>
        ))}

        {/* CTA Section */}
        <section className="py-16 bg-nexus-surface/30">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-nexus-text mb-4">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-nexus-text-secondary mb-8 max-w-3xl mx-auto">
                Let's discuss your requirements and create a custom solution that perfectly fits your business needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-nexus-primary hover:bg-nexus-primary-dark text-white">
                    Get Free Consultation
                  </Button>
                </Link>
                <Link href="/portfolio">
                  <Button size="lg" variant="outline" className="border-nexus-border text-nexus-text hover:bg-nexus-surface">
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      
      <Footer />
    </>
  );
}