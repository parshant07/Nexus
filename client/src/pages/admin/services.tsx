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
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  price: string;
  duration: string;
  isActive: boolean;
  category: string;
  icon?: string;
}

const serviceSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  features: z.string().min(1, "Features are required"),
  technologies: z.string().min(1, "Technologies are required"),
  price: z.string().min(1, "Price range is required"),
  duration: z.string().min(1, "Duration is required"),
  category: z.string().min(1, "Category is required"),
  icon: z.string().optional(),
  isActive: z.boolean().default(true),
});

type ServiceForm = z.infer<typeof serviceSchema>;

export function AdminServices() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const sessionId = localStorage.getItem("adminSessionId");

  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["admin", "services"],
    queryFn: async () => {
      const response = await fetch("/api/admin/services", {
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to fetch services");
      return response.json();
    },
    enabled: !!sessionId,
  });

  const form = useForm<ServiceForm>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      title: "",
      description: "",
      features: "",
      technologies: "",
      price: "",
      duration: "",
      category: "",
      icon: "",
      isActive: true,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: ServiceForm) => {
      const serviceData = {
        ...data,
        features: data.features.split(',').map(f => f.trim()),
        technologies: data.technologies.split(',').map(t => t.trim()),
      };
      
      const response = await fetch("/api/admin/services", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(serviceData),
      });
      if (!response.ok) throw new Error("Failed to create service");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "services"] });
      toast({ title: "Service created successfully" });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create service", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: ServiceForm) => {
      if (!editingService) return;
      const serviceData = {
        ...data,
        features: data.features.split(',').map(f => f.trim()),
        technologies: data.technologies.split(',').map(t => t.trim()),
      };
      
      const response = await fetch(`/api/admin/services/${editingService.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(serviceData),
      });
      if (!response.ok) throw new Error("Failed to update service");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "services"] });
      toast({ title: "Service updated successfully" });
      setIsDialogOpen(false);
      setEditingService(null);
      form.reset();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/services/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to delete service");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "services"] });
      toast({ title: "Service deleted successfully" });
    },
  });

  const handleEdit = (service: Service) => {
    setEditingService(service);
    form.reset({
      title: service.title,
      description: service.description,
      features: service.features.join(', '),
      technologies: service.technologies.join(', '),
      price: service.price,
      duration: service.duration,
      category: service.category,
      icon: service.icon || "",
      isActive: service.isActive,
    });
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingService(null);
    form.reset();
  };

  const onSubmit = (data: ServiceForm) => {
    if (editingService) {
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
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-nexus-text">Services Management</h1>
            <p className="text-nexus-text mt-2">
              Manage your service offerings and pricing information.
            </p>
          </div>
          <Button 
            onClick={() => setIsDialogOpen(true)}
            className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Service
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.map((service) => (
            <Card key={service.id} className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-2">
                    {service.icon && <span className="text-2xl">{service.icon}</span>}
                    <Badge variant={service.isActive ? "default" : "secondary"}>
                      {service.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(service)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteMutation.mutate(service.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardTitle className="text-nexus-text">{service.title}</CardTitle>
                <CardDescription className="text-nexus-text opacity-80">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-nexus-text mb-2">Category</p>
                  <Badge variant="outline">{service.category}</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-nexus-text mb-2">Price Range</p>
                  <p className="text-nexus-text font-semibold">{service.price}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-nexus-text mb-2">Duration</p>
                  <p className="text-nexus-text">{service.duration}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-nexus-text mb-2">Technologies</p>
                  <div className="flex flex-wrap gap-1">
                    {service.technologies.slice(0, 3).map((tech, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {service.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{service.technologies.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
          <DialogContent className="sm:max-w-[600px] bg-nexus-surface border-nexus-border">
            <DialogHeader>
              <DialogTitle className="text-nexus-text">
                {editingService ? "Edit Service" : "Add New Service"}
              </DialogTitle>
              <DialogDescription className="text-nexus-text opacity-80">
                {editingService ? "Update service information" : "Create a new service offering"}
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
                        <FormLabel className="text-nexus-text">Service Title</FormLabel>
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
                      <FormLabel className="text-nexus-text">Description</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="features"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Features (comma-separated)</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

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

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Price Range</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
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
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="icon"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Icon (emoji)</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="isActive"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border border-nexus-border p-3">
                        <div className="space-y-0.5">
                          <FormLabel className="text-nexus-text">Active Service</FormLabel>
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
                    {editingService ? "Update" : "Create"}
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