import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Users, 
  Settings, 
  Menu,
  X,
  LogOut,
  User,
  BarChart3,
  Bot,
  Briefcase,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AdminUser {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AdminLayoutProps {
  children: React.ReactNode;
}

const sidebarItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/content", icon: FileText, label: "Content" },
  { href: "/admin/services", icon: Briefcase, label: "Services" },
  { href: "/admin/portfolio", icon: BarChart3, label: "Portfolio" },
  { href: "/admin/testimonials", icon: Star, label: "Testimonials" },
  { href: "/admin/contacts", icon: MessageSquare, label: "Contacts" },
  { href: "/admin/chatbot", icon: Bot, label: "Chatbot" },
  { href: "/admin/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/admin/profile", icon: User, label: "Profile" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
];

export function AdminLayout({ children }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Check authentication
  const { data: user, isLoading } = useQuery<AdminUser>({
    queryKey: ["admin", "user"],
    queryFn: async () => {
      const sessionId = localStorage.getItem("adminSessionId");
      if (!sessionId) {
        throw new Error("No session");
      }
      
      const response = await fetch("/api/admin/profile", {
        headers: {
          "Authorization": `Bearer ${sessionId}`,
        },
      });
      
      if (!response.ok) {
        throw new Error("Session expired");
      }
      
      return response.json();
    },
    retry: false,
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      const sessionId = localStorage.getItem("adminSessionId");
      if (sessionId) {
        await apiRequest("/api/admin/logout", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${sessionId}`,
          },
        });
      }
    },
    onSettled: () => {
      localStorage.removeItem("adminSessionId");
      localStorage.removeItem("adminUser");
      queryClient.clear();
      setLocation("/admin/login");
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
    },
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/admin/login");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-nexus-bg flex items-center justify-center">
        <div className="text-nexus-text">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect to login
  }

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-nexus-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-nexus-surface border-r border-nexus-border transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 md:static md:inset-0`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-nexus-border">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-nexus-primary to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-sm font-bold text-white">N</span>
            </div>
            <h1 className="text-lg font-bold text-nexus-text">Admin Panel</h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-nexus-text"
            onClick={() => setSidebarOpen(false)}
            data-testid="button-close-sidebar"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="mt-4 px-2">
          {sidebarItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-nexus-primary text-white'
                      : 'text-nexus-text-secondary hover:bg-nexus-bg hover:text-nexus-text'
                  }`}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </a>
              </Link>
            );
          })}
        </nav>

        {/* User info and logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-nexus-border">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-nexus-primary rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">
                {user.firstName?.[0] || user.username[0].toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-nexus-text truncate">
                {user.firstName ? `${user.firstName} ${user.lastName}` : user.username}
              </p>
              <p className="text-xs text-nexus-text-secondary truncate">
                {user.email || 'admin@nexusappdev.com'}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full text-nexus-text border-nexus-border hover:bg-nexus-bg"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            {logoutMutation.isPending ? "Logging out..." : "Logout"}
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="md:ml-64">
        {/* Top bar */}
        <div className="h-16 bg-nexus-surface border-b border-nexus-border flex items-center justify-between px-4">
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-nexus-text"
            onClick={() => setSidebarOpen(true)}
            data-testid="button-open-sidebar"
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-nexus-text capitalize">
              {location.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
            </h2>
          </div>
          
          <div className="flex items-center space-x-2">
            <Link href="/" target="_blank">
              <Button variant="outline" size="sm" className="text-nexus-text border-nexus-border">
                View Site
              </Button>
            </Link>
          </div>
        </div>

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}