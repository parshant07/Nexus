import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertChatFaqSchema, type InsertChatFaq } from "@shared/schema";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Bot, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X,
  MessageSquare,
  HelpCircle,
  RefreshCw,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ChatFaq {
  id: string;
  question: string;
  answer: string;
  isActive: boolean;
  order: number;
  createdAt: string;
}

interface ChatMessage {
  id: string;
  sessionId: string;
  message: string;
  response: string | null;
  isFromUser: boolean;
  createdAt: string;
}

export function AdminChatbot() {
  const [editingFaq, setEditingFaq] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const sessionId = localStorage.getItem("adminSessionId");

  // Fetch FAQs
  const { data: faqs, isLoading: faqsLoading, refetch: refetchFaqs } = useQuery<ChatFaq[]>({
    queryKey: ["admin", "chat", "faqs"],
    queryFn: async () => {
      const response = await fetch("/api/admin/chat/faqs", {
        headers: {
          "Authorization": `Bearer ${sessionId}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch FAQs");
      return response.json();
    },
    enabled: !!sessionId,
  });

  // Fetch chat messages
  const { data: messages, isLoading: messagesLoading } = useQuery<ChatMessage[]>({
    queryKey: ["admin", "chat", "messages"],
    queryFn: async () => {
      const response = await fetch("/api/admin/chat/messages", {
        headers: {
          "Authorization": `Bearer ${sessionId}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch chat messages");
      return response.json();
    },
    enabled: !!sessionId,
  });

  // Create FAQ form
  const createForm = useForm<InsertChatFaq>({
    resolver: zodResolver(insertChatFaqSchema),
    defaultValues: {
      question: "",
      answer: "",
      isActive: true,
      order: 0,
    },
  });

  // Edit FAQ form
  const editForm = useForm<InsertChatFaq>({
    resolver: zodResolver(insertChatFaqSchema),
    defaultValues: {
      question: "",
      answer: "",
      isActive: true,
      order: 0,
    },
  });

  // Create FAQ mutation
  const createFaqMutation = useMutation({
    mutationFn: async (data: InsertChatFaq) => {
      const response = await fetch("/api/admin/chat/faqs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create FAQ");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "chat", "faqs"] });
      queryClient.invalidateQueries({ queryKey: ["chat", "faqs"] }); // Invalidate public FAQs
      toast({
        title: "FAQ created",
        description: "New FAQ has been added successfully.",
      });
      setIsCreating(false);
      createForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Creation failed",
        description: error.message || "Failed to create FAQ",
        variant: "destructive",
      });
    },
  });

  // Update FAQ mutation
  const updateFaqMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertChatFaq> }) => {
      const response = await fetch(`/api/admin/chat/faqs/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update FAQ");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "chat", "faqs"] });
      queryClient.invalidateQueries({ queryKey: ["chat", "faqs"] });
      toast({
        title: "FAQ updated",
        description: "FAQ has been updated successfully.",
      });
      setEditingFaq(null);
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description: error.message || "Failed to update FAQ",
        variant: "destructive",
      });
    },
  });

  // Delete FAQ mutation
  const deleteFaqMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/chat/faqs/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${sessionId}`,
        },
      });
      if (!response.ok) throw new Error("Failed to delete FAQ");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "chat", "faqs"] });
      queryClient.invalidateQueries({ queryKey: ["chat", "faqs"] });
      toast({
        title: "FAQ deleted",
        description: "FAQ has been removed successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Deletion failed",
        description: error.message || "Failed to delete FAQ",
        variant: "destructive",
      });
    },
  });

  const handleCreateFaq = (values: InsertChatFaq) => {
    const order = faqs ? faqs.length : 0;
    createFaqMutation.mutate({ ...values, order });
  };

  const handleEditFaq = (faq: ChatFaq) => {
    setEditingFaq(faq.id);
    editForm.reset({
      question: faq.question,
      answer: faq.answer,
      isActive: faq.isActive,
      order: faq.order,
    });
  };

  const handleUpdateFaq = (values: InsertChatFaq) => {
    if (!editingFaq) return;
    updateFaqMutation.mutate({ id: editingFaq, data: values });
  };

  const handleToggleActive = (faq: ChatFaq) => {
    updateFaqMutation.mutate({
      id: faq.id,
      data: { isActive: !faq.isActive }
    });
  };

  const handleDeleteFaq = (id: string) => {
    if (confirm("Are you sure you want to delete this FAQ?")) {
      deleteFaqMutation.mutate(id);
    }
  };

  const recentMessages = messages?.slice(0, 10) || [];

  if (faqsLoading || messagesLoading) {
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-nexus-text">Chatbot Management</h1>
            <p className="text-nexus-text-secondary mt-2">
              Manage FAQ responses and view chat interactions from your website visitors.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              onClick={() => refetchFaqs()} 
              variant="outline" 
              className="text-nexus-text border-nexus-border"
              data-testid="button-refresh-faqs"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button
              onClick={() => setIsCreating(true)}
              className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
              data-testid="button-create-faq"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add FAQ
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* FAQ Management */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create FAQ Form */}
            {isCreating && (
              <Card className="bg-nexus-surface border-nexus-border">
                <CardHeader>
                  <CardTitle className="text-nexus-text flex items-center space-x-2">
                    <Plus className="h-5 w-5" />
                    <span>Create New FAQ</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...createForm}>
                    <form onSubmit={createForm.handleSubmit(handleCreateFaq)} className="space-y-4">
                      <FormField
                        control={createForm.control}
                        name="question"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-nexus-text">Question</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="What services do you offer?"
                                className="bg-nexus-bg border-nexus-border text-nexus-text"
                                data-testid="input-create-question"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={createForm.control}
                        name="answer"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-nexus-text">Answer</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="We offer AI development, mobile apps, web development..."
                                className="bg-nexus-bg border-nexus-border text-nexus-text min-h-[100px]"
                                data-testid="input-create-answer"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={createForm.control}
                        name="isActive"
                        render={({ field }) => (
                          <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                data-testid="switch-create-active"
                              />
                            </FormControl>
                            <FormLabel className="text-nexus-text">Active</FormLabel>
                          </FormItem>
                        )}
                      />
                      <div className="flex items-center space-x-2">
                        <Button
                          type="submit"
                          disabled={createFaqMutation.isPending}
                          className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
                          data-testid="button-save-create"
                        >
                          <Save className="h-4 w-4 mr-2" />
                          {createFaqMutation.isPending ? "Creating..." : "Create FAQ"}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsCreating(false)}
                          className="text-nexus-text border-nexus-border"
                          data-testid="button-cancel-create"
                        >
                          <X className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            )}

            {/* FAQ List */}
            <Card className="bg-nexus-surface border-nexus-border">
              <CardHeader>
                <CardTitle className="text-nexus-text flex items-center space-x-2">
                  <HelpCircle className="h-5 w-5" />
                  <span>FAQ Library</span>
                </CardTitle>
                <CardDescription className="text-nexus-text-secondary">
                  Manage frequently asked questions for the chatbot
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {faqs?.length === 0 ? (
                    <div className="text-center py-8">
                      <Bot className="h-12 w-12 text-nexus-text-secondary mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-nexus-text mb-2">No FAQs yet</h3>
                      <p className="text-nexus-text-secondary">
                        Create your first FAQ to help the chatbot respond to common questions.
                      </p>
                    </div>
                  ) : (
                    faqs?.map((faq) => (
                      <div key={faq.id} className="p-4 bg-nexus-bg rounded-lg border border-nexus-border">
                        {editingFaq === faq.id ? (
                          <Form {...editForm}>
                            <form onSubmit={editForm.handleSubmit(handleUpdateFaq)} className="space-y-4">
                              <FormField
                                control={editForm.control}
                                name="question"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-nexus-text">Question</FormLabel>
                                    <FormControl>
                                      <Input
                                        {...field}
                                        className="bg-nexus-surface border-nexus-border text-nexus-text"
                                        data-testid={`input-edit-question-${faq.id}`}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={editForm.control}
                                name="answer"
                                render={({ field }) => (
                                  <FormItem>
                                    <FormLabel className="text-nexus-text">Answer</FormLabel>
                                    <FormControl>
                                      <Textarea
                                        {...field}
                                        className="bg-nexus-surface border-nexus-border text-nexus-text min-h-[100px]"
                                        data-testid={`input-edit-answer-${faq.id}`}
                                      />
                                    </FormControl>
                                    <FormMessage />
                                  </FormItem>
                                )}
                              />
                              <div className="flex items-center justify-between">
                                <FormField
                                  control={editForm.control}
                                  name="isActive"
                                  render={({ field }) => (
                                    <FormItem className="flex items-center space-x-2">
                                      <FormControl>
                                        <Switch
                                          checked={field.value}
                                          onCheckedChange={field.onChange}
                                          data-testid={`switch-edit-active-${faq.id}`}
                                        />
                                      </FormControl>
                                      <FormLabel className="text-nexus-text">Active</FormLabel>
                                    </FormItem>
                                  )}
                                />
                                <div className="flex items-center space-x-2">
                                  <Button
                                    type="submit"
                                    size="sm"
                                    disabled={updateFaqMutation.isPending}
                                    className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
                                    data-testid={`button-save-edit-${faq.id}`}
                                  >
                                    <Save className="h-4 w-4 mr-2" />
                                    Save
                                  </Button>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setEditingFaq(null)}
                                    className="text-nexus-text border-nexus-border"
                                    data-testid={`button-cancel-edit-${faq.id}`}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </form>
                          </Form>
                        ) : (
                          <div className="space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-medium text-nexus-text">{faq.question}</h4>
                                <p className="text-sm text-nexus-text-secondary mt-1">{faq.answer}</p>
                              </div>
                              <div className="flex items-center space-x-2 ml-4">
                                <Badge variant={faq.isActive ? "default" : "secondary"}>
                                  {faq.isActive ? "Active" : "Inactive"}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-nexus-text-secondary">
                                Created {formatDistanceToNow(new Date(faq.createdAt), { addSuffix: true })}
                              </span>
                              <div className="flex items-center space-x-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleToggleActive(faq)}
                                  className="text-nexus-text hover:bg-nexus-surface"
                                  data-testid={`button-toggle-${faq.id}`}
                                >
                                  {faq.isActive ? "Deactivate" : "Activate"}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleEditFaq(faq)}
                                  className="text-nexus-text hover:bg-nexus-surface"
                                  data-testid={`button-edit-${faq.id}`}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleDeleteFaq(faq.id)}
                                  className="text-red-500 hover:bg-red-50"
                                  data-testid={`button-delete-${faq.id}`}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Messages */}
          <div className="space-y-6">
            <Card className="bg-nexus-surface border-nexus-border">
              <CardHeader>
                <CardTitle className="text-nexus-text flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5" />
                  <span>Recent Chat Messages</span>
                </CardTitle>
                <CardDescription className="text-nexus-text-secondary">
                  Latest messages from website visitors
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {recentMessages.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="h-8 w-8 text-nexus-text-secondary mx-auto mb-2" />
                      <p className="text-sm text-nexus-text-secondary">No chat messages yet</p>
                    </div>
                  ) : (
                    recentMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`p-3 rounded-lg ${
                          message.isFromUser ? 'bg-nexus-primary/10 ml-4' : 'bg-nexus-bg mr-4'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-1">
                          <span className="text-xs font-medium text-nexus-text">
                            {message.isFromUser ? 'Visitor' : 'Bot'}
                          </span>
                          <span className="text-xs text-nexus-text-secondary">
                            {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="text-sm text-nexus-text">{message.message}</p>
                        <p className="text-xs text-nexus-text-secondary mt-1">
                          Session: {message.sessionId.substring(0, 8)}...
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}