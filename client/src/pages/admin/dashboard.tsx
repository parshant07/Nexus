import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdminLayout } from "@/components/admin/admin-layout";
import { 
  Eye, 
  Users, 
  MessageSquare, 
  TrendingUp,
  Calendar,
  Mail,
  Phone,
  Building
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface AnalyticsData {
  summary: {
    pageViews: number;
    uniqueVisitors: number;
    contactSubmissions: number;
    conversionRate: string;
  };
  pageStats: Record<string, number>;
  recentContacts: Array<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    service: string;
    createdAt: string;
    status: string;
  }>;
  analytics: Array<{
    id: string;
    page: string;
    timestamp: string;
  }>;
}

interface ActivityLog {
  id: string;
  action: string;
  details: any;
  timestamp: string;
}

export function AdminDashboard() {
  const sessionId = localStorage.getItem("adminSessionId");

  const { data: analytics, isLoading: analyticsLoading } = useQuery<AnalyticsData>({
    queryKey: ["admin", "analytics"],
    queryFn: async () => {
      const response = await fetch("/api/admin/analytics", {
        headers: {
          "Authorization": `Bearer ${sessionId}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch analytics");
      return response.json();
    },
    enabled: !!sessionId,
    refetchOnMount: true,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const { data: activityLogs, isLoading: logsLoading } = useQuery<ActivityLog[]>({
    queryKey: ["admin", "activity-logs"],
    queryFn: async () => {
      const response = await fetch("/api/admin/activity-logs", {
        headers: {
          "Authorization": `Bearer ${sessionId}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch activity logs");
      return response.json();
    },
    enabled: !!sessionId,
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      new: "destructive",
      in_progress: "default",
      completed: "secondary",
      replied: "secondary",
    } as const;

    return (
      <Badge variant={variants[status as keyof typeof variants] || "default"}>
        {status.replace("_", " ").toUpperCase()}
      </Badge>
    );
  };

  const getActionLabel = (action: string) => {
    const labels = {
      login: "Logged in",
      logout: "Logged out",
      profile_update: "Updated profile",
      content_update: "Updated content",
      service_create: "Created service",
      service_update: "Updated service",
      service_delete: "Deleted service",
      portfolio_create: "Created portfolio item",
      portfolio_update: "Updated portfolio item",
      portfolio_delete: "Deleted portfolio item",
      testimonial_create: "Created testimonial",
      testimonial_update: "Updated testimonial",
      testimonial_delete: "Deleted testimonial",
      contact_status_update: "Updated contact status",
      faq_create: "Created FAQ",
      faq_update: "Updated FAQ",
      faq_delete: "Deleted FAQ",
    };
    
    return labels[action as keyof typeof labels] || action;
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-nexus-surface to-nexus-bg rounded-2xl p-6 border border-nexus-border shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-nexus-text mb-2">Dashboard Overview</h1>
              <p className="text-nexus-text">
                Welcome back! Here's what's happening with your website.
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <div className="text-sm text-nexus-text-secondary">
                Last updated: {new Date().toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          <Card className="bg-nexus-surface border-nexus-border shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-102">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-nexus-text">
                Page Views
              </CardTitle>
              <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-nexus-text mb-2">
                {analyticsLoading ? (
                  <div className="animate-pulse bg-nexus-bg h-10 w-20 rounded"></div>
                ) : (
                  analytics?.summary.pageViews.toLocaleString() || "0"
                )}
              </div>
              <p className="text-sm font-medium text-nexus-text opacity-80">
                Total website visits
              </p>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-102">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-nexus-text">
                Unique Visitors
              </CardTitle>
              <div className="p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-nexus-text mb-2">
                {analyticsLoading ? (
                  <div className="animate-pulse bg-nexus-bg h-10 w-20 rounded"></div>
                ) : (
                  analytics?.summary.uniqueVisitors.toLocaleString() || "0"
                )}
              </div>
              <p className="text-sm font-medium text-nexus-text opacity-80">
                Individual website visitors
              </p>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-102">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-nexus-text">
                Contact Submissions
              </CardTitle>
              <div className="p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                <MessageSquare className="h-6 w-6 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-nexus-text mb-2">
                {analyticsLoading ? (
                  <div className="animate-pulse bg-nexus-bg h-10 w-20 rounded"></div>
                ) : (
                  analytics?.summary.contactSubmissions.toLocaleString() || "0"
                )}
              </div>
              <p className="text-sm font-medium text-nexus-text opacity-80">
                Lead generation forms
              </p>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-102">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-nexus-text">
                Conversion Rate
              </CardTitle>
              <div className="p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-nexus-text mb-2">
                {analyticsLoading ? (
                  <div className="animate-pulse bg-nexus-bg h-10 w-20 rounded"></div>
                ) : (
                  `${analytics?.summary.conversionRate || "0"}%`
                )}
              </div>
              <p className="text-sm font-medium text-nexus-text opacity-80">
                Visitors to leads ratio
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Contacts and Activity */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Recent Contacts */}
          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-nexus-text flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5 text-nexus-primary" />
                    <span>Recent Contact Submissions</span>
                  </CardTitle>
                  <CardDescription className="text-nexus-text font-medium mt-1">
                    Latest leads from your contact form
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {analytics?.recentContacts.length || 0} contacts
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center space-x-3 p-4 bg-nexus-bg rounded-lg animate-pulse">
                        <div className="w-10 h-10 bg-nexus-surface rounded-full"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-nexus-surface rounded w-1/3"></div>
                          <div className="h-3 bg-nexus-surface rounded w-1/2"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : !analytics?.recentContacts || analytics.recentContacts.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="h-8 w-8 text-nexus-text-secondary mx-auto mb-2" />
                    <p className="text-nexus-text-secondary">No contacts yet</p>
                    <p className="text-xs text-nexus-text-secondary mt-1">Contact submissions will appear here</p>
                  </div>
                ) : (
                  analytics.recentContacts.slice(0, 5).map((contact) => (
                    <div
                      key={contact.id}
                      className="flex items-start space-x-3 p-4 bg-nexus-bg rounded-lg hover:bg-nexus-surface transition-colors border border-nexus-border/30"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-nexus-primary/20 to-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Users className="h-5 w-5 text-nexus-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-medium text-nexus-text">
                            {contact.firstName} {contact.lastName}
                          </h4>
                          {getStatusBadge(contact.status)}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2 text-xs text-nexus-text-secondary">
                            <Mail className="h-3 w-3" />
                            <span>{contact.email}</span>
                          </div>
                          {contact.company && (
                            <div className="flex items-center space-x-2 text-xs text-nexus-text-secondary">
                              <Building className="h-3 w-3" />
                              <span>{contact.company}</span>
                            </div>
                          )}
                          <div className="flex items-center space-x-2 text-xs text-nexus-text-secondary">
                            <Calendar className="h-3 w-3" />
                            <span>
                              {formatDistanceToNow(new Date(contact.createdAt), { addSuffix: true })}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-nexus-text flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-nexus-primary" />
                    <span>Recent Activity</span>
                  </CardTitle>
                  <CardDescription className="text-nexus-text font-medium mt-1">
                    Your latest actions in the admin panel
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {activityLogs?.length || 0} actions
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {logsLoading ? (
                  <div className="flex items-center space-x-3">
                    <div className="animate-pulse bg-nexus-bg h-4 w-4 rounded-full"></div>
                    <div className="animate-pulse bg-nexus-bg h-4 w-32 rounded"></div>
                  </div>
                ) : activityLogs?.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-8 w-8 text-nexus-text-secondary mx-auto mb-2" />
                    <p className="text-nexus-text-secondary">No recent activity</p>
                  </div>
                ) : (
                  activityLogs?.slice(0, 8).map((log, index) => (
                    <div
                      key={log.id}
                      className="flex items-start space-x-3 p-3 bg-nexus-bg rounded-lg hover:bg-nexus-surface transition-colors"
                    >
                      <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${
                        index === 0 ? 'bg-green-500' : 'bg-nexus-primary'
                      }`}></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-nexus-text truncate">
                          {getActionLabel(log.action)}
                        </p>
                        <p className="text-xs text-nexus-text-secondary">
                          {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Page Views Breakdown */}
        {analytics?.pageStats && Object.keys(analytics.pageStats).length > 0 && (
          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-nexus-text flex items-center space-x-2">
                <Eye className="h-5 w-5 text-nexus-primary" />
                <span>Page Views Breakdown</span>
              </CardTitle>
              <CardDescription className="text-nexus-text-secondary">
                Most visited pages on your website
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(analytics.pageStats)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 10)
                  .map(([page, views], index) => (
                    <div key={page} className="flex items-center justify-between p-3 bg-nexus-bg rounded-lg hover:bg-nexus-surface transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                          index === 0 ? 'bg-yellow-500' : 
                          index === 1 ? 'bg-gray-400' : 
                          index === 2 ? 'bg-orange-500' : 'bg-nexus-primary'
                        }`}>
                          {index + 1}
                        </div>
                        <span className="text-sm text-nexus-text font-medium">{page === '/' ? 'Home' : page}</span>
                      </div>
                      <Badge variant="outline">
                        {views.toLocaleString()} views
                      </Badge>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}