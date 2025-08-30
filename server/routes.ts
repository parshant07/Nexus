import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertContactSchema, loginUserSchema, insertServiceSchema, 
  insertPortfolioProjectSchema, insertTestimonialSchema, 
  insertChatFaqSchema, insertSiteContentSchema, updateUserProfileSchema 
} from "@shared/schema";
import { ZodError } from "zod";

// Simple session storage for admin authentication
const sessions = new Map<string, { userId: string; expires: Date }>();

// Middleware to check if user is authenticated
const requireAuth = (req: any, res: any, next: any) => {
  const sessionId = req.headers.authorization?.replace('Bearer ', '');
  
  if (!sessionId) {
    return res.status(401).json({ success: false, message: 'Authentication required' });
  }
  
  const session = sessions.get(sessionId);
  if (!session || session.expires < new Date()) {
    sessions.delete(sessionId);
    return res.status(401).json({ success: false, message: 'Session expired' });
  }
  
  req.userId = session.userId;
  next();
};

// Generate session ID
const generateSessionId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

export async function registerRoutes(app: Express): Promise<Server> {
  
  // ========== AUTHENTICATION ROUTES ==========
  
  // Admin login
  app.post("/api/admin/login", async (req, res) => {
    try {
      console.log("Login attempt:", req.body);
      const { username, password } = loginUserSchema.parse(req.body);
      console.log("Parsed credentials:", { username, password: "***" });
      
      const user = await storage.getUserByUsername(username);
      console.log("User found:", user ? { id: user.id, username: user.username } : "No user found");
      
      if (!user || user.password !== password) {
        console.log("Authentication failed:", !user ? "user not found" : "password mismatch");
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
      
      // Update last login
      await storage.updateUserLastLogin(user.id);
      
      // Create session
      const sessionId = generateSessionId();
      const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
      sessions.set(sessionId, { userId: user.id, expires });
      console.log("Session created:", sessionId);
      
      // Log activity
      await storage.createActivityLog({
        userId: user.id,
        action: 'login',
        details: { timestamp: new Date(), ip: req.ip }
      });
      
      res.json({ 
        success: true, 
        sessionId,
        user: { id: user.id, username: user.username, email: user.email, firstName: user.firstName, lastName: user.lastName }
      });
    } catch (error) {
      if (error instanceof ZodError) {
        console.error("Validation error:", error.errors);
        res.status(400).json({ success: false, message: "Validation failed", errors: error.errors });
      } else {
        console.error("Login error:", error);
        res.status(500).json({ success: false, message: "Login failed" });
      }
    }
  });
  
  // Admin logout
  app.post("/api/admin/logout", requireAuth, async (req: any, res) => {
    const sessionId = req.headers.authorization?.replace('Bearer ', '');
    if (sessionId) {
      sessions.delete(sessionId);
    }
    
    await storage.createActivityLog({
      userId: req.userId,
      action: 'logout',
      details: { timestamp: new Date() }
    });
    
    res.json({ success: true, message: 'Logged out successfully' });
  });
  
  // Get current user profile
  app.get("/api/admin/profile", requireAuth, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.userId);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      res.json({ 
        id: user.id, 
        username: user.username, 
        email: user.email, 
        firstName: user.firstName, 
        lastName: user.lastName 
      });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch profile' });
    }
  });
  
  // Update user profile
  app.put("/api/admin/profile", requireAuth, async (req: any, res) => {
    try {
      const updates = updateUserProfileSchema.parse(req.body);
      const updatedUser = await storage.updateUser(req.userId, updates);
      
      if (!updatedUser) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'profile_update',
        details: { updatedFields: Object.keys(updates) }
      });
      
      res.json({ 
        success: true, 
        user: { 
          id: updatedUser.id, 
          username: updatedUser.username, 
          email: updatedUser.email, 
          firstName: updatedUser.firstName, 
          lastName: updatedUser.lastName 
        }
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ success: false, message: "Validation failed", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: 'Failed to update profile' });
      }
    }
  });

  // ========== CONTACT MANAGEMENT ROUTES ==========
  
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      
      // Track analytics
      await storage.createAnalyticsEntry({
        page: '/contact',
        userAgent: req.headers['user-agent'] || '',
        ipAddress: req.ip || '',
        sessionId: generateSessionId()
      });
      
      console.log("New contact submission:", contact);
      
      res.json({ 
        success: true, 
        message: "Thank you for your message! We'll get back to you within 24 hours.",
        id: contact.id 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation failed", 
          errors: error.errors 
        });
      } else {
        console.error("Contact form error:", error);
        res.status(500).json({ 
          success: false, 
          message: "Something went wrong. Please try again." 
        });
      }
    }
  });

  // Get contacts endpoint (admin only)
  app.get("/api/admin/contacts", requireAuth, async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch contacts" 
      });
    }
  });
  
  // Update contact status
  app.put("/api/admin/contacts/:id/status", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const updatedContact = await storage.updateContactStatus(id, status);
      if (!updatedContact) {
        return res.status(404).json({ success: false, message: 'Contact not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'contact_status_update',
        details: { contactId: id, newStatus: status }
      });
      
      res.json({ success: true, contact: updatedContact });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to update contact status' });
    }
  });

  // ========== SITE CONTENT MANAGEMENT ROUTES ==========
  
  // Get all site content (public endpoint)
  app.get("/api/content", async (req, res) => {
    try {
      const content = await storage.getAllSiteContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch content' });
    }
  });

  // Get specific site content section (public endpoint)
  app.get("/api/content/:section", async (req, res) => {
    try {
      const { section } = req.params;
      const content = await storage.getSiteContent(section);
      if (!content) {
        return res.status(404).json({ success: false, message: 'Content section not found' });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch content' });
    }
  });
  
  // Get all site content (admin)
  app.get("/api/admin/content", requireAuth, async (req, res) => {
    try {
      const content = await storage.getAllSiteContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch content' });
    }
  });
  
  // Get specific site content section
  app.get("/api/admin/content/:section", requireAuth, async (req, res) => {
    try {
      const { section } = req.params;
      const content = await storage.getSiteContent(section);
      if (!content) {
        return res.status(404).json({ success: false, message: 'Content section not found' });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch content' });
    }
  });
  
  // Update site content
  app.put("/api/admin/content/:section", requireAuth, async (req: any, res) => {
    try {
      const { section } = req.params;
      const { content } = req.body;
      
      const updatedContent = await storage.updateSiteContent(section, content, req.userId);
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'content_update',
        details: { section, timestamp: new Date() }
      });
      
      res.json({ success: true, content: updatedContent });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to update content' });
    }
  });

  // ========== SERVICES MANAGEMENT ROUTES ==========
  
  // Get all services
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getServices();
      res.json(services.filter(s => s.isActive));
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch services' });
    }
  });
  
  // Admin: Get all services (including inactive)
  app.get("/api/admin/services", requireAuth, async (req, res) => {
    try {
      const services = await storage.getServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch services' });
    }
  });
  
  // Create service
  app.post("/api/admin/services", requireAuth, async (req: any, res) => {
    try {
      const serviceData = insertServiceSchema.parse(req.body);
      const service = await storage.createService(serviceData);
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'service_create',
        details: { serviceId: service.id, title: service.title }
      });
      
      res.json({ success: true, service });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ success: false, message: "Validation failed", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: 'Failed to create service' });
      }
    }
  });
  
  // Update service
  app.put("/api/admin/services/:id", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const updatedService = await storage.updateService(id, updates);
      if (!updatedService) {
        return res.status(404).json({ success: false, message: 'Service not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'service_update',
        details: { serviceId: id, updatedFields: Object.keys(updates) }
      });
      
      res.json({ success: true, service: updatedService });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to update service' });
    }
  });
  
  // Delete service
  app.delete("/api/admin/services/:id", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteService(id);
      
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Service not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'service_delete',
        details: { serviceId: id }
      });
      
      res.json({ success: true, message: 'Service deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to delete service' });
    }
  });

  // ========== PORTFOLIO MANAGEMENT ROUTES ==========
  
  // Get all portfolio projects (public)
  app.get("/api/portfolio", async (req, res) => {
    try {
      const projects = await storage.getPortfolioProjects();
      res.json(projects.filter(p => p.isActive));
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch portfolio projects' });
    }
  });
  
  // Admin: Get all portfolio projects
  app.get("/api/admin/portfolio", requireAuth, async (req, res) => {
    try {
      const projects = await storage.getPortfolioProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch portfolio projects' });
    }
  });
  
  // Create portfolio project
  app.post("/api/admin/portfolio", requireAuth, async (req: any, res) => {
    try {
      const projectData = insertPortfolioProjectSchema.parse(req.body);
      const project = await storage.createPortfolioProject(projectData);
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'portfolio_create',
        details: { projectId: project.id, title: project.title }
      });
      
      res.json({ success: true, project });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ success: false, message: "Validation failed", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: 'Failed to create portfolio project' });
      }
    }
  });
  
  // Update portfolio project
  app.put("/api/admin/portfolio/:id", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const updatedProject = await storage.updatePortfolioProject(id, updates);
      if (!updatedProject) {
        return res.status(404).json({ success: false, message: 'Portfolio project not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'portfolio_update',
        details: { projectId: id, updatedFields: Object.keys(updates) }
      });
      
      res.json({ success: true, project: updatedProject });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to update portfolio project' });
    }
  });
  
  // Delete portfolio project
  app.delete("/api/admin/portfolio/:id", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deletePortfolioProject(id);
      
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Portfolio project not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'portfolio_delete',
        details: { projectId: id }
      });
      
      res.json({ success: true, message: 'Portfolio project deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to delete portfolio project' });
    }
  });

  // ========== TESTIMONIALS MANAGEMENT ROUTES ==========
  
  // Get all testimonials (public)
  app.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials.filter(t => t.isActive));
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch testimonials' });
    }
  });
  
  // Admin: Get all testimonials
  app.get("/api/admin/testimonials", requireAuth, async (req, res) => {
    try {
      const testimonials = await storage.getTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch testimonials' });
    }
  });
  
  // Create testimonial
  app.post("/api/admin/testimonials", requireAuth, async (req: any, res) => {
    try {
      const testimonialData = insertTestimonialSchema.parse(req.body);
      const testimonial = await storage.createTestimonial(testimonialData);
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'testimonial_create',
        details: { testimonialId: testimonial.id, clientName: testimonial.clientName }
      });
      
      res.json({ success: true, testimonial });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ success: false, message: "Validation failed", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: 'Failed to create testimonial' });
      }
    }
  });
  
  // Update testimonial
  app.put("/api/admin/testimonials/:id", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const updatedTestimonial = await storage.updateTestimonial(id, updates);
      if (!updatedTestimonial) {
        return res.status(404).json({ success: false, message: 'Testimonial not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'testimonial_update',
        details: { testimonialId: id, updatedFields: Object.keys(updates) }
      });
      
      res.json({ success: true, testimonial: updatedTestimonial });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to update testimonial' });
    }
  });
  
  // Delete testimonial
  app.delete("/api/admin/testimonials/:id", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTestimonial(id);
      
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Testimonial not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'testimonial_delete',
        details: { testimonialId: id }
      });
      
      res.json({ success: true, message: 'Testimonial deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to delete testimonial' });
    }
  });

  // ========== CHAT & FAQ MANAGEMENT ROUTES ==========
  
  // Get chat FAQs (public)
  app.get("/api/chat/faqs", async (req, res) => {
    try {
      const faqs = await storage.getChatFaqs();
      res.json(faqs.filter(f => f.isActive));
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch FAQs' });
    }
  });
  
  // Admin: Get all chat FAQs
  app.get("/api/admin/chat/faqs", requireAuth, async (req, res) => {
    try {
      const faqs = await storage.getChatFaqs();
      res.json(faqs);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch FAQs' });
    }
  });
  
  // Create chat FAQ
  app.post("/api/admin/chat/faqs", requireAuth, async (req: any, res) => {
    try {
      const faqData = insertChatFaqSchema.parse(req.body);
      const faq = await storage.createChatFaq(faqData);
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'faq_create',
        details: { faqId: faq.id, question: faq.question }
      });
      
      res.json({ success: true, faq });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ success: false, message: "Validation failed", errors: error.errors });
      } else {
        res.status(500).json({ success: false, message: 'Failed to create FAQ' });
      }
    }
  });
  
  // Update chat FAQ
  app.put("/api/admin/chat/faqs/:id", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const updatedFaq = await storage.updateChatFaq(id, updates);
      if (!updatedFaq) {
        return res.status(404).json({ success: false, message: 'FAQ not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'faq_update',
        details: { faqId: id, updatedFields: Object.keys(updates) }
      });
      
      res.json({ success: true, faq: updatedFaq });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to update FAQ' });
    }
  });
  
  // Delete chat FAQ
  app.delete("/api/admin/chat/faqs/:id", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteChatFaq(id);
      
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'FAQ not found' });
      }
      
      await storage.createActivityLog({
        userId: req.userId,
        action: 'faq_delete',
        details: { faqId: id }
      });
      
      res.json({ success: true, message: 'FAQ deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to delete FAQ' });
    }
  });

  // Chat message endpoints
  app.get("/api/admin/chat/messages", requireAuth, async (req, res) => {
    try {
      const { sessionId } = req.query;
      const messages = await storage.getChatMessages(sessionId as string);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch chat messages' });
    }
  });
  
  // Get all chat conversations
  app.get("/api/admin/chatbot", requireAuth, async (req, res) => {
    try {
      const conversations = await storage.getChatConversations();
      res.json(conversations);
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch chat conversations' });
    }
  });
  
  // Create chat message (public endpoint for widget)
  app.post("/api/chat/message", async (req, res) => {
    try {
      const { sessionId, message, userInfo } = req.body;
      const chatMessage = await storage.createChatMessage({
        sessionId: sessionId || generateSessionId(),
        message,
        userInfo: userInfo || null,
        isBot: false
      });
      
      // Simple auto-response logic
      const autoResponse = await generateAutoResponse(message);
      if (autoResponse) {
        await storage.createChatMessage({
          sessionId: chatMessage.sessionId,
          message: autoResponse,
          userInfo: null,
          isBot: true
        });
      }
      
      res.json({ success: true, sessionId: chatMessage.sessionId });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to send message' });
    }
  });
  
  // Update chat message status
  app.put("/api/admin/chat/messages/:id/status", requireAuth, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const updated = await storage.updateChatMessageStatus(id, status);
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Message not found' });
      }
      
      res.json({ success: true, message: 'Message status updated' });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to update message status' });
    }
  });

  // ========== ANALYTICS & DASHBOARD ROUTES ==========
  
  // Get analytics data
  app.get("/api/admin/analytics", requireAuth, async (req, res) => {
    try {
      const { startDate, endDate } = req.query;
      const start = startDate ? new Date(startDate as string) : undefined;
      const end = endDate ? new Date(endDate as string) : undefined;
      
      const analytics = await storage.getAnalytics(start, end);
      const contacts = await storage.getContacts();
      
      // Calculate analytics summary
      const pageViews = analytics.length;
      const uniqueVisitors = new Set(analytics.map(a => a.ipAddress)).size;
      const contactSubmissions = contacts.length;
      const conversionRate = pageViews > 0 ? (contactSubmissions / pageViews * 100) : 0;
      const bounceRate = 35.2; // Mock bounce rate
      const avgSessionDuration = "2m 34s"; // Mock session duration
      
      // Group by page for top pages
      const pageStats = analytics.reduce((acc, entry) => {
        acc[entry.page] = (acc[entry.page] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const topPages = Object.entries(pageStats)
        .map(([path, views]) => ({
          path,
          views,
          percentage: pageViews > 0 ? (views / pageViews * 100) : 0
        }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 5);
      
      // Mock traffic sources
      const trafficSources = [
        { source: "Direct", visitors: Math.floor(uniqueVisitors * 0.4), percentage: 40 },
        { source: "Google", visitors: Math.floor(uniqueVisitors * 0.35), percentage: 35 },
        { source: "Social Media", visitors: Math.floor(uniqueVisitors * 0.15), percentage: 15 },
        { source: "Referral", visitors: Math.floor(uniqueVisitors * 0.1), percentage: 10 }
      ];
      
      // Mock device stats
      const deviceStats = {
        desktop: 60,
        mobile: 30,
        tablet: 10
      };
      
      // Mock geography stats
      const geographyStats = [
        { country: "United States", visitors: Math.floor(uniqueVisitors * 0.5), percentage: 50 },
        { country: "Canada", visitors: Math.floor(uniqueVisitors * 0.2), percentage: 20 },
        { country: "United Kingdom", visitors: Math.floor(uniqueVisitors * 0.15), percentage: 15 },
        { country: "Other", visitors: Math.floor(uniqueVisitors * 0.15), percentage: 15 }
      ];
      
      // Recent activity from contacts and analytics
      const recentActivity = [
        ...contacts.slice(0, 3).map(contact => ({
          timestamp: contact.createdAt?.toISOString() || new Date().toISOString(),
          event: "Contact Form Submitted",
          details: `${contact.firstName} ${contact.lastName} submitted inquiry for ${contact.service}`
        })),
        ...analytics.slice(0, 5).map(entry => ({
          timestamp: entry.timestamp?.toISOString() || new Date().toISOString(),
          event: "Page View",
          details: `Visitor viewed ${entry.page}`
        }))
      ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 10);

      // Recent contacts in the format expected by dashboard
      const recentContacts = contacts.slice(0, 5).map(contact => ({
        id: contact.id,
        firstName: contact.firstName,
        lastName: contact.lastName,
        email: contact.email,
        company: contact.company || "",
        service: contact.service,
        createdAt: contact.createdAt?.toISOString() || new Date().toISOString(),
        status: contact.status || "new"
      }));
      
      res.json({
        summary: {
          pageViews,
          uniqueVisitors,
          contactSubmissions,
          conversionRate: parseFloat(conversionRate.toFixed(2)),
          bounceRate,
          avgSessionDuration
        },
        trends: {
          pageViewsChange: Math.floor(Math.random() * 20) - 10,
          visitorsChange: Math.floor(Math.random() * 15) - 5,
          submissionsChange: Math.floor(Math.random() * 25) - 10
        },
        pageStats,
        recentContacts,
        analytics: analytics.slice(0, 100),
        topPages,
        trafficSources,
        deviceStats,
        geographyStats,
        recentActivity
      });
    } catch (error) {
      console.error('Analytics error:', error);
      res.status(500).json({ success: false, message: 'Failed to fetch analytics data' });
    }
  });
  
  // Activity logs
  app.get("/api/admin/activity-logs", requireAuth, async (req, res) => {
    try {
      const logs = await storage.getActivityLogs();
      res.json(logs.slice(0, 50)); // Latest 50 logs
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to fetch activity logs' });
    }
  });
  
  // Track page view (public endpoint)
  app.post("/api/analytics/pageview", async (req, res) => {
    try {
      const { page } = req.body;
      await storage.createAnalyticsEntry({
        page: page || '/',
        userAgent: req.headers['user-agent'] || '',
        ipAddress: req.ip || '',
        sessionId: generateSessionId()
      });
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Failed to track page view' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Simple auto-response function
async function generateAutoResponse(message: string): Promise<string | null> {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return "Hello! Welcome to Nexus App Developers. How can I help you today?";
  }
  
  if (lowerMessage.includes('pricing') || lowerMessage.includes('cost')) {
    return "Our pricing varies based on project scope and requirements. I'd be happy to connect you with our team for a personalized quote. What type of project are you considering?";
  }
  
  if (lowerMessage.includes('services') || lowerMessage.includes('what do you do')) {
    return "We specialize in AI-native software development, including mobile apps, web applications, cloud solutions, and digital transformation. What specific service interests you?";
  }
  
  if (lowerMessage.includes('contact') || lowerMessage.includes('speak to someone')) {
    return "I'll connect you with our team right away. You can also reach us directly at hello@nexusappdev.com or +1 (555) 123-4567.";
  }
  
  if (lowerMessage.includes('time') || lowerMessage.includes('how long')) {
    return "Project timelines depend on complexity. Simple projects take 4-8 weeks, while complex enterprise solutions may take 3-12 months. We'll provide a detailed timeline during consultation.";
  }
  
  return "Thanks for your message! Our team will get back to you shortly. Is there anything specific about our services you'd like to know more about?";
}
