import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      service: "",
      budget: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message sent successfully!",
        description: data.message,
      });
      form.reset();
      setIsSubmitting(false);
    },
    onError: (error: any) => {
      console.error("Contact form error:", error);
      toast({
        title: "Error sending message",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    },
  });

  const onSubmit = (data: InsertContact) => {
    setIsSubmitting(true);
    contactMutation.mutate(data);
  };

  return (
    <div className="glass-effect border border-white/20 p-8 rounded-2xl">
      <h3 className="text-2xl font-semibold mb-6 text-nexus-text">Get In Touch</h3>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="firstName" className="text-nexus-text">First Name</Label>
            <Input
              id="firstName"
              {...form.register("firstName")}
              className="glass-effect border border-white/20 bg-black/20 focus:border-cyan-400 text-white"
            />
            {form.formState.errors.firstName && (
              <p className="text-nexus-error text-sm mt-1">{form.formState.errors.firstName.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="lastName" className="text-nexus-text">Last Name</Label>
            <Input
              id="lastName"
              {...form.register("lastName")}
              className="glass-effect border border-white/20 bg-black/20 focus:border-cyan-400 text-white"
            />
            {form.formState.errors.lastName && (
              <p className="text-nexus-error text-sm mt-1">{form.formState.errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div>
          <Label htmlFor="email" className="text-nexus-text">Email Address</Label>
          <Input
            id="email"
            type="email"
            {...form.register("email")}
            className="glass-effect border border-white/20 bg-black/20 focus:border-cyan-400 text-white"
          />
          {form.formState.errors.email && (
            <p className="text-nexus-error text-sm mt-1">{form.formState.errors.email.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="company" className="text-nexus-text">Company</Label>
          <Input
            id="company"
            {...form.register("company")}
            className="glass-effect border border-white/20 bg-black/20 focus:border-cyan-400 text-white"
          />
        </div>

        <div>
          <Label htmlFor="service" className="text-nexus-text">Service Required</Label>
          <Select onValueChange={(value) => form.setValue("service", value)}>
            <SelectTrigger className="glass-effect border border-white/20 bg-black/20 focus:border-cyan-400 text-white">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent className="glass-effect border border-white/20 bg-black/90">
              <SelectItem value="ai-development">AI Development</SelectItem>
              <SelectItem value="mobile-app">Mobile App Development</SelectItem>
              <SelectItem value="web-development">Web Development</SelectItem>
              <SelectItem value="cloud-solutions">Cloud Solutions</SelectItem>
              <SelectItem value="data-analytics">Data Analytics</SelectItem>
              <SelectItem value="digital-transformation">Digital Transformation</SelectItem>
              <SelectItem value="consultation">Consultation</SelectItem>
            </SelectContent>
          </Select>
          {form.formState.errors.service && (
            <p className="text-nexus-error text-sm mt-1">{form.formState.errors.service.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="budget" className="text-nexus-text">Project Budget</Label>
          <Select onValueChange={(value) => form.setValue("budget", value)}>
            <SelectTrigger className="glass-effect border border-white/20 bg-black/20 focus:border-cyan-400 text-white">
              <SelectValue placeholder="Select budget range" />
            </SelectTrigger>
            <SelectContent className="glass-effect border border-white/20 bg-black/90">
              <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
              <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
              <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
              <SelectItem value="100k+">$100,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="message" className="text-nexus-text">Project Details</Label>
          <Textarea
            id="message"
            rows={5}
            {...form.register("message")}
            placeholder="Tell us about your project..."
            className="glass-effect border border-white/20 bg-black/20 focus:border-cyan-400 resize-none text-white"
          />
          {form.formState.errors.message && (
            <p className="text-nexus-error text-sm mt-1">{form.formState.errors.message.message}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full glass-effect border border-cyan-400/30 text-cyan-400 py-4 font-semibold hover:bg-cyan-400/10 transition-colors"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
}
