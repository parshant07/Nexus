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
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-nexus-text">Dashboard</h1>
          <p className="text-nexus-text-secondary mt-2">
            Welcome back! Here's what's happening with your website.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-nexus-surface border-nexus-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-nexus-text-secondary">
                Page Views
              </CardTitle>
              <Eye className="h-4 w-4 text-nexus-text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-nexus-text">
                {analyticsLoading ? "..." : analytics?.summary.pageViews.toLocaleString() || "0"}
              </div>
              <p className="text-xs text-nexus-text-secondary">
                Total website visits
              </p>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-nexus-text-secondary">
                Unique Visitors
              </CardTitle>
              <Users className="h-4 w-4 text-nexus-text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-nexus-text">
                {analyticsLoading ? "..." : analytics?.summary.uniqueVisitors.toLocaleString() || "0"}
              </div>
              <p className="text-xs text-nexus-text-secondary">
                Individual website visitors
              </p>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-nexus-text-secondary">
                Contact Submissions
              </CardTitle>
              <MessageSquare className="h-4 w-4 text-nexus-text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-nexus-text">
                {analyticsLoading ? "..." : analytics?.summary.contactSubmissions.toLocaleString() || "0"}
              </div>
              <p className="text-xs text-nexus-text-secondary">
                Lead generation forms
              </p>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-nexus-text-secondary">
                Conversion Rate
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-nexus-text-secondary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-nexus-text">
                {analyticsLoading ? "..." : `${analytics?.summary.conversionRate || "0"}%`}
              </div>
              <p className="text-xs text-nexus-text-secondary">
                Visitors to leads ratio
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Contacts and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Contacts */}
          <Card className="bg-nexus-surface border-nexus-border">
            <CardHeader>
              <CardTitle className="text-nexus-text">Recent Contact Submissions</CardTitle>
              <CardDescription className="text-nexus-text-secondary">
                Latest leads from your contact form
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsLoading ? (
                  <div className="text-nexus-text-secondary">Loading...</div>
                ) : analytics?.recentContacts.length === 0 ? (
                  <div className="text-nexus-text-secondary">No recent contacts</div>
                ) : (
                  analytics?.recentContacts.map((contact) => (
                    <div
                      key={contact.id}
                      className="flex items-start justify-between p-3 bg-nexus-bg rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-sm font-medium text-nexus-text">
                            {contact.firstName} {contact.lastName}
                          </h4>
                          {getStatusBadge(contact.status)}
                        </div>
                        <div className="mt-1 space-y-1">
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
          <Card className="bg-nexus-surface border-nexus-border">
            <CardHeader>
              <CardTitle className="text-nexus-text">Recent Activity</CardTitle>
              <CardDescription className="text-nexus-text-secondary">
                Your latest actions in the admin panel
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {logsLoading ? (
                  <div className="text-nexus-text-secondary">Loading...</div>
                ) : activityLogs?.length === 0 ? (
                  <div className="text-nexus-text-secondary">No recent activity</div>
                ) : (
                  activityLogs?.slice(0, 8).map((log) => (
                    <div
                      key={log.id}
                      className="flex items-start space-x-3 p-3 bg-nexus-bg rounded-lg"
                    >
                      <div className="w-2 h-2 bg-nexus-primary rounded-full mt-2 flex-shrink-0"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-nexus-text">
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
          <Card className="bg-nexus-surface border-nexus-border">
            <CardHeader>
              <CardTitle className="text-nexus-text">Page Views Breakdown</CardTitle>
              <CardDescription className="text-nexus-text-secondary">
                Most visited pages on your website
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(analytics.pageStats)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 10)
                  .map(([page, views]) => (
                    <div key={page} className="flex items-center justify-between">
                      <span className="text-sm text-nexus-text">{page}</span>
                      <span className="text-sm font-medium text-nexus-text">
                        {views.toLocaleString()} views
                      </span>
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