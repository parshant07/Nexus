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
  Star,
  Eye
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

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location]);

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
        await fetch("/api/admin/logout", {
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
    <div className="min-h-screen bg-nexus-bg lg:flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-60 bg-nexus-surface border-r border-nexus-border shadow-xl transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 lg:relative lg:flex lg:flex-col`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-nexus-border bg-gradient-to-r from-nexus-surface to-nexus-bg">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-nexus-primary via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-base font-bold text-white">N</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-nexus-text">Nexus Admin</h1>
              <p className="text-xs text-nexus-text-secondary">Management Portal</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-nexus-text hover:bg-nexus-bg"
            onClick={() => setSidebarOpen(false)}
            data-testid="button-close-sidebar"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="mt-6 px-4 space-y-3 flex-1 pb-48">
          {sidebarItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group border ${
                    isActive
                      ? 'bg-gradient-to-r from-nexus-primary to-blue-500 text-white shadow-lg border-nexus-primary'
                      : 'text-nexus-text bg-nexus-bg/50 border-nexus-border/50 hover:bg-nexus-surface hover:text-nexus-text hover:border-nexus-primary/30 hover:shadow-md'
                  }`}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <item.icon className={`h-5 w-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-nexus-text group-hover:text-nexus-primary'}`} />
                  <span className="font-medium flex-1">{item.label}</span>
                  {isActive && (
                    <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                  )}
                </a>
              </Link>
            );
          })}
        </nav>

        {/* User info and logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-nexus-border bg-nexus-surface">
          <div className="bg-nexus-bg rounded-xl p-4 shadow-lg border border-nexus-border">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-nexus-primary to-blue-500 rounded-full flex items-center justify-center shadow-md">
                <span className="text-sm font-bold text-white">
                  {user.firstName?.[0] || user.username[0].toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-nexus-text">
                  {user.firstName ? `${user.firstName} ${user.lastName}` : user.username}
                </p>
                <p className="text-xs text-nexus-text font-medium">
                  {user.email || 'admin@nexusappdev.com'}
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              size="sm"
              className="w-full bg-red-500 hover:bg-red-600 text-white border-0 font-medium"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 mr-2" />
              {logoutMutation.isPending ? "Logging out..." : "Logout"}
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen lg:min-h-0">
        {/* Top bar */}
        <div className="h-16 bg-nexus-surface border-b border-nexus-border flex items-center justify-between px-4 lg:px-6 shadow-sm">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-nexus-text hover:bg-nexus-bg"
              onClick={() => setSidebarOpen(true)}
              data-testid="button-open-sidebar"
            >
              <Menu className="h-5 w-5" />
            </Button>
            
            <div>
              <h2 className="text-xl font-bold text-nexus-text capitalize">
                {location.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
              </h2>
              <p className="text-sm text-nexus-text hidden sm:block">
                Manage your website content and settings
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Link href="/" target="_blank">
              <Button variant="outline" size="sm" className="text-nexus-text border-nexus-border hover:bg-nexus-bg hidden sm:flex">
                <Eye className="h-4 w-4 mr-2" />
                View Site
              </Button>
            </Link>
            <Link href="/" target="_blank">
              <Button variant="outline" size="sm" className="text-nexus-text border-nexus-border hover:bg-nexus-bg sm:hidden">
                <Eye className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-nexus-bg overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}