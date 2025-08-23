import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Award } from "lucide-react";
import { Link } from "wouter";

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      title: "EcoTrack - Sustainability Platform",
      category: "AI & Web Development",
      description: "A comprehensive platform helping businesses track and reduce their carbon footprint using AI-powered analytics and predictive modeling.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["React", "Python", "TensorFlow", "AWS", "PostgreSQL"],
      features: [
        "Real-time carbon footprint tracking",
        "AI-powered sustainability recommendations", 
        "Custom reporting dashboards",
        "API integrations with IoT sensors"
      ],
      results: {
        improvement: "45% reduction in carbon emissions",
        users: "10,000+ active users",
        satisfaction: "98% client satisfaction"
      },
      duration: "6 months",
      team: "8 developers",
      year: "2024"
    },
    {
      id: 2,
      title: "MediConnect - Telemedicine App",
      category: "Mobile Development",
      description: "A secure telemedicine platform connecting patients with healthcare providers through video consultations and digital health records.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["React Native", "Node.js", "MongoDB", "WebRTC", "Firebase"],
      features: [
        "HIPAA-compliant video consultations",
        "Electronic health records management",
        "Prescription management system",
        "Multi-platform support (iOS/Android)"
      ],
      results: {
        improvement: "60% faster patient consultations",
        users: "25,000+ registered users",
        satisfaction: "96% provider satisfaction"
      },
      duration: "8 months",
      team: "12 developers",
      year: "2024"
    },
    {
      id: 3,
      title: "FinanceAI - Investment Analytics",
      category: "AI & Data Analytics",
      description: "Advanced investment analytics platform using machine learning to provide personalized portfolio recommendations and risk assessments.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["Python", "React", "scikit-learn", "D3.js", "Redis"],
      features: [
        "AI-powered portfolio optimization",
        "Real-time market data analysis",
        "Risk assessment algorithms",
        "Interactive data visualizations"
      ],
      results: {
        improvement: "35% better investment returns",
        users: "5,000+ investors",
        satisfaction: "94% user satisfaction"
      },
      duration: "10 months",
      team: "15 developers",
      year: "2023"
    },
    {
      id: 4,
      title: "SmartRetail - E-commerce Platform",
      category: "Web & Cloud Development", 
      description: "Next-generation e-commerce platform with AI-powered product recommendations and automated inventory management.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["Next.js", "Stripe", "AWS", "Docker", "Elasticsearch"],
      features: [
        "AI product recommendation engine",
        "Automated inventory management",
        "Multi-vendor marketplace support",
        "Advanced analytics dashboard"
      ],
      results: {
        improvement: "250% increase in sales",
        users: "50,000+ customers",
        satisfaction: "99% uptime"
      },
      duration: "12 months",
      team: "20 developers",
      year: "2023"
    },
    {
      id: 5,
      title: "EduLearn - Learning Management System",
      category: "Digital Transformation",
      description: "Comprehensive learning management system with adaptive learning algorithms and real-time collaboration tools.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["Vue.js", "Laravel", "MySQL", "Socket.io", "AWS"],
      features: [
        "Adaptive learning pathways",
        "Real-time collaboration tools",
        "Automated grading system",
        "Mobile-responsive design"
      ],
      results: {
        improvement: "40% better learning outcomes",
        users: "15,000+ students",
        satisfaction: "97% instructor satisfaction"
      },
      duration: "7 months", 
      team: "10 developers",
      year: "2023"
    },
    {
      id: 6,
      title: "CloudOps - DevOps Automation",
      category: "Cloud Solutions",
      description: "Automated DevOps platform streamlining deployment pipelines and infrastructure management across multiple cloud providers.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      technologies: ["Kubernetes", "Terraform", "Jenkins", "Grafana", "Prometheus"],
      features: [
        "Multi-cloud deployment automation",
        "Real-time monitoring & alerting",
        "Automated scaling & optimization",
        "Security compliance automation"
      ],
      results: {
        improvement: "70% faster deployment cycles",
        users: "100+ development teams",
        satisfaction: "95% reliability"
      },
      duration: "9 months",
      team: "18 developers",
      year: "2022"
    }
  ];

  const categories = ["All", "AI & Web Development", "Mobile Development", "AI & Data Analytics", "Web & Cloud Development", "Digital Transformation", "Cloud Solutions"];

  return (
    <div className="bg-nexus-bg text-nexus-text font-inter overflow-x-hidden">
      <Helmet>
        <title>Portfolio - Nexus App Developers | Our Success Stories & Project Showcase</title>
        <meta name="description" content="Explore our portfolio of successful AI, mobile, web, and cloud development projects. See real results from our custom software solutions and digital transformation initiatives." />
        <meta name="keywords" content="software development portfolio, AI projects, mobile app portfolio, web development showcase, cloud solutions case studies, digital transformation examples" />
        <meta property="og:title" content="Portfolio & Case Studies - Nexus App Developers" />
        <meta property="og:description" content="Discover our successful software development projects with real results and client testimonials." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/portfolio" />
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
              Our <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-nexus-text-light max-w-4xl mx-auto">
              Explore our successful projects and see how we've helped businesses transform through innovative technology solutions.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-nexus-primary mb-2">200+</div>
              <div className="text-nexus-text-light">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-nexus-primary mb-2">50+</div>
              <div className="text-nexus-text-light">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-nexus-primary mb-2">98%</div>
              <div className="text-nexus-text-light">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-nexus-primary mb-2">15+</div>
              <div className="text-nexus-text-light">Industries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 bg-nexus-surface border-b border-nexus-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button 
                key={index}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  index === 0 
                    ? 'bg-nexus-primary text-white' 
                    : 'bg-nexus-bg text-nexus-text-light hover:bg-nexus-primary/10 hover:text-nexus-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-nexus-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {projects.map((project) => (
              <article key={project.id} className="neumorphism rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="aspect-video bg-nexus-surface relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-nexus-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-nexus-text group-hover:text-nexus-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="w-8 h-8 bg-nexus-primary text-white rounded-lg flex items-center justify-center hover:bg-nexus-primary-light transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 bg-nexus-surface text-nexus-text rounded-lg flex items-center justify-center hover:bg-nexus-primary/10 transition-colors">
                        <Github className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-nexus-text-light mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Project Meta */}
                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-nexus-surface/50 rounded-lg">
                    <div className="text-center">
                      <Calendar className="w-4 h-4 text-nexus-primary mx-auto mb-1" />
                      <div className="text-xs text-nexus-text-light">Duration</div>
                      <div className="font-semibold text-nexus-text text-sm">{project.duration}</div>
                    </div>
                    <div className="text-center">
                      <Users className="w-4 h-4 text-nexus-primary mx-auto mb-1" />
                      <div className="text-xs text-nexus-text-light">Team Size</div>
                      <div className="font-semibold text-nexus-text text-sm">{project.team}</div>
                    </div>
                    <div className="text-center">
                      <Award className="w-4 h-4 text-nexus-primary mx-auto mb-1" />
                      <div className="text-xs text-nexus-text-light">Year</div>
                      <div className="font-semibold text-nexus-text text-sm">{project.year}</div>
                    </div>
                  </div>
                  
                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-nexus-text mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="bg-nexus-primary/10 text-nexus-primary px-3 py-1 rounded-full text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-nexus-text mb-3">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-sm text-nexus-text-light flex items-center">
                          <div className="w-1.5 h-1.5 bg-nexus-primary rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Results */}
                  <div className="border-t border-nexus-border/50 pt-6">
                    <h4 className="font-semibold text-nexus-text mb-3">Project Results:</h4>
                    <div className="grid grid-cols-1 gap-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-nexus-text-light">Performance Improvement:</span>
                        <span className="text-sm font-semibold text-nexus-primary">{project.results.improvement}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-nexus-text-light">User Base:</span>
                        <span className="text-sm font-semibold text-nexus-primary">{project.results.users}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-nexus-text-light">Client Satisfaction:</span>
                        <span className="text-sm font-semibold text-nexus-primary">{project.results.satisfaction}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-nexus-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-nexus-text">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-lg text-nexus-text-light mb-8">
            Let's discuss how we can help transform your business with custom software solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-nexus-primary text-white px-8 py-3 rounded-lg hover:bg-nexus-primary-light transition-colors inline-flex items-center justify-center"
            >
              Start Your Project
              <ExternalLink className="w-5 h-5 ml-2" />
            </Link>
            <Link 
              href="/services" 
              className="border border-nexus-primary text-nexus-primary px-8 py-3 rounded-lg hover:bg-nexus-primary/10 transition-colors"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}