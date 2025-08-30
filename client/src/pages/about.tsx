import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Target, Award, Lightbulb, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface AboutContent {
  heading: string;
  paragraph: string;
  image?: string;
  mission?: string;
  vision?: string;
  values?: string[];
  team?: Array<{
    name: string;
    role: string;
    bio: string;
    image?: string;
  }>;
  achievements?: Array<{
    title: string;
    description: string;
    year: string;
  }>;
}

export function About() {
  const { data: aboutContent, isLoading } = useQuery<AboutContent>({
    queryKey: ["content", "about"],
    queryFn: async () => {
      const response = await fetch("/api/content/about");
      if (!response.ok) return getDefaultAboutContent();
      const data = await response.json();
      return data.content || getDefaultAboutContent();
    },
  });

  function getDefaultAboutContent(): AboutContent {
    return {
      heading: "About Nexus App Developers",
      paragraph: "We are a cutting-edge software development company specializing in AI-powered solutions, mobile applications, and digital transformation services. Our mission is to transform your ideas into digital reality with innovative technology and exceptional user experiences.",
      mission: "To empower businesses with cutting-edge technology solutions that drive growth and innovation.",
      vision: "To be the leading AI-native software development company, setting new standards in digital transformation.",
      values: [
        "Innovation & Excellence",
        "Client-Centric Approach", 
        "Transparency & Trust",
        "Continuous Learning",
        "Quality Delivery"
      ],
      team: [
        {
          name: "Alex Johnson",
          role: "CEO & Lead Developer",
          bio: "10+ years experience in AI and full-stack development"
        },
        {
          name: "Sarah Chen",
          role: "CTO & AI Architect", 
          bio: "Expert in machine learning and scalable system design"
        },
        {
          name: "Mike Rodriguez",
          role: "Senior Mobile Developer",
          bio: "Specialized in React Native and iOS/Android development"
        }
      ],
      achievements: [
        {
          title: "50+ Projects Delivered",
          description: "Successfully completed projects across various industries",
          year: "2024"
        },
        {
          title: "Award-Winning Team",
          description: "Recognized for excellence in AI innovation",
          year: "2023"
        },
        {
          title: "Global Client Base",
          description: "Serving clients across 15+ countries",
          year: "2024"
        }
      ]
    };
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-nexus-bg">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-12 bg-nexus-surface rounded w-1/2"></div>
            <div className="h-64 bg-nexus-surface rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const content = aboutContent || getDefaultAboutContent();

  return (
    <>
      <Helmet>
        <title>About Us - Nexus App Developers | AI-Powered Software Solutions</title>
        <meta 
          name="description" 
          content="Learn about Nexus App Developers - a cutting-edge software development company specializing in AI-powered solutions, mobile apps, and digital transformation services." 
        />
        <meta property="og:title" content="About Nexus App Developers - AI Software Development Company" />
        <meta property="og:description" content="Discover our mission, vision, and expert team dedicated to transforming ideas into digital reality with innovative AI-powered solutions." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/about" />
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
                {content.heading}
              </h1>
              <p className="text-xl text-nexus-text-secondary leading-relaxed">
                {content.paragraph}
              </p>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="bg-nexus-surface border-nexus-border shadow-nexus hover:shadow-nexus-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-nexus-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Target className="w-8 h-8 text-nexus-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-nexus-text mb-4">Our Mission</h3>
                    <p className="text-nexus-text-secondary leading-relaxed">
                      {content.mission}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-nexus-surface border-nexus-border shadow-nexus hover:shadow-nexus-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-nexus-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Lightbulb className="w-8 h-8 text-nexus-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-nexus-text mb-4">Our Vision</h3>
                    <p className="text-nexus-text-secondary leading-relaxed">
                      {content.vision}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-nexus-surface border-nexus-border shadow-nexus hover:shadow-nexus-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-nexus-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Award className="w-8 h-8 text-nexus-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-nexus-text mb-4">Our Values</h3>
                    <div className="space-y-2">
                      {content.values?.map((value, index) => (
                        <Badge key={index} variant="secondary" className="block text-sm">
                          {value}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 bg-nexus-surface/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-nexus-text mb-4">
                Meet Our Expert Team
              </h2>
              <p className="text-xl text-nexus-text-secondary max-w-3xl mx-auto">
                Our diverse team of experts brings together years of experience in AI, software development, and digital innovation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {content.team?.map((member, index) => (
                <Card key={index} className="bg-nexus-surface border-nexus-border shadow-nexus hover:shadow-nexus-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-nexus-primary to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-nexus-text mb-2">{member.name}</h3>
                      <p className="text-nexus-primary font-medium mb-3">{member.role}</p>
                      <p className="text-nexus-text-secondary text-sm">{member.bio}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-nexus-text mb-4">
                Our Achievements
              </h2>
              <p className="text-xl text-nexus-text-secondary max-w-3xl mx-auto">
                We're proud of the milestones we've achieved and the impact we've made in the industry.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.achievements?.map((achievement, index) => (
                <Card key={index} className="bg-nexus-surface border-nexus-border shadow-nexus hover:shadow-nexus-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-nexus-primary mb-2">{achievement.year}</div>
                      <h3 className="text-xl font-bold text-nexus-text mb-3">{achievement.title}</h3>
                      <p className="text-nexus-text-secondary">{achievement.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
      
      <Footer />
    </>
  );
}