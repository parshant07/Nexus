import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { ChatWidget } from "@/components/chat-widget";
import { HelmetProvider } from "react-helmet-async";
import { Home } from "@/pages/home";
import { About } from "@/pages/about";
import { Services } from "@/pages/services";
import { Portfolio } from "@/pages/portfolio";
import { Contact } from "@/pages/contact";
import { NotFound } from "@/pages/not-found";
import { AdminLogin } from "@/pages/admin/login";
import { AdminDashboard } from "@/pages/admin/dashboard";
import { AdminContent } from "@/pages/admin/content";
import { AdminContacts } from "@/pages/admin/contacts";
import { AdminChatbot } from "@/pages/admin/chatbot";
import { AdminServices } from "@/pages/admin/services";
import { AdminPortfolio } from "@/pages/admin/portfolio";
import { AdminTestimonials } from "@/pages/admin/testimonials";
import { AdminAnalytics } from "@/pages/admin/analytics";
import { AdminProfile } from "@/pages/admin/profile";
import { AdminSettings } from "@/pages/admin/settings";

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/contact" component={Contact} />
      
      {/* Admin routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/content" component={AdminContent} />
      <Route path="/admin/contacts" component={AdminContacts} />
      <Route path="/admin/chatbot" component={AdminChatbot} />
      <Route path="/admin/services" component={AdminServices} />
      <Route path="/admin/portfolio" component={AdminPortfolio} />
      <Route path="/admin/testimonials" component={AdminTestimonials} />
      <Route path="/admin/analytics" component={AdminAnalytics} />
      <Route path="/admin/profile" component={AdminProfile} />
      <Route path="/admin/settings" component={AdminSettings} />
      
      {/* 404 fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [location] = useLocation();
  const isAdminPage = location.startsWith('/admin');

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <SmoothScrollProvider>
            <Toaster />
            <Router />
            {!isAdminPage && <ChatWidget />}
          </SmoothScrollProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
