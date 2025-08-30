import { useState } from "react";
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
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Save, X, ExternalLink } from "lucide-react";

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: string;
  image?: string;
  demoUrl?: string;
  codeUrl?: string;
  client: string;
  completedDate: string;
  duration: string;
  teamSize: number;
  results: Array<{
    metric: string;
    value: string;
  }>;
  testimonial?: {
    text: string;
    author: string;
    role: string;
    company: string;
  };
  order: number;
}

const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  longDescription: z.string().min(1, "Long description is required"),
  technologies: z.string().min(1, "Technologies are required"),
  category: z.string().min(1, "Category is required"),
  client: z.string().min(1, "Client name is required"),
  completedDate: z.string().min(1, "Completion date is required"),
  duration: z.string().min(1, "Duration is required"),
  teamSize: z.number().min(1, "Team size must be at least 1"),
  image: z.string().optional(),
  demoUrl: z.string().optional(),
  codeUrl: z.string().optional(),
  results: z.string().min(1, "Results are required"),
  testimonialText: z.string().optional(),
  testimonialAuthor: z.string().optional(),
  testimonialRole: z.string().optional(),
  testimonialCompany: z.string().optional(),
  order: z.number().min(0, "Order must be non-negative"),
});

type ProjectForm = z.infer<typeof projectSchema>;

export function AdminPortfolio() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const sessionId = localStorage.getItem("adminSessionId");

  const { data: projects, isLoading } = useQuery<PortfolioProject[]>({
    queryKey: ["admin", "portfolio"],
    queryFn: async () => {
      const response = await fetch("/api/admin/portfolio", {
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to fetch projects");
      return response.json();
    },
    enabled: !!sessionId,
  });

  const form = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      description: "",
      longDescription: "",
      technologies: "",
      category: "",
      client: "",
      completedDate: "",
      duration: "",
      teamSize: 1,
      image: "",
      demoUrl: "",
      codeUrl: "",
      results: "",
      testimonialText: "",
      testimonialAuthor: "",
      testimonialRole: "",
      testimonialCompany: "",
      order: 0,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: ProjectForm) => {
      const projectData = {
        ...data,
        technologies: data.technologies.split(',').map(t => t.trim()),
        results: data.results.split('\n').map(line => {
          const [metric, value] = line.split(':').map(s => s.trim());
          return { metric, value };
        }).filter(r => r.metric && r.value),
        testimonial: data.testimonialText ? {
          text: data.testimonialText,
          author: data.testimonialAuthor || "",
          role: data.testimonialRole || "",
          company: data.testimonialCompany || "",
        } : undefined,
      };
      
      const response = await fetch("/api/admin/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(projectData),
      });
      if (!response.ok) throw new Error("Failed to create project");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "portfolio"] });
      toast({ title: "Project created successfully" });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create project", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: ProjectForm) => {
      if (!editingProject) return;
      const projectData = {
        ...data,
        technologies: data.technologies.split(',').map(t => t.trim()),
        results: data.results.split('\n').map(line => {
          const [metric, value] = line.split(':').map(s => s.trim());
          return { metric, value };
        }).filter(r => r.metric && r.value),
        testimonial: data.testimonialText ? {
          text: data.testimonialText,
          author: data.testimonialAuthor || "",
          role: data.testimonialRole || "",
          company: data.testimonialCompany || "",
        } : undefined,
      };
      
      const response = await fetch(`/api/admin/portfolio/${editingProject.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(projectData),
      });
      if (!response.ok) throw new Error("Failed to update project");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "portfolio"] });
      toast({ title: "Project updated successfully" });
      setIsDialogOpen(false);
      setEditingProject(null);
      form.reset();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/portfolio/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to delete project");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "portfolio"] });
      toast({ title: "Project deleted successfully" });
    },
  });

  const handleEdit = (project: PortfolioProject) => {
    setEditingProject(project);
    form.reset({
      title: project.title,
      description: project.description,
      longDescription: project.longDescription,
      technologies: project.technologies.join(', '),
      category: project.category,
      client: project.client,
      completedDate: project.completedDate,
      duration: project.duration,
      teamSize: project.teamSize,
      image: project.image || "",
      demoUrl: project.demoUrl || "",
      codeUrl: project.codeUrl || "",
      results: project.results.map(r => `${r.metric}: ${r.value}`).join('\n'),
      testimonialText: project.testimonial?.text || "",
      testimonialAuthor: project.testimonial?.author || "",
      testimonialRole: project.testimonial?.role || "",
      testimonialCompany: project.testimonial?.company || "",
      order: project.order,
    });
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingProject(null);
    form.reset();
  };

  const onSubmit = (data: ProjectForm) => {
    if (editingProject) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-nexus-primary"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-nexus-text">Portfolio Management</h1>
            <p className="text-nexus-text mt-2">
              Manage your portfolio projects and showcase your work.
            </p>
          </div>
          <Button 
            onClick={() => setIsDialogOpen(true)}
            className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects?.sort((a, b) => a.order - b.order).map((project) => (
            <Card key={project.id} className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary">{project.category}</Badge>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(project)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteMutation.mutate(project.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardTitle className="text-nexus-text">{project.title}</CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-nexus-text opacity-80">Client</p>
                    <p className="font-medium text-nexus-text">{project.client}</p>
                  </div>
                  <div>
                    <p className="text-nexus-text opacity-80">Completed</p>
                    <p className="font-medium text-nexus-text">{project.completedDate}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-nexus-text mb-2">Technologies</p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 4).map((tech, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 4} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-nexus-text mb-2">Key Results</p>
                  <div className="space-y-1">
                    {project.results.slice(0, 2).map((result, index) => (
                      <div key={index} className="flex justify-between text-xs">
                        <span className="text-nexus-text opacity-80">{result.metric}</span>
                        <span className="font-semibold text-nexus-primary">{result.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {(project.demoUrl || project.codeUrl) && (
                  <div className="flex gap-2 pt-2">
                    {project.demoUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Demo
                        </a>
                      </Button>
                    )}
                    {project.codeUrl && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Code
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
          <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto bg-nexus-surface border-nexus-border">
            <DialogHeader>
              <DialogTitle className="text-nexus-text">
                {editingProject ? "Edit Project" : "Add New Project"}
              </DialogTitle>
              <DialogDescription className="text-nexus-text opacity-80">
                {editingProject ? "Update project information" : "Create a new portfolio project"}
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Project Title</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Category</FormLabel>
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
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Short Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="longDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Detailed Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-nexus-bg border-nexus-border text-nexus-text min-h-[100px]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="client"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Client Name</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="completedDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Completion Date</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Duration</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="teamSize"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Team Size</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="number"
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            className="bg-nexus-bg border-nexus-border text-nexus-text"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="technologies"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Technologies (comma-separated)</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="results"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Results (one per line: Metric: Value)</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          placeholder="Conversion Rate Increase: 45%&#10;Customer Satisfaction: 98%"
                          className="bg-nexus-bg border-nexus-border text-nexus-text" 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="demoUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Demo URL (optional)</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="codeUrl"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Code URL (optional)</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="border-t border-nexus-border pt-4">
                  <h4 className="text-sm font-medium text-nexus-text mb-3">Testimonial (optional)</h4>
                  <div className="space-y-3">
                    <FormField
                      control={form.control}
                      name="testimonialText"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-nexus-text">Testimonial Text</FormLabel>
                          <FormControl>
                            <Textarea {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-3 gap-3">
                      <FormField
                        control={form.control}
                        name="testimonialAuthor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-nexus-text">Author</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="testimonialRole"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-nexus-text">Role</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="testimonialCompany"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-nexus-text">Company</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>

                <FormField
                  control={form.control}
                  name="order"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Display Order</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                          className="bg-nexus-bg border-nexus-border text-nexus-text"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCloseDialog}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={createMutation.isPending || updateMutation.isPending}
                    className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {editingProject ? "Update" : "Create"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}