import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: string;
  image?: string;
  demoUrl?: string;
  codeUrl?: string;
  client: string;
  completedDate: string;
  duration: string;
  teamSize: number;
  results: {
    metric: string;
    value: string;
  }[];
  testimonial?: {
    text: string;
    author: string;
    role: string;
    company: string;
  };
  order: number;
}

export function Portfolio() {
  const { data: projects, isLoading } = useQuery<PortfolioProject[]>({
    queryKey: ["portfolio"],
    queryFn: async () => {
      const response = await fetch("/api/portfolio");
      if (!response.ok) return getDefaultProjects();
      const data = await response.json();
      return data.length > 0 ? data : getDefaultProjects();
    },
  });

  function getDefaultProjects(): PortfolioProject[] {
    return [
      {
        id: "1",
        title: "AI-Powered E-commerce Platform",
        description: "A comprehensive e-commerce solution with AI-driven product recommendations and inventory management.",
        longDescription: "Developed a full-scale e-commerce platform featuring machine learning algorithms for personalized product recommendations, automated inventory forecasting, and intelligent pricing optimization. The platform handles over 10,000 products and serves thousands of daily users.",
        technologies: ["React", "Node.js", "Python", "TensorFlow", "PostgreSQL", "AWS", "Stripe"],
        category: "E-commerce & AI",
        client: "TechShop Inc.",
        completedDate: "2024",
        duration: "4 months",
        teamSize: 5,
        results: [
          { metric: "Conversion Rate Increase", value: "45%" },
          { metric: "Customer Satisfaction", value: "98%" },
          { metric: "Revenue Growth", value: "60%" }
        ],
        testimonial: {
          text: "Nexus App Developers transformed our business with their AI-powered e-commerce solution. The results exceeded our expectations!",
          author: "Sarah Johnson",
          role: "CEO",
          company: "TechShop Inc."
        },
        order: 1
      },
      {
        id: "2",
        title: "Healthcare Management System",
        description: "A secure patient management system with telemedicine capabilities and AI-assisted diagnostics.",
        longDescription: "Built a comprehensive healthcare management platform that streamlines patient records, enables secure telemedicine consultations, and incorporates AI for preliminary diagnostic assistance. The system ensures HIPAA compliance and integrates with existing hospital infrastructure.",
        technologies: ["React", "Node.js", "MongoDB", "WebRTC", "Python", "Docker", "AWS"],
        category: "Healthcare Technology",
        client: "MediCare Solutions",
        completedDate: "2023",
        duration: "6 months",
        teamSize: 6,
        results: [
          { metric: "Patient Processing Time", value: "-70%" },
          { metric: "Doctor Efficiency", value: "+80%" },
          { metric: "System Uptime", value: "99.9%" }
        ],
        testimonial: {
          text: "The healthcare system revolutionized our operations. Our doctors can now focus more on patient care rather than paperwork.",
          author: "Dr. Michael Chen",
          role: "Chief Medical Officer",
          company: "MediCare Solutions"
        },
        order: 2
      },
      {
        id: "3",
        title: "Smart Logistics Mobile App",
        description: "A mobile application for real-time package tracking with route optimization and delivery analytics.",
        longDescription: "Created a comprehensive logistics mobile app that provides real-time package tracking, AI-powered route optimization, and advanced analytics for delivery performance. The app serves both delivery personnel and customers with seamless tracking capabilities.",
        technologies: ["React Native", "Node.js", "Express", "MongoDB", "Google Maps API", "Firebase"],
        category: "Mobile Development",
        client: "SwiftLogistics",
        completedDate: "2024",
        duration: "3 months",
        teamSize: 4,
        results: [
          { metric: "Delivery Time Reduction", value: "35%" },
          { metric: "Customer Satisfaction", value: "95%" },
          { metric: "Operational Efficiency", value: "+50%" }
        ],
        testimonial: {
          text: "The mobile app transformed our delivery operations. Both our drivers and customers love the real-time tracking features.",
          author: "Lisa Rodriguez",
          role: "Operations Manager",
          company: "SwiftLogistics"
        },
        order: 3
      },
      {
        id: "4",
        title: "Financial Analytics Dashboard",
        description: "A comprehensive dashboard for financial data visualization with predictive analytics and reporting.",
        longDescription: "Developed an advanced financial analytics platform that aggregates data from multiple sources, provides interactive visualizations, and uses machine learning for predictive financial modeling. The dashboard serves C-level executives with actionable insights.",
        technologies: ["React", "D3.js", "Python", "Pandas", "PostgreSQL", "Redis", "Docker"],
        category: "FinTech",
        client: "FinanceFirst Corp",
        completedDate: "2023",
        duration: "5 months",
        teamSize: 5,
        results: [
          { metric: "Decision Making Speed", value: "+75%" },
          { metric: "Forecast Accuracy", value: "92%" },
          { metric: "Cost Savings", value: "$2M+" }
        ],
        testimonial: {
          text: "The analytics dashboard gives us unprecedented visibility into our financial performance. It's become essential to our decision-making process.",
          author: "Robert Kim",
          role: "CFO",
          company: "FinanceFirst Corp"
        },
        order: 4
      },
      {
        id: "5",
        title: "EdTech Learning Platform",
        description: "An interactive learning platform with AI-powered personalized curriculum and progress tracking.",
        longDescription: "Built a modern educational technology platform that delivers personalized learning experiences through AI-driven curriculum adaptation, interactive assessments, and comprehensive progress tracking for both students and educators.",
        technologies: ["React", "Node.js", "Express", "MongoDB", "Python", "Machine Learning", "WebRTC"],
        category: "Education Technology",
        client: "EduFuture Academy",
        completedDate: "2024",
        duration: "4 months",
        teamSize: 6,
        results: [
          { metric: "Student Engagement", value: "+85%" },
          { metric: "Learning Outcomes", value: "+65%" },
          { metric: "Teacher Productivity", value: "+40%" }
        ],
        testimonial: {
          text: "This platform has revolutionized how we deliver education. Students are more engaged and learning outcomes have improved dramatically.",
          author: "Emma Thompson",
          role: "Academic Director",
          company: "EduFuture Academy"
        },
        order: 5
      },
      {
        id: "6",
        title: "Smart IoT Home Automation",
        description: "A comprehensive IoT platform for smart home automation with mobile app and voice control integration.",
        longDescription: "Designed and developed a complete IoT ecosystem for smart home automation, including hardware integration, mobile applications, cloud infrastructure, and AI-powered automation rules. The system supports voice control and learns user preferences over time.",
        technologies: ["React Native", "Node.js", "MQTT", "Arduino", "AWS IoT", "Alexa Skills", "Python"],
        category: "IoT & Smart Systems",
        client: "SmartHome Innovations",
        completedDate: "2023",
        duration: "5 months",
        teamSize: 7,
        results: [
          { metric: "Energy Savings", value: "40%" },
          { metric: "User Satisfaction", value: "96%" },
          { metric: "System Reliability", value: "99.5%" }
        ],
        testimonial: {
          text: "The IoT platform exceeded our expectations. Our customers love the seamless automation and energy savings they're experiencing.",
          author: "David Wong",
          role: "Product Manager",
          company: "SmartHome Innovations"
        },
        order: 6
      }
    ];
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-nexus-bg">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-nexus-surface rounded w-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-96 bg-nexus-surface rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const projectList = projects || getDefaultProjects();
  const categories = Array.from(new Set(projectList.map(project => project.category)));

  return (
    <>
      <Helmet>
        <title>Our Portfolio - Nexus App Developers | Software Development Projects</title>
        <meta 
          name="description" 
          content="Explore our portfolio of successful software development projects including AI-powered applications, mobile apps, e-commerce platforms, and IoT solutions." 
        />
        <meta property="og:title" content="Software Development Portfolio - Nexus App Developers" />
        <meta property="og:description" content="View our successful projects: AI e-commerce platforms, healthcare systems, mobile apps, financial dashboards, and IoT solutions with proven results." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/portfolio" />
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
                Our Portfolio
              </h1>
              <p className="text-xl text-nexus-text-secondary leading-relaxed mb-8">
                Discover our successful projects and the impact we've made for clients across various industries. 
                From AI-powered solutions to mobile applications, see how we transform ideas into reality.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-nexus-primary hover:bg-nexus-primary-dark text-white">
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Portfolio Projects */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {projectList
                .sort((a, b) => a.order - b.order)
                .map((project, index) => (
                  <Card key={project.id} className="bg-nexus-surface border-nexus-border shadow-nexus hover:shadow-nexus-lg transition-all duration-300">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between mb-4">
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                        <div className="text-sm text-nexus-text-secondary">
                          {project.completedDate}
                        </div>
                      </div>
                      
                      <CardTitle className="text-2xl text-nexus-text mb-3">
                        {project.title}
                      </CardTitle>
                      
                      <p className="text-nexus-text-secondary mb-4">
                        {project.description}
                      </p>
                      
                      <p className="text-sm text-nexus-text leading-relaxed">
                        {project.longDescription}
                      </p>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      {/* Project Details */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-nexus-text-secondary">Client</p>
                          <p className="font-medium text-nexus-text">{project.client}</p>
                        </div>
                        <div>
                          <p className="text-nexus-text-secondary">Duration</p>
                          <p className="font-medium text-nexus-text">{project.duration}</p>
                        </div>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="font-semibold text-nexus-text mb-2">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <Badge key={techIndex} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Results */}
                      <div>
                        <h4 className="font-semibold text-nexus-text mb-3">Project Results:</h4>
                        <div className="grid grid-cols-1 gap-3">
                          {project.results.map((result, resultIndex) => (
                            <div key={resultIndex} className="flex justify-between items-center p-3 bg-nexus-bg rounded-lg">
                              <span className="text-sm text-nexus-text-secondary">{result.metric}</span>
                              <span className="font-bold text-nexus-primary">{result.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Testimonial */}
                      {project.testimonial && (
                        <div className="bg-nexus-bg p-4 rounded-lg border-l-4 border-nexus-primary">
                          <p className="text-sm text-nexus-text italic mb-3">
                            "{project.testimonial.text}"
                          </p>
                          <div className="text-xs">
                            <p className="font-medium text-nexus-text">
                              {project.testimonial.author}
                            </p>
                            <p className="text-nexus-text-secondary">
                              {project.testimonial.role}, {project.testimonial.company}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3 pt-4 border-t border-nexus-border">
                        {project.demoUrl && (
                          <Button variant="outline" size="sm" className="flex-1" asChild>
                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Live Demo
                            </a>
                          </Button>
                        )}
                        {project.codeUrl && (
                          <Button variant="outline" size="sm" className="flex-1" asChild>
                            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              View Code
                            </a>
                          </Button>
                        )}
                        <Link href="/contact">
                          <Button size="sm" className="bg-nexus-primary hover:bg-nexus-primary-dark text-white">
                            Similar Project
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-nexus-surface/30">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-nexus-text mb-4">
                Ready to Create Something Amazing?
              </h2>
              <p className="text-xl text-nexus-text-secondary mb-8 max-w-3xl mx-auto">
                Let's discuss your project and see how we can help you achieve similar success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-nexus-primary hover:bg-nexus-primary-dark text-white">
                    Start Your Project
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="border-nexus-border text-nexus-text hover:bg-nexus-surface">
                    View Our Services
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