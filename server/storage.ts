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
    return Array.from(this.services.values()).sort((a, b) => a.order - b.order);
  }

  async createService(service: InsertService): Promise<Service> {
    const id = randomUUID();
    const newService: Service = { 
      ...service, 
      id, 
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
    return Array.from(this.portfolioProjects.values()).sort((a, b) => a.order - b.order);
  }

  async createPortfolioProject(project: InsertPortfolioProject): Promise<PortfolioProject> {
    const id = randomUUID();
    const newProject: PortfolioProject = { 
      ...project, 
      id, 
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
    return Array.from(this.testimonials.values()).sort((a, b) => a.order - b.order);
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const newTestimonial: Testimonial = { 
      ...testimonial, 
      id, 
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
    return Array.from(this.chatFaqs.values()).sort((a, b) => a.order - b.order);
  }

  async createChatFaq(faq: InsertChatFaq): Promise<ChatFaq> {
    const id = randomUUID();
    const newFaq: ChatFaq = { 
      ...faq, 
      id, 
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
