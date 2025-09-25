import React, { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  CheckCircle,
  XCircle,
  FileText,
  Eye,
  AlertTriangle,
  Upload,
  FileCheck,
  ArrowLeft,
  Plus,
  User,
  Clock,
  MessageSquare,
  UserCheck,
  Edit,
  Settings,
  Bot,
  Filter,
  X,
  Users,
  Minus,
  Save,
} from "lucide-react";
import { Link } from "react-router-dom";

interface IntakeQueueProps {
  currentRole: string;
  currentUser?: string;
}

export default function IntakeQueue({
  currentRole,
  currentUser = "John Smith", // Default technician name for demo
}: IntakeQueueProps) {
  const [viewingClaim, setViewingClaim] = useState<
    string | null
  >(null);
  const [selectedType, setSelectedType] = useState("");
  const [showAddJob, setShowAddJob] = useState(false);
  const [newJobData, setNewJobData] = useState({
    laborOperationCode: "",
    laborHours: "",
    partNumberReplaced: "",
    partCost: "",
    failureCode: "",
    repairNarrative: "",
    recallCode: "",
    vin: "",
    repairDate: "",
    internalNotes: "",
    poNumber: "",
    jobType: "all", // all, parts, recall
  });
  const [jobs, setJobs] = useState<
    Array<{
      id: string;
      laborOperationCode: string;
      laborHours: string;
      partNumberReplaced: string;
      partCost: string;
      failureCode: string;
      repairNarrative: string;
      recallCode: string;
      vin: string;
      repairDate: string;
      internalNotes: string;
      poNumber: string;
      jobType: string;
      createdAt: string;
      createdBy: string;
    }>
  >([]);
  const [isVerified, setIsVerified] = useState(false);
  const [showTechnicianPopover, setShowTechnicianPopover] =
    useState(false);
  const [assignedTechnicians, setAssignedTechnicians] =
    useState<string[]>([]);
  const [selectedTechnician, setSelectedTechnician] =
    useState("");
  const [showCreateTicket, setShowCreateTicket] =
    useState(false);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketNotes, setTicketNotes] = useState("");
  const [claimNotes, setClaimNotes] = useState("");

  // Mock data for claims
  const [claims] = useState([
    {
      id: "CLM-2024-001",
      dealer: "ABC Motors",
      uploadDateTime: "2024-09-12 09:15 AM",
      amount: "$2,450.00",
      category: "Powertrain",
      status: "new",
      aiSuggestion: "Powertrain",
      confidence: 95,
      assignedTechnicians: ["John Smith", "Jane Doe"],
      tickets: [
        {
          id: "TCK-001",
          subject: "Missing documentation",
          status: "open",
          priority: "high",
          createdDate: "2024-09-11",
          notes: "Need additional repair documentation",
        },
      ],
      aiAssigned: false,
    },
    {
      id: "CLM-2024-002",
      dealer: "XYZ Auto",
      uploadDateTime: "2024-09-12 08:45 AM",
      amount: "$1,800.00",
      category: "Body & Paint",
      status: "uncoded",
      aiSuggestion: "Body & Paint",
      confidence: 88,
      assignedTechnicians: [],
      tickets: [],
      aiAssigned: false,
    },
    {
      id: "CLM-2024-003",
      dealer: "Quick Fix",
      uploadDateTime: "2024-09-12 07:30 AM",
      amount: "$950.00",
      category: "Interior",
      status: "in-progress",
      aiSuggestion: "Interior",
      confidence: 92,
      assignedTechnicians: ["John Smith"],
      tickets: [],
      aiAssigned: true,
    },
    {
      id: "CLM-2024-004",
      dealer: "Elite Service",
      uploadDateTime: "2024-09-11 04:20 PM",
      amount: "$3,200.00",
      category: "Electrical",
      status: "categorized",
      aiSuggestion: "Electrical",
      confidence: 97,
      assignedTechnicians: ["Mike Wilson"],
      tickets: [
        {
          id: "TCK-002",
          subject: "Part availability check",
          status: "pending",
          priority: "medium",
          createdDate: "2024-09-11",
          notes: "Checking part availability for electrical component",
        },
      ],
      aiAssigned: false,
    },
    {
      id: "CLM-2024-005",
      dealer: "Pro Auto",
      uploadDateTime: "2024-09-11 02:15 PM",
      amount: "$1,200.00",
      category: "Engine",
      status: "assigned",
      aiSuggestion: "Engine",
      confidence: 85,
      assignedTechnicians: ["Sarah Johnson"],
      tickets: [],
      aiAssigned: true,
    },
    {
      id: "CLM-2024-006",
      dealer: "City Motors",
      uploadDateTime: "2024-09-11 01:00 PM",
      amount: "$750.00",
      category: "Transmission",
      status: "on-hold",
      aiSuggestion: "Transmission",
      confidence: 78,
      assignedTechnicians: ["Tom Brown"],
      tickets: [
        {
          id: "TCK-003",
          subject: "Requires additional inspection",
          status: "open",
          priority: "high",
          createdDate: "2024-09-11",
          notes: "Need to verify transmission issue details",
        },
      ],
      aiAssigned: false,
    },
    {
      id: "CLM-2024-007",
      dealer: "Fast Lane",
      uploadDateTime: "2024-09-11 11:30 AM",
      amount: "$4,100.00",
      category: "Air Conditioning",
      status: "needs-re-scan",
      aiSuggestion: "Air Conditioning",
      confidence: 65,
      assignedTechnicians: [],
      tickets: [
        {
          id: "TCK-004",
          subject: "Document quality issues",
          status: "open",
          priority: "high",
          createdDate: "2024-09-11",
          notes: "PDF quality too low for proper processing",
        },
      ],
      aiAssigned: false,
    },
    {
      id: "CLM-2024-008",
      dealer: "Reliable Auto",
      uploadDateTime: "2024-09-11 10:15 AM",
      amount: "$650.00",
      category: "Suspension",
      status: "rejected",
      aiSuggestion: "Suspension",
      confidence: 55,
      assignedTechnicians: [],
      tickets: [
        {
          id: "TCK-005",
          subject: "Incomplete claim information",
          status: "closed",
          priority: "low",
          createdDate: "2024-09-11",
          notes: "Claim rejected due to missing required documentation",
        },
      ],
      aiAssigned: false,
    },
  ]);

  const [statusFilter, setStatusFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("my-claims");
  
  // Filtered claims based on role, tab, and status
  const filteredClaims = useMemo(() => {
    let baseClaims = claims;
    
    // If technician role, filter by tab selection
    if (currentRole === "Technician") {
      if (activeTab === "my-claims") {
        baseClaims = claims.filter(claim => 
          claim.assignedTechnicians && claim.assignedTechnicians.includes(currentUser)
        );
      } else if (activeTab === "unassigned-claims") {
        baseClaims = claims.filter(claim => 
          !claim.assignedTechnicians || claim.assignedTechnicians.length === 0
        );
      }
    }
    
    // Apply status filter
    if (statusFilter === "all") {
      return baseClaims;
    }
    return baseClaims.filter(
      (claim) => claim.status === statusFilter,
    );
  }, [claims, statusFilter, currentRole, activeTab, currentUser]);

  // Get base claims for counting based on role and tab
  const baseClaimsForCounting = useMemo(() => {
    if (currentRole === "Technician") {
      if (activeTab === "my-claims") {
        return claims.filter(claim => 
          claim.assignedTechnicians && claim.assignedTechnicians.includes(currentUser)
        );
      } else if (activeTab === "unassigned-claims") {
        return claims.filter(claim => 
          !claim.assignedTechnicians || claim.assignedTechnicians.length === 0
        );
      }
    }
    return claims;
  }, [claims, currentRole, activeTab, currentUser]);

  // Available status options for filtering
  const statusOptions = [
    {
      value: "all",
      label: "All Statuses",
      count: baseClaimsForCounting.length,
    },
    {
      value: "new",
      label: "New",
      count: baseClaimsForCounting.filter((c) => c.status === "new").length,
    },
    {
      value: "uncoded",
      label: "Uncoded",
      count: baseClaimsForCounting.filter((c) => c.status === "uncoded")
        .length,
    },
    {
      value: "in-progress",
      label: "In Progress",
      count: baseClaimsForCounting.filter((c) => c.status === "in-progress")
        .length,
    },
    {
      value: "categorized",
      label: "Categorized",
      count: baseClaimsForCounting.filter((c) => c.status === "categorized")
        .length,
    },
    {
      value: "assigned",
      label: "Assigned",
      count: baseClaimsForCounting.filter((c) => c.status === "assigned")
        .length,
    },
    {
      value: "on-hold",
      label: "On Hold",
      count: baseClaimsForCounting.filter((c) => c.status === "on-hold")
        .length,
    },
    {
      value: "needs-re-scan",
      label: "Needs Re-scan",
      count: baseClaimsForCounting.filter((c) => c.status === "needs-re-scan")
        .length,
    },
    {
      value: "rejected",
      label: "Rejected",
      count: baseClaimsForCounting.filter((c) => c.status === "rejected")
        .length,
    },
  ];

  const technicians = [
    "John Smith",
    "Jane Doe",
    "Mike Wilson",
    "Sarah Johnson",
    "Tom Brown",
    "Lisa Davis",
    "Chris Lee",
    "Amy Wang",
  ];

  const clearFilter = () => {
    setStatusFilter("all");
  };

  const getStatusBadge = (status: string) => {
    const statusMap = {
      new: { color: "bg-blue-100 text-blue-800", label: "New" },
      uncoded: {
        color: "bg-yellow-100 text-yellow-800",
        label: "Uncoded",
      },
      "in-progress": {
        color: "bg-orange-100 text-orange-800",
        label: "In Progress",
      },
      categorized: {
        color: "bg-green-100 text-green-800",
        label: "Categorized",
      },
      assigned: {
        color: "bg-purple-100 text-purple-800",
        label: "Assigned",
      },
      "on-hold": {
        color: "bg-gray-100 text-gray-800",
        label: "On Hold",
      },
      "needs-re-scan": {
        color: "bg-red-100 text-red-800",
        label: "Needs Re-scan",
      },
      rejected: {
        color: "bg-red-100 text-red-800",
        label: "Rejected",
      },
    };

    const statusInfo =
      statusMap[status as keyof typeof statusMap] ||
      statusMap.new;

    return (
      <Badge className={statusInfo.color}>
        {statusInfo.label}
      </Badge>
    );
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-600";
    if (confidence >= 75) return "text-yellow-600";
    return "text-red-600";
  };

  const handleViewClaim = (claimId: string) => {
    setViewingClaim(claimId);
  };

  const handleCreateTicket = () => {
    // Add ticket creation logic here
    console.log("Creating ticket:", {
      subject: ticketSubject,
      notes: ticketNotes,
    });
    setShowCreateTicket(false);
    setTicketSubject("");
    setTicketNotes("");
  };

  // Main content component for reuse
  const renderClaimsContent = () => (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card className="blue-card">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">
                  New Claims
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {
                    baseClaimsForCounting.filter((c) => c.status === "new")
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
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Awaiting Sorting
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {
                    baseClaimsForCounting.filter((c) => c.status === "uncoded")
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
              <User className="h-5 w-5 text-warning" />
              <div>
                <p className="text-sm text-muted-foreground">
                  In Progress
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {
                    baseClaimsForCounting.filter(
                      (c) => c.status === "in-progress",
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
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Categorized
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {
                    baseClaimsForCounting.filter(
                      (c) => c.status === "categorized",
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
              <UserCheck className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Assigned
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {
                    baseClaimsForCounting.filter(
                      (c) => c.status === "assigned",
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
              <XCircle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Need Attention
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {
                    baseClaimsForCounting.filter(
                      (c) =>
                        c.status === "on-hold" ||
                        c.status === "needs-re-scan" ||
                        c.status === "rejected",
                    ).length
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      {/* Filter Controls */}
      <div className="flex items-center justify-between bg-muted/30 p-4 rounded-lg">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">
              Filter by Status:
            </span>
          </div>
          <Select
            value={statusFilter}
            onValueChange={setStatusFilter}
          >
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                >
                  <div className="flex items-center justify-between w-full">
                    <span>{option.label}</span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      ({option.count})
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Active Filter Indicator */}
          {statusFilter !== "all" && (
            <div className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-md">
              <span className="text-sm font-medium">
                Status:{" "}
                {
                  statusOptions.find(
                    (opt) => opt.value === statusFilter,
                  )?.label
                }
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilter}
                className="h-4 w-4 p-0 hover:bg-primary/20"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="text-sm text-muted-foreground">
          Showing {filteredClaims.length} of {baseClaimsForCounting.length}{" "}
          claims
          {statusFilter !== "all" && (
            <span className="ml-1">
              (filtered by{" "}
              {
                statusOptions.find(
                  (opt) => opt.value === statusFilter,
                )?.label
              }
              )
            </span>
          )}
        </div>
      </div>
      {/* Intake Queue Table */}
      <Card className="blue-enhanced-card">
        <CardHeader>
          <CardTitle>
            {currentRole === "Technician" && activeTab === "my-claims" 
              ? "My Assigned Claims" 
              : currentRole === "Technician" && activeTab === "unassigned-claims"
              ? "Unassigned Claims"
              : "Individual Claims"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Claim ID</TableHead>
                <TableHead>Dealer</TableHead>
                <TableHead>Upload Date/Time</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>AI Suggestion</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClaims.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="text-center py-8 text-muted-foreground"
                  >
                    {currentRole === "Technician" && activeTab === "my-claims"
                      ? "No claims assigned to you"
                      : currentRole === "Technician" && activeTab === "unassigned-claims"
                      ? "No unassigned claims available"
                      : statusFilter !== "all"
                      ? `No claims found with status: ${statusOptions.find(opt => opt.value === statusFilter)?.label}`
                      : "No claims available"}
                  </TableCell>
                </TableRow>
              ) : (
                filteredClaims.map((claim) => (
                  <TableRow key={claim.id}>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Link
                          to={`#`}
                          className="font-medium text-primary hover:underline"
                          onClick={(e) => {
                            e.preventDefault();
                            handleViewClaim(claim.id);
                          }}
                        >
                          {claim.id}
                        </Link>
                        {claim.tickets.length > 0 && (
                          <Badge
                            variant="outline"
                            className="text-xs"
                          >
                            {claim.tickets.length} ticket
                            {claim.tickets.length > 1 ? "s" : ""}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{claim.dealer}</TableCell>
                    <TableCell className="text-sm">
                      {claim.uploadDateTime}
                    </TableCell>
                    <TableCell className="font-medium">
                      {claim.amount}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {claim.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(claim.status)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">
                          {claim.aiSuggestion}
                        </span>
                        <span
                          className={`text-xs ${getConfidenceColor(
                            claim.confidence,
                          )}`}
                        >
                          ({claim.confidence}%)
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {claim.assignedTechnicians.length >
                      0 ? (
                        <div className="space-y-1">
                          <div className="flex flex-wrap gap-1">
                            {claim.assignedTechnicians
                              .slice(0, 2)
                              .map((tech) => (
                                <Badge
                                  key={tech}
                                  variant="secondary"
                                  className="text-xs"
                                >
                                  {tech}
                                </Badge>
                              ))}
                            {claim.assignedTechnicians.length >
                              2 && (
                              <Badge
                                variant="outline"
                                className="text-xs"
                              >
                                +
                                {claim.assignedTechnicians
                                  .length - 2}{" "}
                                more
                              </Badge>
                            )}
                          </div>
                          {claim.aiAssigned && (
                            <div className="flex items-center space-x-1">
                              <Bot className="h-3 w-3 text-blue-500" />
                              <Badge
                                variant="secondary"
                                className="text-xs bg-blue-100 text-blue-700"
                              >
                                AI Assigned
                              </Badge>
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          Not assigned
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleViewClaim(claim.id)
                        }
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        {currentRole === "Technician" && activeTab === "my-claims" 
                          ? "Process" 
                          : "View"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Claims</h1>
          <p className="text-muted-foreground mt-2">
            {currentRole === "Technician" 
              ? "Review and process your assigned claims or view unassigned claims"
              : "Review and process individual claims through the sorting workflow: New → Uncoded → In Progress → Categorized → Assigned"}
          </p>
        </div>
      </div>

      {currentRole === "Technician" ? (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="my-claims">My Claims</TabsTrigger>
            <TabsTrigger value="unassigned-claims">Unassigned Claims</TabsTrigger>
          </TabsList>
          <TabsContent value="my-claims">
            {renderClaimsContent()}
          </TabsContent>
          <TabsContent value="unassigned-claims">
            {renderClaimsContent()}
          </TabsContent>
        </Tabs>
      ) : (
        renderClaimsContent()
      )}
    </div>
  );
}