import { useQuery } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, TrendingUp, TrendingDown, Users, Eye, MessageSquare, Globe, RefreshCw } from "lucide-react";
import { useState } from "react";

interface Analytics {
  summary: {
    pageViews: number;
    uniqueVisitors: number;
    contactSubmissions: number;
    conversionRate: number;
    bounceRate: number;
    avgSessionDuration: string;
  };
  trends: {
    pageViewsChange: number;
    visitorsChange: number;
    submissionsChange: number;
  };
  topPages: Array<{
    path: string;
    views: number;
    percentage: number;
  }>;
  trafficSources: Array<{
    source: string;
    visitors: number;
    percentage: number;
  }>;
  deviceStats: {
    desktop: number;
    mobile: number;
    tablet: number;
  };
  geographyStats: Array<{
    country: string;
    visitors: number;
    percentage: number;
  }>;
  recentActivity: Array<{
    timestamp: string;
    event: string;
    details: string;
  }>;
}

export function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState("7d");
  const sessionId = localStorage.getItem("adminSessionId");

  const { data: analytics, isLoading, refetch } = useQuery<Analytics>({
    queryKey: ["admin", "analytics", timeRange],
    queryFn: async () => {
      const response = await fetch(`/api/admin/analytics?range=${timeRange}`, {
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to fetch analytics");
      return response.json();
    },
    enabled: !!sessionId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <div className="h-4 w-4 bg-gray-400 rounded-full" />;
  };

  const getTrendColor = (change: number) => {
    if (change > 0) return "text-green-500";
    if (change < 0) return "text-red-500";
    return "text-nexus-text";
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="h-8 w-8 animate-spin text-nexus-text" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-nexus-text">Website Analytics</h1>
            <p className="text-nexus-text mt-2">
              Track your website performance and user engagement metrics.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="flex items-center space-x-2"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-nexus-text">Page Views</CardTitle>
              <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-nexus-text mb-2">
                {analytics?.summary.pageViews.toLocaleString() || "0"}
              </div>
              <div className="flex items-center space-x-2">
                {getTrendIcon(analytics?.trends.pageViewsChange || 0)}
                <span className={`text-sm font-medium ${getTrendColor(analytics?.trends.pageViewsChange || 0)}`}>
                  {analytics?.trends.pageViewsChange || 0}% vs previous period
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-nexus-text">Unique Visitors</CardTitle>
              <div className="p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <Users className="h-6 w-6 text-green-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-nexus-text mb-2">
                {analytics?.summary.uniqueVisitors.toLocaleString() || "0"}
              </div>
              <div className="flex items-center space-x-2">
                {getTrendIcon(analytics?.trends.visitorsChange || 0)}
                <span className={`text-sm font-medium ${getTrendColor(analytics?.trends.visitorsChange || 0)}`}>
                  {analytics?.trends.visitorsChange || 0}% vs previous period
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-nexus-text">Contact Submissions</CardTitle>
              <div className="p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                <MessageSquare className="h-6 w-6 text-purple-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-nexus-text mb-2">
                {analytics?.summary.contactSubmissions.toLocaleString() || "0"}
              </div>
              <div className="flex items-center space-x-2">
                {getTrendIcon(analytics?.trends.submissionsChange || 0)}
                <span className={`text-sm font-medium ${getTrendColor(analytics?.trends.submissionsChange || 0)}`}>
                  {analytics?.trends.submissionsChange || 0}% vs previous period
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-semibold text-nexus-text">Conversion Rate</CardTitle>
              <div className="p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-4xl font-bold text-nexus-text mb-2">
                {analytics?.summary.conversionRate || "0"}%
              </div>
              <p className="text-sm font-medium text-nexus-text opacity-80">
                Visitors to leads ratio
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-nexus-text">Session Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-nexus-text">Bounce Rate</span>
                <Badge variant="secondary">{analytics?.summary.bounceRate || 0}%</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-nexus-text">Avg Session Duration</span>
                <Badge variant="secondary">{analytics?.summary.avgSessionDuration || "0m"}</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-nexus-text">Device Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-nexus-text">Desktop</span>
                <Badge variant="secondary">{analytics?.deviceStats.desktop || 0}%</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-nexus-text">Mobile</span>
                <Badge variant="secondary">{analytics?.deviceStats.mobile || 0}%</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-nexus-text">Tablet</span>
                <Badge variant="secondary">{analytics?.deviceStats.tablet || 0}%</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Pages and Traffic Sources */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-nexus-text flex items-center space-x-2">
                <Globe className="h-5 w-5 text-nexus-primary" />
                <span>Top Pages</span>
              </CardTitle>
              <CardDescription className="text-nexus-text opacity-80">
                Most visited pages on your website
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analytics?.topPages?.map((page, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-nexus-bg rounded-lg">
                    <div>
                      <p className="font-medium text-nexus-text">{page.path}</p>
                      <p className="text-sm text-nexus-text opacity-80">{page.views} views</p>
                    </div>
                    <Badge variant="secondary">{page.percentage}%</Badge>
                  </div>
                )) || (
                  <div className="text-center py-8">
                    <Globe className="h-8 w-8 text-nexus-text opacity-50 mx-auto mb-2" />
                    <p className="text-nexus-text opacity-80">No page data available</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-nexus-surface border-nexus-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-nexus-text flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-nexus-primary" />
                <span>Traffic Sources</span>
              </CardTitle>
              <CardDescription className="text-nexus-text opacity-80">
                Where your visitors are coming from
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analytics?.trafficSources?.map((source, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-nexus-bg rounded-lg">
                    <div>
                      <p className="font-medium text-nexus-text capitalize">{source.source}</p>
                      <p className="text-sm text-nexus-text opacity-80">{source.visitors} visitors</p>
                    </div>
                    <Badge variant="secondary">{source.percentage}%</Badge>
                  </div>
                )) || (
                  <div className="text-center py-8">
                    <TrendingUp className="h-8 w-8 text-nexus-text opacity-50 mx-auto mb-2" />
                    <p className="text-nexus-text opacity-80">No traffic source data available</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="bg-nexus-surface border-nexus-border shadow-lg">
          <CardHeader>
            <CardTitle className="text-nexus-text flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-nexus-primary" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription className="text-nexus-text opacity-80">
              Latest website events and interactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics?.recentActivity?.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-nexus-bg rounded-lg">
                  <div className="w-2 h-2 bg-nexus-primary rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="font-medium text-nexus-text">{activity.event}</p>
                    <p className="text-sm text-nexus-text opacity-80">{activity.details}</p>
                    <p className="text-xs text-nexus-text opacity-60 mt-1">
                      {new Date(activity.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
              )) || (
                <div className="text-center py-8">
                  <Calendar className="h-8 w-8 text-nexus-text opacity-50 mx-auto mb-2" />
                  <p className="text-nexus-text opacity-80">No recent activity data available</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}