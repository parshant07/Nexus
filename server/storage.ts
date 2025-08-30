import { 
  type User, type InsertUser, type Contact, type InsertContact,
  type Service, type InsertService, type PortfolioProject, type InsertPortfolioProject,
  type Testimonial, type InsertTestimonial, type ChatFaq, type InsertChatFaq,
  type ChatMessage, type InsertChatMessage, type SiteContent, type InsertSiteContent,
  type WebsiteAnalytics, type InsertAnalytics, type ActivityLog, type InsertActivityLog,
  type UpdateUserProfile
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: UpdateUserProfile): Promise<User | undefined>;
  updateUserLastLogin(id: string): Promise<void>;
  
  // Contact methods
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  updateContactStatus(id: string, status: string): Promise<Contact | undefined>;
  
  // Site content methods
  getSiteContent(section: string): Promise<SiteContent | undefined>;
  updateSiteContent(section: string, content: any, updatedBy: string): Promise<SiteContent>;
  getAllSiteContent(): Promise<SiteContent[]>;
  
  // Service methods
  getServices(): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;
  
  // Portfolio methods
  getPortfolioProjects(): Promise<PortfolioProject[]>;
  createPortfolioProject(project: InsertPortfolioProject): Promise<PortfolioProject>;
  updatePortfolioProject(id: string, project: Partial<InsertPortfolioProject>): Promise<PortfolioProject | undefined>;
  deletePortfolioProject(id: string): Promise<boolean>;
  
  // Testimonial methods
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined>;
  deleteTestimonial(id: string): Promise<boolean>;
  
  // Chat FAQ methods
  getChatFaqs(): Promise<ChatFaq[]>;
  createChatFaq(faq: InsertChatFaq): Promise<ChatFaq>;
  updateChatFaq(id: string, faq: Partial<InsertChatFaq>): Promise<ChatFaq | undefined>;
  deleteChatFaq(id: string): Promise<boolean>;
  
  // Chat message methods
  getChatMessages(sessionId?: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  // Analytics methods
  createAnalyticsEntry(analytics: InsertAnalytics): Promise<WebsiteAnalytics>;
  getAnalytics(startDate?: Date, endDate?: Date): Promise<WebsiteAnalytics[]>;
  
  // Activity log methods
  createActivityLog(log: InsertActivityLog): Promise<ActivityLog>;
  getActivityLogs(userId?: string): Promise<ActivityLog[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contacts: Map<string, Contact>;
  private services: Map<string, Service>;
  private portfolioProjects: Map<string, PortfolioProject>;
  private testimonials: Map<string, Testimonial>;
  private chatFaqs: Map<string, ChatFaq>;
  private chatMessages: Map<string, ChatMessage>;
  private siteContent: Map<string, SiteContent>;
  private analytics: Map<string, WebsiteAnalytics>;
  private activityLogs: Map<string, ActivityLog>;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
    this.services = new Map();
    this.portfolioProjects = new Map();
    this.testimonials = new Map();
    this.chatFaqs = new Map();
    this.chatMessages = new Map();
    this.siteContent = new Map();
    this.analytics = new Map();
    this.activityLogs = new Map();
    
    // Initialize default admin user
    this.initializeDefaultUser();
    // Initialize default content
    this.initializeDefaultContent();
  }

  private async initializeDefaultUser() {
    const adminId = randomUUID();
    const admin: User = {
      id: adminId,
      username: "parshant",
      password: "Parshant@7876", // In real app, this should be hashed
      email: "admin@nexusappdev.com",
      firstName: "Parshant",
      lastName: "Admin",
      lastLogin: null,
      createdAt: new Date(),
    };
    this.users.set(adminId, admin);
    console.log("✅ Default admin user created:", { username: admin.username, id: adminId });
  }

  private async initializeDefaultContent() {
    // Initialize default services from the website
    const defaultServices = [
      {
        id: randomUUID(),
        title: "AI-Powered Solutions",
        description: "Transform your business with intelligent automation, machine learning algorithms, and predictive analytics that drive real results.",
        icon: "ai",
        features: ["Machine Learning Integration", "Predictive Analytics", "Intelligent Automation", "Natural Language Processing"],
        technologies: ["TensorFlow", "PyTorch", "Python", "OpenAI"],
        price: "$15,000 - $50,000",
        duration: "3-6 months",
        category: "AI/ML",
        isActive: true,
        order: 1,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Mobile App Development",
        description: "Create stunning, high-performance mobile applications for iOS and Android with seamless user experiences and robust functionality.",
        icon: "mobile",
        features: ["Cross-Platform Development", "Native Performance", "Offline Functionality", "Push Notifications"],
        technologies: ["React Native", "Flutter", "Swift", "Kotlin"],
        price: "$10,000 - $30,000",
        duration: "2-4 months",
        category: "Mobile",
        isActive: true,
        order: 2,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Web Development",
        description: "Build modern, responsive web applications with cutting-edge technologies that deliver exceptional performance and user engagement.",
        icon: "web",
        features: ["Responsive Design", "Progressive Web Apps", "Real-time Features", "SEO Optimization"],
        technologies: ["React", "Next.js", "Node.js", "TypeScript"],
        price: "$8,000 - $25,000",
        duration: "2-3 months",
        category: "Web",
        isActive: true,
        order: 3,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Cloud Solutions",
        description: "Scalable cloud infrastructure and migration services that ensure your applications perform reliably at any scale.",
        icon: "cloud",
        features: ["Cloud Migration", "Auto-scaling", "Load Balancing", "Security Optimization"],
        technologies: ["AWS", "Azure", "Google Cloud", "Docker"],
        price: "$12,000 - $40,000",
        duration: "2-5 months",
        category: "Cloud",
        isActive: true,
        order: 4,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Digital Transformation",
        description: "Comprehensive digital transformation services that modernize your business processes and drive competitive advantage.",
        icon: "analytics",
        features: ["Process Automation", "Data Analytics", "Legacy System Modernization", "Digital Strategy"],
        technologies: ["Microservices", "API Integration", "Business Intelligence", "Workflow Automation"],
        price: "$20,000 - $100,000",
        duration: "4-12 months",
        category: "Enterprise",
        isActive: true,
        order: 5,
        createdAt: new Date(),
      }
    ];

    defaultServices.forEach(service => {
      this.services.set(service.id, service);
    });

    // Initialize default portfolio projects
    const defaultPortfolio = [
      {
        id: randomUUID(),
        title: "AI-Powered E-commerce Platform",
        description: "A revolutionary e-commerce platform with AI-driven recommendations, real-time inventory management, and predictive analytics.",
        longDescription: "Built a comprehensive e-commerce solution that leverages artificial intelligence to provide personalized shopping experiences. The platform includes intelligent product recommendations, dynamic pricing algorithms, and predictive inventory management that resulted in significant business growth.",
        technologies: ["React Native", "TensorFlow", "Node.js", "MongoDB", "AWS"],
        category: "E-commerce",
        imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
        projectUrl: "#",
        isActive: true,
        client: "TechStart Inc.",
        completedDate: "2024-12-15",
        duration: "6 months",
        teamSize: 5,
        results: [
          { metric: "Sales Increase", value: "300%" },
          { metric: "User Engagement", value: "+250%" },
          { metric: "Conversion Rate", value: "+180%" }
        ],
        testimonial: {
          text: "The AI recommendations transformed our business completely. Sales increased by 300% in just 3 months!",
          author: "Michael Rodriguez",
          role: "CEO",
          company: "TechStart Inc."
        },
        order: 1,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Smart Healthcare Management System",
        description: "An intelligent healthcare platform with patient monitoring, appointment scheduling, and AI-based diagnosis assistance.",
        longDescription: "Developed a comprehensive healthcare management system that streamlines operations for medical facilities. The platform includes patient records management, intelligent appointment scheduling, telemedicine capabilities, and AI-powered diagnostic support tools.",
        technologies: ["Flutter", "Python", "AI/ML", "PostgreSQL", "Azure"],
        category: "Healthcare",
        imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
        projectUrl: "#",
        isActive: true,
        client: "HealthCare Plus",
        completedDate: "2024-10-30",
        duration: "8 months",
        teamSize: 6,
        results: [
          { metric: "Patients Served", value: "10,000+" },
          { metric: "Efficiency Increase", value: "+150%" },
          { metric: "Wait Time Reduction", value: "-60%" }
        ],
        testimonial: {
          text: "This system revolutionized our healthcare delivery. Patient satisfaction scores increased dramatically.",
          author: "Dr. Sarah Chen",
          role: "Chief Medical Officer",
          company: "HealthCare Plus"
        },
        order: 2,
        createdAt: new Date(),
      }
    ];

    defaultPortfolio.forEach(project => {
      this.portfolioProjects.set(project.id, project);
    });

    // Initialize default testimonials
    const defaultTestimonials = [
      {
        id: randomUUID(),
        clientName: "Michael Rodriguez",
        clientTitle: "CEO",
        company: "TechStart Inc.",
        testimonial: "Nexus App Developers transformed our business with their AI-powered solution. The team's expertise and dedication exceeded our expectations. Our efficiency increased by 40% within the first month.",
        rating: 5,
        avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
        isActive: true,
        order: 1,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        clientName: "Sarah Chen",
        clientTitle: "Founder",
        company: "InnovateLab",
        testimonial: "The mobile app they developed for us is outstanding. The user experience is seamless, and the performance is exceptional. Our user engagement increased by 250%.",
        rating: 5,
        avatarUrl: "https://images.unsplash.com/photo-1494790108755-2616b332c14c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
        isActive: true,
        order: 2,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        clientName: "David Thompson",
        clientTitle: "CTO",
        company: "GlobalTech",
        testimonial: "Professional, innovative, and reliable. Nexus delivered our cloud migration project on time and under budget. Their technical expertise is unmatched.",
        rating: 5,
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
        isActive: true,
        order: 3,
        createdAt: new Date(),
      }
    ];

    defaultTestimonials.forEach(testimonial => {
      this.testimonials.set(testimonial.id, testimonial);
    });

    // Initialize default FAQ content
    const defaultFaqs = [
      {
        id: randomUUID(),
        question: "What technologies do you specialize in?",
        answer: "We specialize in AI/ML technologies, React Native, Flutter, Node.js, Python, cloud platforms (AWS, Azure), and modern web frameworks. Our team stays current with the latest technologies to deliver cutting-edge solutions.",
        isActive: true,
        order: 1,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        question: "How long does a typical project take?",
        answer: "Project timelines vary based on complexity and scope. Simple mobile apps typically take 2-3 months, while complex enterprise solutions may require 6-12 months. We provide detailed timelines during the planning phase.",
        isActive: true,
        order: 2,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        question: "Do you provide ongoing support and maintenance?",
        answer: "Yes, we offer comprehensive support and maintenance packages including bug fixes, security updates, performance optimization, and feature enhancements. Our support team is available 24/7 for critical issues.",
        isActive: true,
        order: 3,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        question: "What is your development process?",
        answer: "We follow an agile development methodology with regular sprints, client feedback sessions, and iterative improvements. Our process includes discovery, planning, design, development, testing, and deployment phases with full transparency throughout.",
        isActive: true,
        order: 4,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        question: "How do you ensure project security and IP protection?",
        answer: "We implement strict security protocols including NDAs, secure development environments, encrypted communications, and compliance with industry standards. Your intellectual property is fully protected throughout the development process.",
        isActive: true,
        order: 5,
        createdAt: new Date(),
      }
    ];

    defaultFaqs.forEach(faq => {
      this.chatFaqs.set(faq.id, faq);
    });

    // Initialize default site content sections
    const sections = [
      {
        section: "hero",
        content: {
          title: "Next-Gen Software Solutions",
          subtitle: "Transforming Ideas into Digital Reality with AI-Powered Innovation",
          backgroundImage: "/hero-bg.jpg"
        }
      },
      {
        section: "about",
        content: {
          heading: "About Nexus App Developers",
          paragraph: "We are a cutting-edge software development company specializing in AI-native solutions, mobile applications, and digital transformation services.",
          image: "/about-image.jpg"
        }
      }
    ];

    sections.forEach((section) => {
      const id = randomUUID();
      const content: SiteContent = {
        id,
        section: section.section,
        content: section.content,
        updatedAt: new Date(),
        updatedBy: null,
      };
      this.siteContent.set(section.section, content);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      email: null,
      firstName: null,
      lastName: null,
      lastLogin: null,
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: UpdateUserProfile): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async updateUserLastLogin(id: string): Promise<void> {
    const user = this.users.get(id);
    if (user) {
      user.lastLogin = new Date();
      this.users.set(id, user);
    }
  }

  // Contact methods
  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      id,
      firstName: insertContact.firstName,
      lastName: insertContact.lastName,
      email: insertContact.email,
      message: insertContact.message,
      service: insertContact.service,
      company: insertContact.company ?? null,
      budget: insertContact.budget ?? null,
      status: "new",
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async updateContactStatus(id: string, status: string): Promise<Contact | undefined> {
    const contact = this.contacts.get(id);
    if (!contact) return undefined;
    
    contact.status = status;
    this.contacts.set(id, contact);
    return contact;
  }

  // Site content methods
  async getSiteContent(section: string): Promise<SiteContent | undefined> {
    return this.siteContent.get(section);
  }

  async updateSiteContent(section: string, content: any, updatedBy: string): Promise<SiteContent> {
    const existing = this.siteContent.get(section);
    const id = existing?.id || randomUUID();
    
    const siteContentEntry: SiteContent = {
      id,
      section,
      content,
      updatedAt: new Date(),
      updatedBy,
    };
    
    this.siteContent.set(section, siteContentEntry);
    return siteContentEntry;
  }

  async getAllSiteContent(): Promise<SiteContent[]> {
    return Array.from(this.siteContent.values());
  }

  // Service methods
  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values()).sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async createService(service: InsertService): Promise<Service> {
    const id = randomUUID();
    const newService: Service = { 
      ...service, 
      id, 
      isActive: service.isActive ?? true,
      order: service.order ?? 0,
      createdAt: new Date() 
    };
    this.services.set(id, newService);
    return newService;
  }

  async updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined> {
    const existing = this.services.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...service };
    this.services.set(id, updated);
    return updated;
  }

  async deleteService(id: string): Promise<boolean> {
    return this.services.delete(id);
  }

  // Portfolio methods
  async getPortfolioProjects(): Promise<PortfolioProject[]> {
    return Array.from(this.portfolioProjects.values()).sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async createPortfolioProject(project: InsertPortfolioProject): Promise<PortfolioProject> {
    const id = randomUUID();
    const newProject: PortfolioProject = { 
      ...project, 
      id, 
      isActive: project.isActive ?? true,
      order: project.order ?? 0,
      imageUrl: project.imageUrl ?? null,
      projectUrl: project.projectUrl ?? null,
      createdAt: new Date() 
    };
    this.portfolioProjects.set(id, newProject);
    return newProject;
  }

  async updatePortfolioProject(id: string, project: Partial<InsertPortfolioProject>): Promise<PortfolioProject | undefined> {
    const existing = this.portfolioProjects.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...project };
    this.portfolioProjects.set(id, updated);
    return updated;
  }

  async deletePortfolioProject(id: string): Promise<boolean> {
    return this.portfolioProjects.delete(id);
  }

  // Testimonial methods
  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const newTestimonial: Testimonial = { 
      ...testimonial, 
      id, 
      company: testimonial.company ?? null,
      clientTitle: testimonial.clientTitle ?? null,
      rating: testimonial.rating ?? 5,
      avatarUrl: testimonial.avatarUrl ?? null,
      isActive: testimonial.isActive ?? true,
      order: testimonial.order ?? 0,
      createdAt: new Date() 
    };
    this.testimonials.set(id, newTestimonial);
    return newTestimonial;
  }

  async updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined> {
    const existing = this.testimonials.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...testimonial };
    this.testimonials.set(id, updated);
    return updated;
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    return this.testimonials.delete(id);
  }

  // Chat FAQ methods
  async getChatFaqs(): Promise<ChatFaq[]> {
    return Array.from(this.chatFaqs.values()).sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async createChatFaq(faq: InsertChatFaq): Promise<ChatFaq> {
    const id = randomUUID();
    const newFaq: ChatFaq = { 
      ...faq, 
      id, 
      isActive: faq.isActive ?? true,
      order: faq.order ?? 0,
      createdAt: new Date() 
    };
    this.chatFaqs.set(id, newFaq);
    return newFaq;
  }

  async updateChatFaq(id: string, faq: Partial<InsertChatFaq>): Promise<ChatFaq | undefined> {
    const existing = this.chatFaqs.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...faq };
    this.chatFaqs.set(id, updated);
    return updated;
  }

  async deleteChatFaq(id: string): Promise<boolean> {
    return this.chatFaqs.delete(id);
  }

  // Chat message methods
  async getChatMessages(sessionId?: string): Promise<ChatMessage[]> {
    const messages = Array.from(this.chatMessages.values());
    return sessionId 
      ? messages.filter(msg => msg.sessionId === sessionId)
      : messages;
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const newMessage: ChatMessage = { 
      ...message, 
      id, 
      response: message.response ?? null,
      createdAt: new Date() 
    };
    this.chatMessages.set(id, newMessage);
    return newMessage;
  }

  // Analytics methods
  async createAnalyticsEntry(analytics: InsertAnalytics): Promise<WebsiteAnalytics> {
    const id = randomUUID();
    const entry: WebsiteAnalytics = { 
      ...analytics, 
      id, 
      sessionId: analytics.sessionId ?? null,
      userAgent: analytics.userAgent ?? null,
      ipAddress: analytics.ipAddress ?? null,
      timestamp: new Date() 
    };
    this.analytics.set(id, entry);
    return entry;
  }

  async getAnalytics(startDate?: Date, endDate?: Date): Promise<WebsiteAnalytics[]> {
    const entries = Array.from(this.analytics.values());
    return entries.filter(entry => {
      if (!entry.timestamp) return false;
      if (startDate && entry.timestamp < startDate) return false;
      if (endDate && entry.timestamp > endDate) return false;
      return true;
    }).sort((a, b) => (b.timestamp?.getTime() || 0) - (a.timestamp?.getTime() || 0));
  }

  // Activity log methods
  async createActivityLog(log: InsertActivityLog): Promise<ActivityLog> {
    const id = randomUUID();
    const activityLog: ActivityLog = { 
      ...log, 
      id, 
      userId: log.userId ?? null,
      details: log.details ?? null,
      timestamp: new Date() 
    };
    this.activityLogs.set(id, activityLog);
    return activityLog;
  }

  async getActivityLogs(userId?: string): Promise<ActivityLog[]> {
    const logs = Array.from(this.activityLogs.values());
    return (userId 
      ? logs.filter(log => log.userId === userId)
      : logs
    ).sort((a, b) => (b.timestamp?.getTime() || 0) - (a.timestamp?.getTime() || 0));
  }
}

export const storage = new MemStorage();
