import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, RefreshCw } from "lucide-react";

interface SiteContent {
  id: string;
  section: string;
  content: any;
  updatedAt: string;
  updatedBy: string | null;
}

// Schema for different content sections
const heroContentSchema = z.object({
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().min(1, "Subtitle is required"),
  backgroundImage: z.string().optional(),
});

const aboutContentSchema = z.object({
  heading: z.string().min(1, "Heading is required"),
  paragraph: z.string().min(1, "Paragraph is required"),
  image: z.string().optional(),
});

const contactInfoSchema = z.object({
  email: z.string().email("Invalid email"),
  phone: z.string().min(1, "Phone is required"),
  address: z.string().min(1, "Address is required"),
  socialMedia: z.object({
    linkedin: z.string().optional(),
    twitter: z.string().optional(),
    github: z.string().optional(),
    facebook: z.string().optional(),
  }).optional(),
});

type HeroContent = z.infer<typeof heroContentSchema>;
type AboutContent = z.infer<typeof aboutContentSchema>;
type ContactInfo = z.infer<typeof contactInfoSchema>;

export function AdminContent() {
  const [activeTab, setActiveTab] = useState("hero");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const sessionId = localStorage.getItem("adminSessionId");

  // Fetch all site content
  const { data: contentSections, isLoading } = useQuery<SiteContent[]>({
    queryKey: ["admin", "content"],
    queryFn: async () => {
      const response = await fetch("/api/admin/content", {
        headers: {
          "Authorization": `Bearer ${sessionId}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch content");
      return response.json();
    },
    enabled: !!sessionId,
  });

  // Update content mutation
  const updateContentMutation = useMutation({
    mutationFn: async ({ section, content }: { section: string; content: any }) => {
      const response = await fetch(`/api/admin/content/${section}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify({ content }),
      });
      if (!response.ok) throw new Error("Failed to update content");
      return response.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin", "content"] });
      toast({
        title: "Content updated",
        description: `${variables.section} section has been updated successfully.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description: error.message || "Failed to update content",
        variant: "destructive",
      });
    },
  });

  // Get content for specific section
  const getContentBySection = (section: string) => {
    return contentSections?.find(c => c.section === section)?.content || {};
  };

  // Hero section form
  const heroForm = useForm<HeroContent>({
    resolver: zodResolver(heroContentSchema),
    defaultValues: {
      title: "",
      subtitle: "",
      backgroundImage: "",
    },
  });

  // About section form
  const aboutForm = useForm<AboutContent>({
    resolver: zodResolver(aboutContentSchema),
    defaultValues: {
      heading: "",
      paragraph: "",
      image: "",
    },
  });

  // Contact info form
  const contactForm = useForm<ContactInfo>({
    resolver: zodResolver(contactInfoSchema),
    defaultValues: {
      email: "",
      phone: "",
      address: "",
      socialMedia: {
        linkedin: "",
        twitter: "",
        github: "",
        facebook: "",
      },
    },
  });

  // Load form data when content is fetched
  useEffect(() => {
    if (contentSections) {
      const heroContent = getContentBySection("hero");
      if (heroContent && Object.keys(heroContent).length > 0) {
        heroForm.reset(heroContent);
      } else {
        heroForm.reset({
          title: "Next-Gen Software Solutions",
          subtitle: "Transforming Ideas into Digital Reality with AI-Powered Innovation",
          backgroundImage: "",
        });
      }

      const aboutContent = getContentBySection("about");
      if (aboutContent && Object.keys(aboutContent).length > 0) {
        aboutForm.reset(aboutContent);
      } else {
        aboutForm.reset({
          heading: "About Nexus App Developers",
          paragraph: "We are a cutting-edge software development company specializing in AI-powered solutions, mobile applications, and web development. Our mission is to transform your ideas into digital reality.",
          image: "",
        });
      }

      const contactInfo = getContentBySection("contact_info");
      if (contactInfo && Object.keys(contactInfo).length > 0) {
        contactForm.reset(contactInfo);
      } else {
        contactForm.reset({
          email: "contact@nexusappdev.com",
          phone: "+1 (555) 123-4567",
          address: "123 Tech Street, San Francisco, CA 94105",
          socialMedia: {
            linkedin: "https://linkedin.com/company/nexus-app-developers",
            twitter: "https://twitter.com/nexusappdev",
            github: "https://github.com/nexusappdev",
            facebook: "",
          },
        });
      }
    }
  }, [contentSections]);

  const onSubmitHero = (values: HeroContent) => {
    updateContentMutation.mutate({ section: "hero", content: values });
  };

  const onSubmitAbout = (values: AboutContent) => {
    updateContentMutation.mutate({ section: "about", content: values });
  };

  const onSubmitContact = (values: ContactInfo) => {
    updateContentMutation.mutate({ section: "contact_info", content: values });
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="h-8 w-8 animate-spin text-nexus-text-secondary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-nexus-text">Content Management</h1>
          <p className="text-nexus-text mt-2">
            Edit your website content sections. Changes will be reflected immediately on the live site.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-nexus-surface">
            <TabsTrigger value="hero" className="data-[state=active]:bg-nexus-primary data-[state=active]:text-white">
              Hero Section
            </TabsTrigger>
            <TabsTrigger value="about" className="data-[state=active]:bg-nexus-primary data-[state=active]:text-white">
              About Section
            </TabsTrigger>
            <TabsTrigger value="contact" className="data-[state=active]:bg-nexus-primary data-[state=active]:text-white">
              Contact Info
            </TabsTrigger>
            <TabsTrigger value="other" className="data-[state=active]:bg-nexus-primary data-[state=active]:text-white">
              Other Sections
            </TabsTrigger>
          </TabsList>

          {/* Hero Section */}
          <TabsContent value="hero" className="space-y-6">
            <Card className="bg-nexus-surface border-nexus-border">
              <CardHeader>
                <CardTitle className="text-nexus-text">Hero Section</CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Edit the main banner content on your homepage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...heroForm}>
                  <form onSubmit={heroForm.handleSubmit(onSubmitHero)} className="space-y-6">
                    <FormField
                      control={heroForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-nexus-text">Main Title</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Next-Gen Software Solutions"
                              className="bg-nexus-bg border-nexus-border text-nexus-text"
                              data-testid="input-hero-title"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={heroForm.control}
                      name="subtitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-nexus-text">Subtitle</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              placeholder="Transforming Ideas into Digital Reality with AI-Powered Innovation"
                              className="bg-nexus-bg border-nexus-border text-nexus-text min-h-[100px]"
                              data-testid="input-hero-subtitle"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={heroForm.control}
                      name="backgroundImage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-nexus-text">Background Image URL</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="/hero-bg.jpg"
                              className="bg-nexus-bg border-nexus-border text-nexus-text"
                              data-testid="input-hero-bg"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      disabled={updateContentMutation.isPending}
                      className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
                      data-testid="button-save-hero"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {updateContentMutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* About Section */}
          <TabsContent value="about" className="space-y-6">
            <Card className="bg-nexus-surface border-nexus-border">
              <CardHeader>
                <CardTitle className="text-nexus-text">About Section</CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Edit your company's about section content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...aboutForm}>
                  <form onSubmit={aboutForm.handleSubmit(onSubmitAbout)} className="space-y-6">
                    <FormField
                      control={aboutForm.control}
                      name="heading"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-nexus-text">Section Heading</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="About Nexus App Developers"
                              className="bg-nexus-bg border-nexus-border text-nexus-text"
                              data-testid="input-about-heading"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={aboutForm.control}
                      name="paragraph"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-nexus-text">Content Paragraph</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              placeholder="We are a cutting-edge software development company..."
                              className="bg-nexus-bg border-nexus-border text-nexus-text min-h-[150px]"
                              data-testid="input-about-content"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={aboutForm.control}
                      name="image"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-nexus-text">Image URL</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="/about-image.jpg"
                              className="bg-nexus-bg border-nexus-border text-nexus-text"
                              data-testid="input-about-image"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      disabled={updateContentMutation.isPending}
                      className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
                      data-testid="button-save-about"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {updateContentMutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contact Info */}
          <TabsContent value="contact" className="space-y-6">
            <Card className="bg-nexus-surface border-nexus-border">
              <CardHeader>
                <CardTitle className="text-nexus-text">Contact Information</CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  Update your business contact details and social media links
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...contactForm}>
                  <form onSubmit={contactForm.handleSubmit(onSubmitContact)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={contactForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-nexus-text">Email Address</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="email"
                                placeholder="contact@nexusappdev.com"
                                className="bg-nexus-bg border-nexus-border text-nexus-text"
                                data-testid="input-contact-email"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={contactForm.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-nexus-text">Phone Number</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="+1 (555) 123-4567"
                                className="bg-nexus-bg border-nexus-border text-nexus-text"
                                data-testid="input-contact-phone"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={contactForm.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-nexus-text">Business Address</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              placeholder="123 Innovation Drive, Tech Valley, CA 94000"
                              className="bg-nexus-bg border-nexus-border text-nexus-text"
                              data-testid="input-contact-address"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium text-nexus-text">Social Media Links</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={contactForm.control}
                          name="socialMedia.linkedin"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-nexus-text">LinkedIn</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="https://linkedin.com/company/nexus-app-dev"
                                  className="bg-nexus-bg border-nexus-border text-nexus-text"
                                  data-testid="input-linkedin"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={contactForm.control}
                          name="socialMedia.twitter"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-nexus-text">Twitter</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="https://twitter.com/nexusappdev"
                                  className="bg-nexus-bg border-nexus-border text-nexus-text"
                                  data-testid="input-twitter"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={contactForm.control}
                          name="socialMedia.github"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-nexus-text">GitHub</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="https://github.com/nexusappdev"
                                  className="bg-nexus-bg border-nexus-border text-nexus-text"
                                  data-testid="input-github"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={contactForm.control}
                          name="socialMedia.facebook"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-nexus-text">Facebook</FormLabel>
                              <FormControl>
                                <Input
                                  {...field}
                                  placeholder="https://facebook.com/nexusappdev"
                                  className="bg-nexus-bg border-nexus-border text-nexus-text"
                                  data-testid="input-facebook"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                    
                    <Button
                      type="submit"
                      disabled={updateContentMutation.isPending}
                      className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
                      data-testid="button-save-contact"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {updateContentMutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Other Sections */}
          <TabsContent value="other" className="space-y-6">
            <Card className="bg-nexus-surface border-nexus-border">
              <CardHeader>
                <CardTitle className="text-nexus-text">All Content Sections</CardTitle>
                <CardDescription className="text-nexus-text-secondary">
                  View and manage all content sections
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contentSections?.map((section) => (
                    <div
                      key={section.id}
                      className="p-4 bg-nexus-bg rounded-lg border border-nexus-border"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium text-nexus-text capitalize">
                          {section.section.replace("_", " ")}
                        </h3>
                        <span className="text-xs text-nexus-text-secondary">
                          Last updated: {new Date(section.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <pre className="text-xs text-nexus-text-secondary bg-nexus-surface p-2 rounded overflow-x-auto">
                        {JSON.stringify(section.content, null, 2)}
                      </pre>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}