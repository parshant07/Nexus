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
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Save, X, Star, Quote } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  image?: string;
  isActive: boolean;
  order: number;
  createdAt: string;
}

const testimonialSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.string().min(1, "Role is required"),
  company: z.string().min(1, "Company is required"),
  text: z.string().min(1, "Testimonial text is required"),
  rating: z.number().min(1).max(5, "Rating must be between 1 and 5"),
  image: z.string().optional(),
  isActive: z.boolean().default(true),
  order: z.number().min(0, "Order must be non-negative"),
});

type TestimonialForm = z.infer<typeof testimonialSchema>;

export function AdminTestimonials() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const sessionId = localStorage.getItem("adminSessionId");

  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["admin", "testimonials"],
    queryFn: async () => {
      const response = await fetch("/api/admin/testimonials", {
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to fetch testimonials");
      return response.json();
    },
    enabled: !!sessionId,
  });

  const form = useForm<TestimonialForm>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      name: "",
      role: "",
      company: "",
      text: "",
      rating: 5,
      image: "",
      isActive: true,
      order: 0,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: TestimonialForm) => {
      const response = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create testimonial");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "testimonials"] });
      toast({ title: "Testimonial created successfully" });
      setIsDialogOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create testimonial", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: TestimonialForm) => {
      if (!editingTestimonial) return;
      const response = await fetch(`/api/admin/testimonials/${editingTestimonial.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update testimonial");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "testimonials"] });
      toast({ title: "Testimonial updated successfully" });
      setIsDialogOpen(false);
      setEditingTestimonial(null);
      form.reset();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/testimonials/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${sessionId}` },
      });
      if (!response.ok) throw new Error("Failed to delete testimonial");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "testimonials"] });
      toast({ title: "Testimonial deleted successfully" });
    },
  });

  const handleEdit = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    form.reset({
      name: testimonial.name,
      role: testimonial.role,
      company: testimonial.company,
      text: testimonial.text,
      rating: testimonial.rating,
      image: testimonial.image || "",
      isActive: testimonial.isActive,
      order: testimonial.order,
    });
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingTestimonial(null);
    form.reset();
  };

  const onSubmit = (data: TestimonialForm) => {
    if (editingTestimonial) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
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
            <h1 className="text-3xl font-bold text-nexus-text">Testimonials Management</h1>
            <p className="text-nexus-text mt-2">
              Manage customer testimonials and reviews for your website.
            </p>
          </div>
          <Button 
            onClick={() => setIsDialogOpen(true)}
            className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Testimonial
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials?.sort((a, b) => a.order - b.order).map((testimonial) => (
            <Card key={testimonial.id} className="bg-nexus-surface border-nexus-border shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center space-x-2">
                    <Quote className="h-5 w-5 text-nexus-primary" />
                    <Badge variant={testimonial.isActive ? "default" : "secondary"}>
                      {testimonial.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(testimonial)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteMutation.mutate(testimonial.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    {renderStars(testimonial.rating)}
                  </div>
                  <CardTitle className="text-nexus-text text-lg">{testimonial.name}</CardTitle>
                  <CardDescription className="text-nexus-text opacity-80">
                    {testimonial.role} at {testimonial.company}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <div className="bg-nexus-bg p-4 rounded-lg border-l-4 border-nexus-primary">
                    <p className="text-sm text-nexus-text italic">
                      "{testimonial.text.length > 100 
                        ? testimonial.text.substring(0, 100) + "..." 
                        : testimonial.text}"
                    </p>
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs text-nexus-text opacity-80">
                  <span>Order: {testimonial.order}</span>
                  <span>Created: {new Date(testimonial.createdAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
          <DialogContent className="sm:max-w-[600px] bg-nexus-surface border-nexus-border">
            <DialogHeader>
              <DialogTitle className="text-nexus-text">
                {editingTestimonial ? "Edit Testimonial" : "Add New Testimonial"}
              </DialogTitle>
              <DialogDescription className="text-nexus-text opacity-80">
                {editingTestimonial ? "Update testimonial information" : "Create a new customer testimonial"}
              </DialogDescription>
            </DialogHeader>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Customer Name</FormLabel>
                        <FormControl>
                          <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="company"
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

                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Role/Position</FormLabel>
                      <FormControl>
                        <Input {...field} className="bg-nexus-bg border-nexus-border text-nexus-text" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="text"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Testimonial Text</FormLabel>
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
                    name="rating"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-nexus-text">Rating (1-5 stars)</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="number"
                            min="1"
                            max="5"
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 5)}
                            className="bg-nexus-bg border-nexus-border text-nexus-text"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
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
                </div>

                <FormField
                  control={form.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-nexus-text">Profile Image URL (optional)</FormLabel>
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
                        <FormLabel className="text-nexus-text">Active Testimonial</FormLabel>
                        <div className="text-sm text-nexus-text opacity-80">
                          Display this testimonial on the website
                        </div>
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
                    {editingTestimonial ? "Update" : "Create"}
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