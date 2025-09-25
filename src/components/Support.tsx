import React, { useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  AlertCircle,
  Clock,
  MessageCircle,
  Search,
  Filter,
  Plus,
  User,
  Phone,
  Mail,
  FileText,
  CheckCircle,
  XCircle,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Minus,
  Eye,
  Reply,
  Send,
  Paperclip,
  X,
  Download,
  Upload,
} from "lucide-react";
import { useParams } from "react-router-dom";

export default function Support() {
  const [showNewTicket, setShowNewTicket] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [newTicketData, setNewTicketData] = useState({
    title: "",
    description: "",
    priority: "",
    category: "",
    claimId: "",
  });
  const [replyMessage, setReplyMessage] = useState("");
  const [attachedFiles, setAttachedFiles] = useState([]);
  const fileInputRef = useRef(null);

  const intakeQueueTickets = [
    {
      id: "TKT-2024-001",
      title: "Claim Status Update Request",
      description:
        "Customer requesting update on claim processing status",
      claimId: "CLM-2024-003",
      status: "open",
      priority: "medium",
      category: "general",
      customer: {
        name: "Michael Brown",
        email: "michael.brown@email.com",
        phone: "+1 (555) 000-0001",
      },
      assignedTechnician: "Sarah Johnson",
      createdAt: "2024-09-10 12:30",
      updatedAt: "2024-09-10 14:15",
      responses: 2,
      timeline: [
        {
          id: 1,
          user: "Michael Brown",
          timestamp: "2024-09-10 12:30",
          message:
            "Can you provide an update on my claim? It's been in progress for a while.",
          attachments: [],
        },
        {
          id: 2,
          user: "Sarah Johnson",
          timestamp: "2024-09-10 14:15",
          message:
            "Thank you for reaching out. Your claim is currently being processed by our sorting team. We'll update you once it moves to the next stage.",
          attachments: [],
        },
      ],
    },
    {
      id: "TKT-2024-002",
      title: "Claim Rejection Inquiry",
      description:
        "Customer questioning why their claim was rejected",
      claimId: "CLM-2024-005",
      status: "resolved",
      priority: "high",
      category: "appeal",
      customer: {
        name: "David Lee",
        email: "david.lee@email.com",
        phone: "+1 (555) 000-0002",
      },
      assignedTechnician: "Emily Garcia",
      createdAt: "2024-09-10 09:30",
      updatedAt: "2024-09-10 10:30",
      responses: 3,
      timeline: [
        {
          id: 1,
          user: "David Lee",
          timestamp: "2024-09-10 09:30",
          message:
            "Why was my claim rejected? I provided all necessary documentation.",
          attachments: [],
        },
        {
          id: 2,
          user: "Emily Garcia",
          timestamp: "2024-09-10 10:00",
          message:
            "Your claim was identified as a duplicate of an existing processed claim. Our system detected that this claim was already submitted and processed under reference CLM-2024-003.",
          attachments: [],
        },
        {
          id: 3,
          user: "David Lee",
          timestamp: "2024-09-10 10:30",
          message:
            "I understand. Thank you for the clarification.",
          attachments: [],
        },
      ],
    },
    {
      id: "TKT-2024-003",
      title: "Processing Timeline Inquiry",
      description:
        "Customer asking about processing timeline for claim on hold",
      claimId: "CLM-2024-006",
      status: "open",
      priority: "medium",
      category: "general",
      customer: {
        name: "Sophia Davis",
        email: "sophia.davis@email.com",
        phone: "+1 (555) 000-0003",
      },
      assignedTechnician: "Robert Brown",
      createdAt: "2024-09-09 15:00",
      updatedAt: "2024-09-09 15:20",
      responses: 2,
      timeline: [
        {
          id: 1,
          user: "Sophia Davis",
          timestamp: "2024-09-09 15:00",
          message:
            "When will my claim be processed? It's been several days since I submitted it.",
          attachments: [],
        },
        {
          id: 2,
          user: "Robert Brown",
          timestamp: "2024-09-09 15:20",
          message:
            "Your claim is currently on hold pending document clarification. We will contact you shortly with specific requirements.",
          attachments: [],
        },
      ],
    },
    {
      id: "TKT-2024-004",
      title: "Document Quality Issue",
      description:
        "Need better scan quality for claim documents",
      claimId: "CLM-2024-009",
      status: "in progress",
      priority: "high",
      category: "documentation",
      customer: {
        name: "Claims Team",
        email: "claims.team@email.com",
        phone: "+1 (555) 000-0004",
      },
      assignedTechnician: "Lisa Wilson",
      createdAt: "2024-09-10 11:20",
      updatedAt: "2024-09-10 11:20",
      responses: 1,
      timeline: [
        {
          id: 1,
          user: "Lisa Wilson",
          timestamp: "2024-09-10 11:20",
          message:
            "Please re-upload claim documents with better scan quality. The current documents are not clear enough for processing.",
          attachments: [],
        },
      ],
    },
  ];

  const [tickets, setTickets] = useState([
    {
      id: "SUP-2024-001",
      title: "Claim Payment Delay Inquiry",
      description:
        "Customer is asking about delayed payment for claim CLM-2024-004",
      claimId: "CLM-2024-004",
      status: "open",
      priority: "high",
      category: "payment",
      customer: {
        name: "Emma Wilson",
        email: "emma.wilson@email.com",
        phone: "+1 (555) 123-4567",
      },
      assignedTechnician: "Sarah Johnson",
      createdAt: "2024-09-11 14:30",
      updatedAt: "2024-09-11 16:45",
      responses: 3,
      timeline: [
        {
          id: 1,
          user: "Emma Wilson",
          timestamp: "2024-09-11 14:30",
          message:
            "I submitted my claim 3 weeks ago and haven't received payment yet. Can you please check the status?",
          attachments: [],
        },
        {
          id: 2,
          user: "Sarah Johnson",
          timestamp: "2024-09-11 15:15",
          message:
            "Hi Emma, I've located your claim and can see it's currently in the final review stage. I'll escalate this to expedite processing.",
          attachments: [],
        },
        {
          id: 3,
          user: "Sarah Johnson",
          timestamp: "2024-09-11 16:45",
          message:
            "Internal note: Contacted finance dept - payment scheduled for tomorrow",
          attachments: [
            {
              name: "payment_schedule.pdf",
              size: "124 KB",
              type: "pdf",
              uploadedAt: "2024-09-11 16:45",
            },
          ],
        },
      ],
    },
    {
      id: "SUP-2024-002",
      title: "Missing Documentation Request",
      description:
        "Customer needs clarification on required documents for claim submission",
      claimId: "CLM-2024-007",
      status: "pending",
      priority: "medium",
      category: "documentation",
      customer: {
        name: "James Wilson",
        email: "james.wilson@email.com",
        phone: "+1 (555) 987-6543",
      },
      assignedTechnician: "Mike Davis",
      createdAt: "2024-09-11 10:15",
      updatedAt: "2024-09-11 12:30",
      responses: 2,
      timeline: [
        {
          id: 1,
          user: "James Wilson",
          timestamp: "2024-09-11 10:15",
          message:
            "I received a request for additional documentation but I'm not sure what specific documents you need.",
          attachments: [],
        },
        {
          id: 2,
          user: "Mike Davis",
          timestamp: "2024-09-11 12:30",
          message:
            "I'll send you a detailed list of required documents via email within the next hour.",
          attachments: [
            {
              name: "required_documents_checklist.docx",
              size: "45 KB",
              type: "docx",
              uploadedAt: "2024-09-11 12:30",
            },
          ],
        },
      ],
    },
    {
      id: "SUP-2024-003",
      title: "Claim Rejection Appeal",
      description:
        "Customer is disputing the rejection of their warranty claim",
      claimId: "CLM-2024-005",
      status: "escalated",
      priority: "high",
      category: "appeal",
      customer: {
        name: "David Lee",
        email: "david.lee@email.com",
        phone: "+1 (555) 456-7890",
      },
      assignedTechnician: "Lisa Wilson",
      createdAt: "2024-09-10 16:20",
      updatedAt: "2024-09-11 09:15",
      responses: 4,
      timeline: [
        {
          id: 1,
          user: "David Lee",
          timestamp: "2024-09-10 16:20",
          message:
            "My claim was rejected as a duplicate, but I believe this is an error. This is a completely different issue.",
          attachments: [
            {
              name: "evidence_photo_1.jpg",
              size: "2.1 MB",
              type: "jpg",
              uploadedAt: "2024-09-10 16:20",
            },
            {
              name: "evidence_photo_2.jpg",
              size: "1.8 MB",
              type: "jpg",
              uploadedAt: "2024-09-10 16:20",
            },
          ],
        },
        {
          id: 2,
          user: "Lisa Wilson",
          timestamp: "2024-09-10 17:45",
          message:
            "I understand your concern. Let me review the claim details and compare with the referenced duplicate.",
          attachments: [],
        },
        {
          id: 3,
          user: "Lisa Wilson",
          timestamp: "2024-09-11 09:15",
          message:
            "Escalated to senior claims manager for review",
          attachments: [
            {
              name: "escalation_report.pdf",
              size: "156 KB",
              type: "pdf",
              uploadedAt: "2024-09-11 09:15",
            },
          ],
        },
      ],
    },
    {
      id: "SUP-2024-004",
      title: "Technical Issue with Upload",
      description:
        "Customer unable to upload claim documents through portal",
      claimId: "",
      status: "resolved",
      priority: "medium",
      category: "technical",
      customer: {
        name: "Sophia Davis",
        email: "sophia.davis@email.com",
        phone: "+1 (555) 234-5678",
      },
      assignedTechnician: "Robert Brown",
      createdAt: "2024-09-10 09:30",
      updatedAt: "2024-09-10 14:20",
      responses: 3,
      timeline: [
        {
          id: 1,
          user: "Sophia Davis",
          timestamp: "2024-09-10 09:30",
          message:
            "I keep getting an error when trying to upload my repair invoices. The page just refreshes.",
          attachments: [],
        },
        {
          id: 2,
          user: "Robert Brown",
          timestamp: "2024-09-10 11:15",
          message:
            "This appears to be a browser compatibility issue. Can you try using Chrome or Firefox?",
          attachments: [],
        },
        {
          id: 3,
          user: "Robert Brown",
          timestamp: "2024-09-10 14:20",
          message:
            "Issue resolved - customer successfully uploaded documents using Firefox browser.",
          attachments: [],
        },
      ],
    },
    {
      id: "SUP-2024-005",
      title: "Coverage Question",
      description:
        "Customer inquiry about warranty coverage for specific repair",
      claimId: "",
      status: "open",
      priority: "low",
      category: "coverage",
      customer: {
        name: "Michael Brown",
        email: "michael.brown@email.com",
        phone: "+1 (555) 345-6789",
      },
      assignedTechnician: "Emily Garcia",
      createdAt: "2024-09-11 11:45",
      updatedAt: "2024-09-11 11:45",
      responses: 1,
      timeline: [
        {
          id: 1,
          user: "Michael Brown",
          timestamp: "2024-09-11 11:45",
          message:
            "Does my warranty cover transmission repairs if the issue is related to a software update?",
          attachments: [],
        },
      ],
    },
    ...intakeQueueTickets,
  ]);

  const { ticketId } = useParams<{ ticketId?: string }>();

  const [selectedTicket, setSelectedTicket] = useState<
    string | null
  >(ticketId || null);

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    const newFiles = files.map((file) => ({
      file: file,
      name: file.name,
      size: formatFileSize(file.size),
      type:
        file.name.split(".").pop()?.toLowerCase() || "unknown",
    }));
    setAttachedFiles([...attachedFiles, ...newFiles]);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (
      parseFloat((bytes / Math.pow(k, i)).toFixed(2)) +
      " " +
      sizes[i]
    );
  };

  const removeAttachedFile = (index) => {
    setAttachedFiles(
      attachedFiles.filter((_, i) => i !== index),
    );
  };

  const getFileIcon = (type) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return (
          <Badge className="bg-green-500 text-white">
            Open
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-yellow-500 text-white">
            Pending
          </Badge>
        );
      case "escalated":
        return (
          <Badge className="bg-red-500 text-white">
            Escalated
          </Badge>
        );
      case "resolved":
        return (
          <Badge className="bg-gray-500 text-white">
            Resolved
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return <ArrowUp className="h-4 w-4 text-red-500" />;
      case "medium":
        return <Minus className="h-4 w-4 text-yellow-500" />;
      case "low":
        return <ArrowDown className="h-4 w-4 text-green-500" />;
      default:
        return null;
    }
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      ticket.id
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      ticket.customer.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      ticket.claimId
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || ticket.status === statusFilter;
    const matchesPriority =
      priorityFilter === "all" ||
      ticket.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleCreateTicket = () => {
    if (newTicketData.title && newTicketData.description) {
      const newTicket = {
        id: `SUP-2024-${(tickets.length + 1).toString().padStart(3, "0")}`,
        title: newTicketData.title,
        description: newTicketData.description,
        claimId: newTicketData.claimId,
        status: "open",
        priority: newTicketData.priority || "medium",
        category: newTicketData.category || "general",
        customer: {
          name: "Current User",
          email: "user@company.com",
          phone: "+1 (555) 000-0000",
        },
        assignedTechnician: "Auto-assigned",
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString(),
        responses: 1,
        timeline: [
          {
            id: 1,
            user: "Current User",
            timestamp: new Date().toLocaleString(),
            message: newTicketData.description,
            attachments: [],
          },
        ],
      };

      setTickets([newTicket, ...tickets]);
      setShowNewTicket(false);
      setNewTicketData({
        title: "",
        description: "",
        priority: "",
        category: "",
        claimId: "",
      });
    }
  };

  const handleSendReply = () => {
    if (
      (replyMessage.trim() || attachedFiles.length > 0) &&
      selectedTicket
    ) {
      const updatedTickets = tickets.map((ticket) => {
        if (ticket.id === selectedTicket) {
          return {
            ...ticket,
            timeline: [
              ...ticket.timeline,
              {
                id: ticket.timeline.length + 1,
                user: "Current User",
                timestamp: new Date().toLocaleString(),
                message:
                  replyMessage ||
                  "(Message with attachments only)",
                attachments: attachedFiles.map((file) => ({
                  name: file.name,
                  size: file.size,
                  type: file.type,
                  uploadedAt: new Date().toLocaleString(),
                })),
              },
            ],
            responses: ticket.responses + 1,
            updatedAt: new Date().toLocaleString(),
          };
        }
        return ticket;
      });

      setTickets(updatedTickets);
      setReplyMessage("");
      setAttachedFiles([]);
    }
  };

  const currentTicket = selectedTicket
    ? tickets.find((t) => t.id === selectedTicket)
    : null;

  if (selectedTicket && currentTicket) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Button
              variant="outline"
              onClick={() => setSelectedTicket(null)}
              className="mb-4"
            >
              ← Back to Support Tickets
            </Button>
            <h1 className="text-3xl">{currentTicket.title}</h1>
            <p className="text-muted-foreground mt-2">
              Ticket #{currentTicket.id} • Created{" "}
              {currentTicket.createdAt}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(currentTicket.status)}
            {getPriorityIcon(currentTicket.priority)}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>Conversation</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentTicket.timeline.map((item) => (
                    <div
                      key={item.id}
                      className="border-l-2 border-gray-200 pl-4 pb-4"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">
                            {item.user}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {item.message}
                      </p>
                      {item.attachments &&
                        item.attachments.length > 0 && (
                          <div className="mt-2 space-y-1">
                            <p className="text-xs font-medium text-gray-600">
                              Attachments:
                            </p>
                            {item.attachments.map(
                              (attachment, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center space-x-2 p-2 bg-gray-50 rounded text-sm"
                                >
                                  {getFileIcon(attachment.type)}
                                  <span className="flex-1">
                                    {attachment.name}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {attachment.size}
                                  </span>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-6 w-6 p-0"
                                  >
                                    <Download className="h-3 w-3" />
                                  </Button>
                                </div>
                              ),
                            )}
                          </div>
                        )}
                    </div>
                  ))}
                </div>

                {/* Reply Section */}
                <div className="mt-6 pt-6 border-t">
                  <div className="space-y-3">
                    <label className="text-sm font-medium">
                      Reply
                    </label>
                    <Textarea
                      value={replyMessage}
                      onChange={(e) =>
                        setReplyMessage(e.target.value)
                      }
                      placeholder="Type your response..."
                      rows={4}
                    />

                    {/* File Attachment Section */}
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            fileInputRef.current?.click()
                          }
                        >
                          <Paperclip className="h-4 w-4 mr-2" />
                          Attach Files
                        </Button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          onChange={handleFileSelect}
                          className="hidden"
                          accept=".pdf"
                        />
                        <span className="text-xs text-gray-500">
                          Maximum file size: 10 MB. Supported
                          format: PDF.
                        </span>
                      </div>

                      {attachedFiles.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-sm font-medium">
                            Attached Files:
                          </p>
                          {attachedFiles.map((file, index) => (
                            <div
                              key={index}
                              className="flex items-center space-x-2 p-2 bg-gray-50 rounded"
                            >
                              {getFileIcon(file.type)}
                              <span className="flex-1 text-sm">
                                {file.name}
                              </span>
                              <span className="text-xs text-gray-500">
                                {file.size}
                              </span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  removeAttachedFile(index)
                                }
                                className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        onClick={handleSendReply}
                        disabled={
                          !replyMessage.trim() &&
                          attachedFiles.length === 0
                        }
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Customer Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Customer Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Name
                  </label>
                  <p>{currentTicket.customer.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Email
                  </label>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <p className="text-sm">
                      {currentTicket.customer.email}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Phone
                  </label>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <p className="text-sm">
                      {currentTicket.customer.phone}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Ticket Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Ticket Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Status
                  </label>
                  <div className="mt-1">
                    {getStatusBadge(currentTicket.status)}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Priority
                  </label>
                  <div className="flex items-center space-x-2 mt-1">
                    {getPriorityIcon(currentTicket.priority)}
                    <span className="capitalize">
                      {currentTicket.priority}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Category
                  </label>
                  <p className="capitalize">
                    {currentTicket.category}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Assigned Technician
                  </label>
                  <p>{currentTicket.assignedTechnician}</p>
                </div>
                {currentTicket.claimId && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Related Claim
                    </label>
                    <p>{currentTicket.claimId}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Change Status
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                >
                  <User className="h-4 w-4 mr-2" />
                  Reassign Technician
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                >
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Escalate Ticket
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Support Center</h1>
          <p className="text-muted-foreground mt-2">
            Manage customer support tickets and inquiries
          </p>
        </div>
        <Button onClick={() => setShowNewTicket(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Ticket
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="blue-card">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Open Tickets
                </p>
                <p className="text-2xl font-bold">
                  {
                    tickets.filter((t) => t.status === "open")
                      .length
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="blue-card">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Pending
                </p>
                <p className="text-2xl font-bold">
                  {
                    tickets.filter(
                      (t) => t.status === "pending",
                    ).length
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="blue-card">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <ArrowUp className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  High Priority
                </p>
                <p className="text-2xl font-bold">
                  {
                    tickets.filter((t) => t.priority === "high")
                      .length
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="blue-card">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-gray-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Resolved Today
                </p>
                <p className="text-2xl font-bold">
                  {
                    tickets.filter(
                      (t) => t.status === "resolved",
                    ).length
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search tickets, customers, claim IDs..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="pl-10"
                />
              </div>
            </div>
            <Select
              value={statusFilter}
              onValueChange={setStatusFilter}
            >
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="escalated">
                  Escalated
                </SelectItem>
                <SelectItem value="resolved">
                  Resolved
                </SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={priorityFilter}
              onValueChange={setPriorityFilter}
            >
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  All Priority
                </SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tickets Table */}
      <Card className="blue-enhanced-card">
        <CardHeader>
          <CardTitle>Support Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell className="font-medium">
                    {ticket.id}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">
                        {ticket.title}
                      </p>
                      {ticket.claimId && (
                        <p className="text-xs text-muted-foreground">
                          Related: {ticket.claimId}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(ticket.status)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      {getPriorityIcon(ticket.priority)}
                      <span className="capitalize">
                        {ticket.priority}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {ticket.assignedTechnician}
                  </TableCell>
                  <TableCell>{ticket.updatedAt}</TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setSelectedTicket(ticket.id)
                      }
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* New Ticket Dialog */}
      <Dialog
        open={showNewTicket}
        onOpenChange={setShowNewTicket}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Support Ticket</DialogTitle>
            <DialogDescription>
              Create a new support ticket for customer
              assistance.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">
                Title
              </label>
              <Input
                value={newTicketData.title}
                onChange={(e) =>
                  setNewTicketData({
                    ...newTicketData,
                    title: e.target.value,
                  })
                }
                placeholder="Brief description of the issue..."
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">
                Related Claim ID
              </label>
              <Input
                value={newTicketData.claimId}
                onChange={(e) =>
                  setNewTicketData({
                    ...newTicketData,
                    claimId: e.target.value,
                  })
                }
                placeholder="CLM-2024-XXX"
                className="mt-1"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">
                  Priority
                </label>
                <Select
                  value={newTicketData.priority}
                  onValueChange={(value) =>
                    setNewTicketData({
                      ...newTicketData,
                      priority: value,
                    })
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">
                      Medium
                    </SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">
                  Category
                </label>
                <Select
                  value={newTicketData.category}
                  onValueChange={(value) =>
                    setNewTicketData({
                      ...newTicketData,
                      category: value,
                    })
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="payment">
                      Payment
                    </SelectItem>
                    <SelectItem value="documentation">
                      Documentation
                    </SelectItem>
                    <SelectItem value="technical">
                      Technical
                    </SelectItem>
                    <SelectItem value="coverage">
                      Coverage
                    </SelectItem>
                    <SelectItem value="appeal">
                      Appeal
                    </SelectItem>
                    <SelectItem value="general">
                      General
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">
                Description
              </label>
              <Textarea
                value={newTicketData.description}
                onChange={(e) =>
                  setNewTicketData({
                    ...newTicketData,
                    description: e.target.value,
                  })
                }
                placeholder="Detailed description of the issue..."
                className="mt-1"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowNewTicket(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateTicket}
              disabled={
                !newTicketData.title ||
                !newTicketData.description
              }
            >
              Create Ticket
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}