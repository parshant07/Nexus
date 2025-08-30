import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin/admin-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  Building, 
  Calendar,
  MessageSquare,
  DollarSign,
  User,
  ExternalLink,
  Filter,
  Search,
  RefreshCw
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  status: string;
  createdAt: string;
}

export function AdminContacts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const sessionId = localStorage.getItem("adminSessionId");

  const { data: contacts, isLoading, refetch } = useQuery<Contact[]>({
    queryKey: ["admin", "contacts"],
    queryFn: async () => {
      const response = await fetch("/api/admin/contacts", {
        headers: {
          "Authorization": `Bearer ${sessionId}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch contacts");
      return response.json();
    },
    enabled: !!sessionId,
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ contactId, status }: { contactId: string; status: string }) => {
      const response = await fetch(`/api/admin/contacts/${contactId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionId}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("Failed to update contact status");
      return response.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin", "contacts"] });
      toast({
        title: "Status updated",
        description: `Contact status has been updated to ${variables.status.replace("_", " ")}.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Update failed",
        description: error.message || "Failed to update contact status",
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      new: { variant: "destructive" as const, label: "NEW" },
      in_progress: { variant: "default" as const, label: "IN PROGRESS" },
      completed: { variant: "secondary" as const, label: "COMPLETED" },
      replied: { variant: "secondary" as const, label: "REPLIED" },
    };

    const config = variants[status as keyof typeof variants] || { variant: "default" as const, label: status.toUpperCase() };

    return (
      <Badge variant={config.variant}>
        {config.label}
      </Badge>
    );
  };

  const handleStatusChange = (contactId: string, newStatus: string) => {
    updateStatusMutation.mutate({ contactId, status: newStatus });
  };

  // Filter contacts based on search and filters
  const filteredContacts = contacts?.filter(contact => {
    const matchesSearch = 
      contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.message.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || contact.status === statusFilter;
    const matchesService = serviceFilter === "all" || contact.service === serviceFilter;

    return matchesSearch && matchesStatus && matchesService;
  }) || [];

  // Get unique services for filter
  const uniqueServices = [...new Set(contacts?.map(c => c.service) || [])];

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-nexus-text">Contact Management</h1>
            <p className="text-nexus-text-secondary mt-2">
              Manage and respond to customer inquiries from your contact form.
            </p>
          </div>
          <Button 
            onClick={() => refetch()} 
            variant="outline" 
            className="text-nexus-text border-nexus-border"
            data-testid="button-refresh-contacts"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Filters */}
        <Card className="bg-nexus-surface border-nexus-border">
          <CardHeader>
            <CardTitle className="text-nexus-text">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-nexus-text">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-nexus-text-secondary" />
                  <Input
                    placeholder="Search contacts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-nexus-bg border-nexus-border text-nexus-text"
                    data-testid="input-search-contacts"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-nexus-text">Status</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="bg-nexus-bg border-nexus-border text-nexus-text">
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="replied">Replied</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-nexus-text">Service</label>
                <Select value={serviceFilter} onValueChange={setServiceFilter}>
                  <SelectTrigger className="bg-nexus-bg border-nexus-border text-nexus-text">
                    <SelectValue placeholder="All services" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Services</SelectItem>
                    {uniqueServices.map(service => (
                      <SelectItem key={service} value={service}>{service}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-nexus-text">Results</label>
                <div className="flex items-center space-x-2 text-sm text-nexus-text-secondary">
                  <Filter className="h-4 w-4" />
                  <span>{filteredContacts.length} of {contacts?.length || 0} contacts</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contacts Grid */}
        <div className="grid gap-6">
          {filteredContacts.length === 0 ? (
            <Card className="bg-nexus-surface border-nexus-border">
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center">
                  <MessageSquare className="h-12 w-12 text-nexus-text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-nexus-text mb-2">No contacts found</h3>
                  <p className="text-nexus-text-secondary">
                    {searchTerm || statusFilter !== "all" || serviceFilter !== "all"
                      ? "Try adjusting your filters to see more results."
                      : "No contact submissions yet. When customers submit the contact form, they'll appear here."}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            filteredContacts.map((contact) => (
              <Card key={contact.id} className="bg-nexus-surface border-nexus-border">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-nexus-text flex items-center space-x-2">
                        <User className="h-5 w-5" />
                        <span>{contact.firstName} {contact.lastName}</span>
                      </CardTitle>
                      <CardDescription className="text-nexus-text-secondary">
                        Submitted {formatDistanceToNow(new Date(contact.createdAt), { addSuffix: true })}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(contact.status)}
                      <Select 
                        value={contact.status} 
                        onValueChange={(value) => handleStatusChange(contact.id, value)}
                        disabled={updateStatusMutation.isPending}
                      >
                        <SelectTrigger className="w-32 bg-nexus-bg border-nexus-border text-nexus-text">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="in_progress">In Progress</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="replied">Replied</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Contact Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-4 w-4 text-nexus-text-secondary" />
                        <span className="text-nexus-text">{contact.email}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0 text-nexus-text-secondary hover:text-nexus-text"
                          onClick={() => window.open(`mailto:${contact.email}`, '_blank')}
                          data-testid={`button-email-${contact.id}`}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      {contact.company && (
                        <div className="flex items-center space-x-2 text-sm">
                          <Building className="h-4 w-4 text-nexus-text-secondary" />
                          <span className="text-nexus-text">{contact.company}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <MessageSquare className="h-4 w-4 text-nexus-text-secondary" />
                        <span className="text-nexus-text">{contact.service}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {contact.budget && (
                        <div className="flex items-center space-x-2 text-sm">
                          <DollarSign className="h-4 w-4 text-nexus-text-secondary" />
                          <span className="text-nexus-text">{contact.budget}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="h-4 w-4 text-nexus-text-secondary" />
                        <span className="text-nexus-text">
                          {new Date(contact.createdAt).toLocaleDateString()} at{' '}
                          {new Date(contact.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-nexus-text">Message</h4>
                    <div className="bg-nexus-bg p-4 rounded-lg border border-nexus-border">
                      <p className="text-nexus-text text-sm whitespace-pre-wrap">{contact.message}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-nexus-text border-nexus-border hover:bg-nexus-bg"
                      onClick={() => window.open(`mailto:${contact.email}?subject=Re: Your inquiry about ${contact.service}`, '_blank')}
                      data-testid={`button-reply-${contact.id}`}
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      Reply via Email
                    </Button>
                    
                    {contact.status === "new" && (
                      <Button
                        size="sm"
                        className="bg-nexus-primary hover:bg-nexus-primary-dark text-white"
                        onClick={() => handleStatusChange(contact.id, "in_progress")}
                        disabled={updateStatusMutation.isPending}
                        data-testid={`button-start-${contact.id}`}
                      >
                        Start Working
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}