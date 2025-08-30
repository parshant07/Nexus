import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Save, Settings, Globe, Mail, Database, Shield, Trash2, RefreshCw } from "lucide-react";

interface SiteSettings {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  contactEmail: string;
  supportEmail: string;
  socialMedia: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    facebook?: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  features: {
    chatWidget: boolean;
    analytics: boolean;
    contactForm: boolean;
    newsletter: boolean;
  };
  maintenance: {
    enabled: boolean;
    message: string;
  };
  smtp: {
    host: string;
    port: number;
    username: string;
    password: string;
    from: string;
  };
}

const settingsSchema = z.object({
  siteName: z.string().min(1, "Site name is required"),
  siteDescription: z.string().min(1, "Site description is required"),
  siteUrl: z.string().url("Invalid URL format"),
  contactEmail: z.string().email("Invalid email format"),
  supportEmail: z.string().email("Invalid email format"),
  linkedinUrl: z.string().optional(),
  twitterUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  facebookUrl: z.string().optional(),
  metaTitle: z.string().min(1, "Meta title is required"),
  metaDescription: z.string().min(1, "Meta description is required"),
  keywords: z.string().min(1, "Keywords are required"),
  chatWidget: z.boolean(),
  analytics: z.boolean(),
  contactForm: z.boolean(),
  newsletter: z.boolean(),
  maintenanceEnabled: z.boolean(),
  maintenanceMessage: z.string().optional(),
  smtpHost: z.string().optional(),
  smtpPort: z.number().optional(),
  smtpUsername: z.string().optional(),
  smtpPassword: z.string().optional(),
  smtpFrom: z.string().optional(),
});

type SettingsForm = z.infer<typeof settingsSchema>;

export function AdminSettings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const sessionId = localStorage.getItem("adminSessionId");

  const { data: settings, isLoading } = useQuery<SiteSettings>({
    queryKey: ["admin", "settings"],
    queryFn: async () => {
      const response = await fetch("/api/admin/settings", {
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to fetch settings");
      return response.json();
    },
    enabled: !!sessionId,
  });

  const form = useForm<SettingsForm>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      siteName: "",
      siteDescription: "",
      siteUrl: "",
      contactEmail: "",
      supportEmail: "",
      linkedinUrl: "",
      twitterUrl: "",
      githubUrl: "",
      facebookUrl: "",
      metaTitle: "",
      metaDescription: "",
      keywords: "",
      chatWidget: true,
      analytics: true,
      contactForm: true,
      newsletter: false,
      maintenanceEnabled: false,
      maintenanceMessage: "",
      smtpHost: "",
      smtpPort: 587,
      smtpUsername: "",
      smtpPassword: "",
      smtpFrom: "",
    },
  });

  // Update form when settings data is loaded
  if (settings && !form.getValues().siteName) {
    form.reset({
      siteName: settings.siteName,
      siteDescription: settings.siteDescription,
      siteUrl: settings.siteUrl,
      contactEmail: settings.contactEmail,
      supportEmail: settings.supportEmail,
      linkedinUrl: settings.socialMedia?.linkedin || "",
      twitterUrl: settings.socialMedia?.twitter || "",
      githubUrl: settings.socialMedia?.github || "",
      facebookUrl: settings.socialMedia?.facebook || "",
      metaTitle: settings.seo?.metaTitle || "",
      metaDescription: settings.seo?.metaDescription || "",
      keywords: settings.seo?.keywords?.join(", ") || "",
      chatWidget: settings.features?.chatWidget ?? true,
      analytics: settings.features?.analytics ?? true,
      contactForm: settings.features?.contactForm ?? true,
      newsletter: settings.features?.newsletter ?? false,
      maintenanceEnabled: settings.maintenance?.enabled ?? false,
      maintenanceMessage: settings.maintenance?.message || "",
      smtpHost: settings.smtp?.host || "",
      smtpPort: settings.smtp?.port || 587,
      smtpUsername: settings.smtp?.username || "",
      smtpPassword: settings.smtp?.password || "",
      smtpFrom: settings.smtp?.from || "",
    });
  }

  const updateSettingsMutation = useMutation({
    mutationFn: async (data: SettingsForm) => {
      const settingsData = {
        siteName: data.siteName,
        siteDescription: data.siteDescription,
        siteUrl: data.siteUrl,
        contactEmail: data.contactEmail,
        supportEmail: data.supportEmail,
        socialMedia: {
          linkedin: data.linkedinUrl,
          twitter: data.twitterUrl,
          github: data.githubUrl,
          facebook: data.facebookUrl,
        },
        seo: {
          metaTitle: data.metaTitle,
          metaDescription: data.metaDescription,
          keywords: data.keywords.split(',').map(k => k.trim()).filter(k => k),
        },
        features: {
          chatWidget: data.chatWidget,
          analytics: data.analytics,
          contactForm: data.contactForm,
          newsletter: data.newsletter,
        },
        maintenance: {
          enabled: data.maintenanceEnabled,
          message: data.maintenanceMessage,
        },
        smtp: {
          host: data.smtpHost,
          port: data.smtpPort,
          username: data.smtpUsername,
          password: data.smtpPassword,
          from: data.smtpFrom,
        },
      };

      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(settingsData),
      });
      if (!response.ok) throw new Error("Failed to update settings");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "settings"] });
      toast({ title: "Settings updated successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update settings", variant: "destructive" });
    },
  });

  const clearCacheMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/admin/cache/clear", {
        method: "POST",
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to clear cache");
      return response.json();
    },
    onSuccess: () => {
      toast({ title: "Cache cleared successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to clear cache", variant: "destructive" });
    },
  });

  const onSubmit = (data: SettingsForm) => {
    updateSettingsMutation.mutate(data);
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
        <div>
          <h1 className="text-3xl font-bold text-nexus-text">Site Settings</h1>
          <p className="text-nexus-text mt-2">
            Configure your website settings, features, and integrations.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* General Settings */}
            <Card className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader>
                <CardTitle className="text-nexus-text flex items-center space-x-2">
                  <Globe className="h-5 w-5 text-nexus-primary" />
                  <span>General Settings</span>
                </CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Basic site information and configuration.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="siteName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Site Name</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="siteUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Site URL</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="siteDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Site Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="contactEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Contact Email</FormLabel>
                        <FormControl>
                          <Input {...field} type="email" className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="supportEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Support Email</FormLabel>
                        <FormControl>
                          <Input {...field} type="email" className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            {/* SEO Settings */}
            <Card className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader>
                <CardTitle className="text-nexus-text">SEO Configuration</CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Search engine optimization settings for better visibility.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="metaTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Meta Title</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="metaDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Meta Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">SEO Keywords</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="keyword1, keyword2, keyword3" className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormDescription>
                        Separate keywords with commas
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader>
                <CardTitle className="text-nexus-text">Social Media Links</CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Configure your social media presence.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="linkedinUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">LinkedIn URL</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="twitterUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Twitter URL</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="githubUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">GitHub URL</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="facebookUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Facebook URL</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Feature Toggles */}
            <Card className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader>
                <CardTitle className="text-nexus-text">Feature Settings</CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Enable or disable website features.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="chatWidget"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border border-nexus-border p-3">
                        <div className="space-y-0.5">
                          <FormLabel className="text-nexus-text">Chat Widget</FormLabel>
                          <FormDescription>
                            Enable the customer chat widget
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="analytics"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border border-nexus-border p-3">
                        <div className="space-y-0.5">
                          <FormLabel className="text-nexus-text">Analytics</FormLabel>
                          <FormDescription>
                            Enable website analytics tracking
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contactForm"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border border-nexus-border p-3">
                        <div className="space-y-0.5">
                          <FormLabel className="text-nexus-text">Contact Form</FormLabel>
                          <FormDescription>
                            Enable the contact form submission
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="newsletter"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border border-nexus-border p-3">
                        <div className="space-y-0.5">
                          <FormLabel className="text-nexus-text">Newsletter</FormLabel>
                          <FormDescription>
                            Enable newsletter subscription
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Maintenance Mode */}
            <Card className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader>
                <CardTitle className="text-nexus-text flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-nexus-primary" />
                  <span>Maintenance Mode</span>
                </CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Enable maintenance mode to temporarily disable the website.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="maintenanceEnabled"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border border-nexus-border p-3">
                      <div className="space-y-0.5">
                        <FormLabel className="text-nexus-text">Enable Maintenance Mode</FormLabel>
                        <FormDescription>
                          Show maintenance page to visitors
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="maintenanceMessage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Maintenance Message</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* System Actions */}
            <Card className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader>
                <CardTitle className="text-nexus-text flex items-center space-x-2">
                  <Database className="h-5 w-5 text-nexus-primary" />
                  <span>System Actions</span>
                </CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Administrative actions for system maintenance.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => clearCacheMutation.mutate()}
                    disabled={clearCacheMutation.isPending}
                    className="flex items-center space-x-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>{clearCacheMutation.isPending ? "Clearing..." : "Clear Cache"}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={updateSettingsMutation.isPending}
                className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
              >
                <Save className="h-4 w-4 mr-2" />
                {updateSettingsMutation.isPending ? "Saving..." : "Save Settings"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </AdminLayout>
  );
}