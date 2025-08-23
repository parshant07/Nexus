import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Users, Target, Award, Globe } from "lucide-react";
import { Link } from "wouter";

export default function AboutPage() {
  return (
    <div className="bg-nexus-bg text-nexus-text font-inter overflow-x-hidden">
      <Helmet>
        <title>About Us - Nexus App Developers | AI-Native Software Development Company</title>
        <meta name="description" content="Learn about Nexus App Developers - a leading AI-native software development company transforming businesses through innovative technology solutions, machine learning, and digital transformation." />
        <meta name="keywords" content="about nexus app developers, AI software company, software development team, technology innovation, digital transformation experts" />
        <meta property="og:title" content="About Nexus App Developers - Leading AI Software Development" />
        <meta property="og:description" content="Discover our mission to revolutionize software development through AI-native solutions and cutting-edge technology." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about" />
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
              About <span className="gradient-text">Nexus App Developers</span>
            </h1>
            <p className="text-xl md:text-2xl text-nexus-text-light max-w-4xl mx-auto">
              We are pioneers in AI-native software development, transforming businesses through innovative technology solutions and cutting-edge digital experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-nexus-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-nexus-text">Our Story</h2>
              <div className="space-y-6 text-lg text-nexus-text-light">
                <p>
                  Founded in 2020, Nexus App Developers emerged from a vision to revolutionize software development through artificial intelligence and modern technology frameworks. Our journey began when our founders recognized the transformative potential of AI-native solutions in creating more intelligent, efficient, and scalable applications.
                </p>
                <p>
                  Today, we stand at the forefront of digital innovation, having successfully delivered over 200 projects for clients ranging from ambitious startups to Fortune 500 enterprises. Our expertise spans across mobile applications, web platforms, cloud infrastructure, and AI-powered solutions that drive real business value.
                </p>
                <p>
                  What sets us apart is our commitment to not just building software, but crafting digital experiences that anticipate user needs, adapt to changing requirements, and evolve with emerging technologies.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="neumorphism p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-nexus-primary mb-2">200+</div>
                <div className="text-nexus-text-light">Projects Delivered</div>
              </div>
              <div className="neumorphism p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-nexus-primary mb-2">50+</div>
                <div className="text-nexus-text-light">Happy Clients</div>
              </div>
              <div className="neumorphism p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-nexus-primary mb-2">5</div>
                <div className="text-nexus-text-light">Years Experience</div>
              </div>
              <div className="neumorphism p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-nexus-primary mb-2">98%</div>
                <div className="text-nexus-text-light">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-nexus-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="neumorphism p-8 rounded-2xl">
              <div className="w-16 h-16 icon-container-3d rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-nexus-primary icon-3d" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-nexus-text">Our Mission</h3>
              <p className="text-nexus-text-light leading-relaxed">
                To democratize access to cutting-edge technology by developing AI-native software solutions that empower businesses to innovate, scale, and thrive in the digital age. We believe technology should amplify human potential, not replace it.
              </p>
            </div>
            <div className="neumorphism p-8 rounded-2xl">
              <div className="w-16 h-16 icon-container-3d rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-nexus-primary icon-3d" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-nexus-text">Our Vision</h3>
              <p className="text-nexus-text-light leading-relaxed">
                To become the global leader in AI-driven software development, setting new standards for innovation, quality, and user experience. We envision a future where intelligent software seamlessly integrates into every aspect of business operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-nexus-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
              Our <span className="gradient-text">Core Values</span>
            </h2>
            <p className="text-lg text-nexus-text-light max-w-3xl mx-auto">
              These principles guide every decision we make and every solution we create.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Innovation First",
                description: "We embrace emerging technologies and pioneering approaches to solve complex challenges.",
                icon: "🚀"
              },
              {
                title: "Quality Excellence",
                description: "Every line of code, every design element, and every user interaction meets our highest standards.",
                icon: "⭐"
              },
              {
                title: "Client Partnership",
                description: "We view our clients as partners, working collaboratively to achieve shared success.",
                icon: "🤝"
              },
              {
                title: "Continuous Learning",
                description: "We stay ahead of technological trends and continuously expand our expertise.",
                icon: "📚"
              }
            ].map((value, index) => (
              <div key={index} className="neumorphism p-6 rounded-xl text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-nexus-text">{value.title}</h3>
                <p className="text-nexus-text-light text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-nexus-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
              Meet Our <span className="gradient-text">Expert Team</span>
            </h2>
            <p className="text-lg text-nexus-text-light max-w-3xl mx-auto">
              Our diverse team of talented professionals brings together decades of experience in software development, AI, and digital innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "CEO & Co-Founder",
                description: "Former Google AI researcher with 10+ years in machine learning and product strategy.",
                expertise: ["AI Strategy", "Product Vision", "Team Leadership"]
              },
              {
                name: "Michael Chen",
                role: "CTO & Co-Founder",
                description: "Ex-Microsoft architect specializing in scalable cloud solutions and enterprise systems.",
                expertise: ["Cloud Architecture", "System Design", "DevOps"]
              },
              {
                name: "Emily Rodriguez",
                role: "Head of Design",
                description: "Award-winning UX designer with expertise in mobile and web user experiences.",
                expertise: ["UX/UI Design", "User Research", "Design Systems"]
              }
            ].map((member, index) => (
              <div key={index} className="neumorphism p-8 rounded-2xl">
                <div className="w-20 h-20 bg-nexus-primary rounded-full mb-6 flex items-center justify-center">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-nexus-text">{member.name}</h3>
                <p className="text-nexus-primary font-semibold mb-3">{member.role}</p>
                <p className="text-nexus-text-light mb-4 text-sm">{member.description}</p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill, skillIndex) => (
                    <span key={skillIndex} className="bg-nexus-primary/10 text-nexus-primary px-3 py-1 rounded-full text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-nexus-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
              Awards & <span className="gradient-text">Recognition</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Best AI Innovation 2024",
              "Top Software Development Company",
              "Excellence in Digital Transformation",
              "Client Satisfaction Award"
            ].map((award, index) => (
              <div key={index} className="neumorphism p-6 rounded-xl text-center">
                <Award className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
                <h3 className="font-semibold text-nexus-text">{award}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}