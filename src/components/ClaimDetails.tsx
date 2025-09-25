import React, { useState, useRef, useCallback } from "react";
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
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "./ui/dialog";
import {
  CheckCircle,
  XCircle,
  FileText,
  AlertTriangle,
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
  Users,
  Minus,
  Save,
  Briefcase,
  ChevronLeft,
  Paperclip,
  ChevronRight,
  BookOpen,
  GripVertical,
  MessageCircle,
} from "lucide-react";
import { Maximize, X } from "lucide-react";

import { Link } from "react-router-dom";

interface ClaimDetailsProps {
  currentClaim: any;
  currentRole: string;
  currentUser?: string;
  onBackToQueue: () => void;
  onUpdateClaim: (claimId: string, updates: any) => void;
  availableTechnicians: string[];
}

export default function ClaimDetails({
  currentClaim,
  currentRole,
  currentUser = "John Smith",
  onBackToQueue,
  onUpdateClaim,
  availableTechnicians,
}: ClaimDetailsProps) {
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
      status: string;
    }>
  >([
    {
      id: "job-1",
      laborOperationCode: "LOP123",
      laborHours: "2.5",
      partNumberReplaced: "PN456",
      partCost: "150.00",
      failureCode: "FC789",
      repairNarrative: "Replaced faulty alternator.",
      recallCode: "RC001",
      vin: "1HGCM82633A123456",
      repairDate: "2025-09-10",
      internalNotes: "",
      poNumber: "PO1001",
      jobType: "Warranty",
      createdAt: "2025-09-10T09:00:00Z",
      createdBy: "technician1",
      status: "New",
    },
    {
      id: "job-2",
      laborOperationCode: "LOP789",
      laborHours: "1.2",
      partNumberReplaced: "PN321",
      partCost: "75.00",
      failureCode: "FC654",
      repairNarrative: "Replaced worn brake pads.",
      recallCode: "",
      vin: "2T1BURHE0JC123789",
      repairDate: "2025-09-12",
      internalNotes: "",
      poNumber: "PO1002",
      jobType: "Customer Pay",
      createdAt: "2025-09-12T14:30:00Z",
      createdBy: "technician2",
      status: "In Process",
    },
  ]);

  const [isVerified, setIsVerified] = useState(false);
  const [showTechnicianPopover, setShowTechnicianPopover] =
    useState(false);
  const [assignedTechnicians, setAssignedTechnicians] =
    useState<string[]>([]);
  const [selectedTechnician, setSelectedTechnician] =
    useState<string>("");
  const [selectedTechnicians, setSelectedTechnicians] =
    useState<string[]>([]);
  const [showRejectDialog, setShowRejectDialog] =
    useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [pendingStatusChange, setPendingStatusChange] =
    useState("");
  const [showTicketDialog, setShowTicketDialog] =
    useState(false);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketNotes, setTicketNotes] = useState("");
  const [newTicketMessage, setNewTicketMessage] = useState("");

  const [isEditingPdf, setIsEditingPdf] = useState(false);
  const [activeMenu, setActiveMenu] = useState("details");
  const [collapsed, setCollapsed] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(
    null,
  );
  // New state variables
  const [leftWidth, setLeftWidth] = useState(50); // Percentage
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(null);
  const [activeChat, setActiveChat] = useState<string | null>(
    null,
  );
  const [isPdfFullscreen, setIsPdfFullscreen] = useState(false);
  const wikiData = [
    {
      title: "Dealer Claim Guidelines",
      description:
        "Documentation outlining dealer responsibilities, claim submission steps, and compliance rules.",
    },
    {
      title: "Manufacturer Policies",
      description:
        "Official manufacturer instructions, warranty policies, and claim approval requirements.",
    },
    {
      title: "Technical References",
      description:
        "Service manuals, repair standards, and manufacturer-issued bulletins related to claim handling.",
    },
  ];

  // Add these handler functions
  const handleFullscreenPdf = () => {
    setIsPdfFullscreen(true);
  };

  const handleExitFullscreen = () => {
    setIsPdfFullscreen(false);
  };

  const [
    selectedConversationFile,
    setSelectedConversationFile,
  ] = useState<File | null>(null);
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]); // only one file
    }
  };
  // Mouse down handler to start dragging
  const handleMouseDown = useCallback((e) => {
    setIsDragging(true);
    e.preventDefault();
  }, []);

  // Mouse move handler to update column widths
  const handleMouseMove = useCallback(
    (e) => {
      if (!isDragging) return;

      const container = dragRef.current?.parentElement;
      if (!container) return;

      const containerRect = container.getBoundingClientRect();
      const newLeftWidth =
        ((e.clientX - containerRect.left) /
          containerRect.width) *
        100;

      // Constrain between 20% and 80%
      const constrainedWidth = Math.min(
        Math.max(newLeftWidth, 20),
        80,
      );
      setLeftWidth(constrainedWidth);
    },
    [isDragging],
  );

  // Mouse up handler to stop dragging
  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Initialize state based on current claim
  React.useEffect(() => {
    if (currentClaim) {
      // Auto-verify if status is assigned and technicians are assigned
      if (currentClaim.assignedTechnicians.length > 0) {
        setIsVerified(true);
        setAssignedTechnicians(
          currentClaim.assignedTechnicians,
        );
      } else {
        setIsVerified(false);
        setAssignedTechnicians(
          currentClaim.assignedTechnicians || [],
        );
      }

      setShowTechnicianPopover(false);
      setSelectedTechnician("");
      setSelectedType("");
    }
  }, [currentClaim]);
  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    } else {
      document.removeEventListener(
        "mousemove",
        handleMouseMove,
      );
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }

    return () => {
      document.removeEventListener(
        "mousemove",
        handleMouseMove,
      );
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return (
          <Badge className="bg-blue-500 text-white">New</Badge>
        );
      case "uncoded":
        return (
          <Badge className="bg-gray-500 text-white">
            Uncoded
          </Badge>
        );
      case "in-process":
        return (
          <Badge className="bg-yellow-500 text-white">
            In Process
          </Badge>
        );
      case "categorized":
        return (
          <Badge className="bg-green-500 text-white">
            Categorized
          </Badge>
        );
      case "assigned":
        return (
          <Badge className="bg-purple-600 text-white">
            Assigned
          </Badge>
        );
      case "on-hold":
        return (
          <Badge className="bg-orange-500 text-white">
            On Hold
          </Badge>
        );
      case "needs-re-scan":
        return (
          <Badge className="bg-pink-500 text-white">
            Needs Re-scan
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-500 text-white">
            Rejected
          </Badge>
        );
      case "awaiting-dealer-response":
        return (
          <Badge className="bg-indigo-500 text-white">
            Awaiting Dealer Response
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleEditPdf = () => {
    setIsEditingPdf(true);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-600";
    if (confidence >= 75) return "text-yellow-600";
    return "text-red-600";
  };

  const handleConfirm = () => {
    if (selectedType && currentClaim) {
      console.log(
        `Claim ${currentClaim.id} classified as ${selectedType}`,
      );
      // Update claim status or perform other actions
      onBackToQueue();
    }
  };

  const handleEscalate = () => {
    if (currentClaim) {
      console.log(
        `Claim ${currentClaim.id} escalated for manual review`,
      );
      onBackToQueue();
    }
  };

  const handleAddJob = () => {
    const requiredFields = [
      "laborOperationCode",
      "laborHours",
      "failureCode",
      "repairNarrative",
      "poNumber",
    ];
    const jobTypeRequiredFields = {
      parts: ["partNumberReplaced", "partCost"],
      recall: ["recallCode"],
    };

    // Check required fields for all jobs
    const missingRequired = requiredFields.some(
      (field) =>
        !newJobData[field as keyof typeof newJobData].trim(),
    );

    // Check job type specific required fields
    let missingJobTypeFields = false;
    if (newJobData.jobType === "parts") {
      missingJobTypeFields = jobTypeRequiredFields.parts.some(
        (field) =>
          !newJobData[field as keyof typeof newJobData].trim(),
      );
    } else if (newJobData.jobType === "recall") {
      missingJobTypeFields = jobTypeRequiredFields.recall.some(
        (field) =>
          !newJobData[field as keyof typeof newJobData].trim(),
      );
    }

    if (
      !missingRequired &&
      !missingJobTypeFields &&
      currentClaim
    ) {
      const newJob = {
        id: `JOB-${Date.now()}`,
        ...newJobData,
        createdAt: new Date().toLocaleString(),
        createdBy: "Current User",
        status: "New",
      };
      setJobs([...jobs, newJob]);
      setNewJobData({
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
        jobType: "all",
      });
      setShowAddJob(false);
    }
  };

  const handleJobDataChange = (
    field: string,
    value: string,
  ) => {
    setNewJobData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddTechnician = () => {
    if (
      selectedTechnician &&
      currentClaim &&
      !assignedTechnicians.includes(selectedTechnician)
    ) {
      const newTechnicians = [
        ...assignedTechnicians,
        selectedTechnician,
      ];
      setAssignedTechnicians(newTechnicians);
      setSelectedTechnician("");

      // Update the claim
      const updatedClaim = {
        ...currentClaim,
        assignedTechnicians: newTechnicians,
        status: "assigned", // Change status to assigned when technicians are assigned
        auditLogs: [
          ...currentClaim.auditLogs,
          {
            id: currentClaim.auditLogs.length + 1,
            action: "Technician Added",
            user: "Current User",
            timestamp: new Date().toLocaleString(),
            details: `Technician added: ${selectedTechnician}`,
          },
          {
            id: currentClaim.auditLogs.length + 2,
            action: "Status Changed",
            user: "Current User",
            timestamp: new Date().toLocaleString(),
            details: `Status changed to 'Assigned' - Technicians: ${newTechnicians.join(", ")}`,
          },
        ],
      };

      onUpdateClaim(currentClaim.id, updatedClaim);

      console.log(
        `Technician ${selectedTechnician} added to claim ${currentClaim.id}`,
      );
    }
  };

  const handleRemoveTechnician = (
    technicianToRemove: string,
  ) => {
    if (currentClaim) {
      const newTechnicians = assignedTechnicians.filter(
        (tech) => tech !== technicianToRemove,
      );
      setAssignedTechnicians(newTechnicians);

      // Update the claim
      const updatedClaim = {
        ...currentClaim,
        assignedTechnicians: newTechnicians,
        status:
          newTechnicians.length > 0
            ? "assigned"
            : "categorized", // Change status based on technician count
        auditLogs: [
          ...currentClaim.auditLogs,
          {
            id: currentClaim.auditLogs.length + 1,
            action: "Technician Removed",
            user: "Current User",
            timestamp: new Date().toLocaleString(),
            details: `Technician removed: ${technicianToRemove}`,
          },
          ...(newTechnicians.length === 0
            ? [
                {
                  id: currentClaim.auditLogs.length + 2,
                  action: "Status Changed",
                  user: "Current User",
                  timestamp: new Date().toLocaleString(),
                  details:
                    "Status changed from 'Assigned' to 'Categorized' - No technicians assigned",
                },
              ]
            : []),
        ],
      };

      onUpdateClaim(currentClaim.id, updatedClaim);

      console.log(
        `Technician ${technicianToRemove} removed from claim ${currentClaim.id}`,
      );
    }
  };

  const handleToggleTechnicianSelection = (
    technician: string,
  ) => {
    setSelectedTechnicians((prev) =>
      prev.includes(technician)
        ? prev.filter((tech) => tech !== technician)
        : [...prev, technician],
    );
  };

  const handleAssignSelectedTechnicians = () => {
    if (selectedTechnicians.length > 0 && currentClaim) {
      const technicianssToAdd = selectedTechnicians.filter(
        (tech) => !assignedTechnicians.includes(tech),
      );

      if (technicianssToAdd.length === 0) return;

      const newTechnicians = [
        ...assignedTechnicians,
        ...technicianssToAdd,
      ];
      setAssignedTechnicians(newTechnicians);
      setSelectedTechnicians([]);

      // Update the claim
      const updatedClaim = {
        ...currentClaim,
        assignedTechnicians: newTechnicians,
        status: "assigned", // Change status to assigned when technicians are assigned
        auditLogs: [
          ...currentClaim.auditLogs,
          {
            id: currentClaim.auditLogs.length + 1,
            action: "Multiple Technicians Added",
            user: "Current User",
            timestamp: new Date().toLocaleString(),
            details: `Technicians added: ${technicianssToAdd.join(", ")}`,
          },
          {
            id: currentClaim.auditLogs.length + 2,
            action: "Status Changed",
            user: "Current User",
            timestamp: new Date().toLocaleString(),
            details: `Status changed to 'Assigned' - Technicians: ${newTechnicians.join(", ")}`,
          },
        ],
      };

      onUpdateClaim(currentClaim.id, updatedClaim);

      console.log(
        `Multiple technicians ${technicianssToAdd.join(", ")} assigned to claim ${currentClaim.id}`,
      );
    }
  };

  const clearTechnicianSelection = () => {
    setSelectedTechnicians([]);
  };

  // Get valid next statuses based on current status
  const getValidNextStatuses = (currentStatus: string) => {
    switch (currentStatus) {
      case "new":
        return [
          "uncoded",
          "on-hold",
          "needs-re-scan",
          "rejected",
        ];
      case "uncoded":
        return [
          "in-process",
          "on-hold",
          "needs-re-scan",
          "rejected",
        ];
      case "in-process":
        return [
          "categorized",
          "on-hold",
          "needs-re-scan",
          "rejected",
        ];
      case "categorized":
        return ["assigned", "on-hold", "needs-re-scan"]; // Can be assigned to technicians
      case "assigned":
        return ["on-hold", "needs-re-scan"]; // Limited options once assigned
      case "on-hold":
        return [
          "uncoded",
          "in-process",
          "categorized",
          "assigned",
          "needs-re-scan",
          "rejected",
        ];
      case "needs-re-scan":
        return ["uncoded", "rejected"]; // After re-upload, goes back to uncoded
      case "rejected":
        return []; // Terminal state
      default:
        return [];
    }
  };

  const handleStatusChange = (newStatus: string) => {
    if (!currentClaim) return;

    const validStatuses = getValidNextStatuses(
      currentClaim.status,
    );
    if (!validStatuses.includes(newStatus)) {
      // Show error or prevent invalid transition
      console.warn(
        `Invalid status transition from ${currentClaim.status} to ${newStatus}`,
      );
      return;
    }

    if (newStatus === "rejected") {
      setPendingStatusChange(newStatus);
      setShowRejectDialog(true);
    } else {
      updateClaimStatus(newStatus);
    }
  };

  const updateClaimStatus = (
    newStatus: string,
    reason?: string,
  ) => {
    if (currentClaim) {
      const updatedClaim = {
        ...currentClaim,
        status: newStatus,
        ...(reason && { rejectReason: reason }),
        auditLogs: [
          ...currentClaim.auditLogs,
          {
            id: currentClaim.auditLogs.length + 1,
            action: "Status Changed",
            user: "Current User",
            timestamp: new Date().toLocaleString(),
            details: `Status changed from '${currentClaim.status}' to '${newStatus}'${reason ? `. Reason: ${reason}` : ""}`,
          },
        ],
      };

      onUpdateClaim(currentClaim.id, updatedClaim);
    }
  };

  const handleRejectSubmit = () => {
    if (rejectReason.trim()) {
      updateClaimStatus("rejected", rejectReason);
      setShowRejectDialog(false);
      setRejectReason("");
      setPendingStatusChange("");
    }
  };

  const handleSavePdfEdit = () => {
    setIsEditingPdf(false);
    // ... rest of function (removed setShowPdfEditDialog(false))
  };

  const handleCancelPdfEdit = () => {
    setIsEditingPdf(false);
  };

  const handleAddTechnicianSelf = (
    technician: string,
    claimId: string,
  ) => {
    const updatedClaim = {
      ...currentClaim,
      assignedTechnicians: [
        ...currentClaim.assignedTechnicians,
        "John Smith",
      ],
      status: "uncoded",
      auditLogs: [
        ...currentClaim.auditLogs,
        {
          id: currentClaim.auditLogs.length + 1,
          action: "Technician Self Assigned",
          user: "John Smith",
          timestamp: new Date().toLocaleString(),
          details: "John Smith self-assigned this claim",
        },
      ],
    };

    onUpdateClaim(claimId, updatedClaim);
  };

  const handleCreateTicket = () => {
    if (ticketSubject.trim() && currentClaim) {
      // Create a new conversation for the ticket
      const newConversationId = `CONV-${Date.now()}`;
      const newMessage = {
        id: `MSG-${Date.now()}`,
        sender: "John Smith",
        content: ticketSubject,
        file: selectedFile ? { name: selectedFile.name } : null,
        timestamp: new Date().toISOString(),
      };
      const newConversation = {
        conversationId: newConversationId,
        title: ticketSubject.trim(),
        dealerName: currentClaim.dealer,
        dateTime: new Date().toISOString(),
        messages: [newMessage],
        unreadSupport: 0,
      };
      const newAuditLog = {
        id: currentClaim.auditLogs.length + 1,
        action: "Question Raised",
        user: "John Smith",
        timestamp: new Date().toLocaleString(),
        details: selectedFile
          ? `${ticketSubject.trim()} (${selectedFile.name})`
          : ticketSubject.trim(),
      };

      const updatedClaim = {
        ...currentClaim,
        status: "awaiting-dealer-response",
        conversation: [
          ...(currentClaim.conversation || []),
          newConversation,
        ],
        auditLogs: [...currentClaim.auditLogs, newAuditLog],
      };

      onUpdateClaim(currentClaim.id, updatedClaim);

      // Reset form state
      setTicketSubject("");
      setSelectedFile(null);
      setShowTicketDialog(false);
      setActiveMenu("conversation");
      setActiveConversationId(newConversationId);
    }
  };

  // Add this handler inside your component (ClaimDetails)
  const handleStartWork = () => {
    if (currentClaim) {
      const updatedClaim = {
        ...currentClaim,
        status: "in-process", // or "InProcess" depending on your naming convention
        auditLogs: [
          ...currentClaim.auditLogs,
          {
            id: currentClaim.auditLogs.length + 1,
            action: "Work Started",
            user: currentUser,
            timestamp: new Date().toLocaleString(),
            details: `Claim ${currentClaim.id} marked as In Progress by ${currentUser}`,
          },
        ],
      };

      onUpdateClaim(currentClaim.id, updatedClaim);
    }
  };

  // Conversation UI state
  const [activeConversationId, setActiveConversationId] =
    useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [replyFile, setReplyFile] = useState<File | null>(null);
  const [
    showNewConversationDialog,
    setShowNewConversationDialog,
  ] = useState(false);
  const [newConversationTitle, setNewConversationTitle] =
    useState("");
  const [newConversationMessage, setNewConversationMessage] =
    useState("");

  // Conversation date filter state
  const [convFromDate, setConvFromDate] = useState("");
  const [convToDate, setConvToDate] = useState("");

  // Filtered conversations based on date
  const filteredConversations = (
    currentClaim.conversation || []
  ).filter((conv: any) => {
    if (!convFromDate && !convToDate) return true;
    const convDate = new Date(conv.dateTime);
    if (convFromDate && convToDate) {
      return (
        convDate >= new Date(convFromDate) &&
        convDate <= new Date(convToDate + "T23:59:59")
      );
    } else if (convFromDate) {
      return convDate >= new Date(convFromDate);
    } else if (convToDate) {
      return convDate <= new Date(convToDate + "T23:59:59");
    }
    return true;
  });

  // Helper to get active conversation object
  const activeConversation = activeConversationId
    ? currentClaim.conversation?.find(
        (conv: any) =>
          conv.conversationId === activeConversationId,
      )
    : null;

  // Handler for file upload in reply
  const handleReplyFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.files && e.target.files[0]) {
      setReplyFile(e.target.files[0]);
    }
  };

  // Handler for sending reply
  const handleSendReply = () => {
    if (!replyMessage.trim() || !activeConversation) return;
    // Add message to conversation
    const newMsg = {
      id: `MSG-${Date.now()}`,
      sender: "John Smith",
      content: replyMessage,
      file: replyFile ? { name: replyFile.name } : null,
      timestamp: new Date().toISOString(),
    };
    // Create activity log for reply
    const newAuditLog = {
      id: currentClaim.auditLogs.length + 1,
      action: "Conversation Reply",
      user: "John Smith",
      timestamp: new Date().toLocaleString(),
      details: replyFile
        ? `Replied to conversation '${activeConversation.title}': ${replyMessage} (File: ${replyFile.name})`
        : `Replied to conversation '${activeConversation.title}': ${replyMessage}`,
    };
    // Update claim's conversation messages and audit log
    const updatedConversations = currentClaim.conversation.map(
      (conv: any) =>
        conv.conversationId === activeConversationId
          ? {
              ...conv,
              messages: [...(conv.messages || []), newMsg],
            }
          : conv,
    );
    onUpdateClaim(currentClaim.id, {
      ...currentClaim,
      conversation: updatedConversations,
      auditLogs: [...currentClaim.auditLogs, newAuditLog],
    });
    setReplyMessage("");
    setReplyFile(null);
  };

  const handleCreateNewConversation = () => {
    if (!newConversationTitle.trim()) return;
    const newConv = {
      conversationId: `CONV-${Date.now()}`,
      title: newConversationTitle.trim(),
      dateTime: new Date().toISOString(),
      messages: newConversationMessage.trim()
        ? [
            {
              id: `MSG-${Date.now()}`,
              sender: currentUser,
              content: newConversationMessage.trim(),
              timestamp: new Date().toISOString(),
            },
          ]
        : [],
    };
    const updatedClaim = {
      ...currentClaim,
      conversation: [
        ...(currentClaim.conversation || []),
        newConv,
      ],
      auditLogs: [
        ...currentClaim.auditLogs,
        {
          id: currentClaim.auditLogs.length + 1,
          action: "Conversation Created",
          user: currentUser,
          timestamp: new Date().toLocaleString(),
          details: `New conversation '${newConversationTitle.trim()}' created`,
        },
      ],
    };
    onUpdateClaim(currentClaim.id, updatedClaim);
    setShowNewConversationDialog(false);
    setNewConversationTitle("");
    setNewConversationMessage("");
    setActiveConversationId(newConv.conversationId);
  };

  // Add missing state for caution dialog and message
  const [showCautionDialog, setShowCautionDialog] =
    useState(false);
  const [cautionMessage, setCautionMessage] = useState("");

  // Add missing handler for caution submit
  const handleCautionSubmit = () => {
    if (cautionMessage.trim() && currentClaim) {
      // Add caution note to claim
      const updatedClaim = {
        ...currentClaim,
        status: "awaiting-dealer-response",
        cautionNotes: Array.isArray(currentClaim.cautionNotes)
          ? [
              ...currentClaim.cautionNotes,
              cautionMessage.trim(),
            ]
          : [cautionMessage.trim()],
        auditLogs: [
          ...currentClaim.auditLogs,
          {
            id: currentClaim.auditLogs.length + 1,
            action: "Caution Issued",
            user: currentUser,
            timestamp: new Date().toLocaleString(),
            details: cautionMessage.trim(),
          },
        ],
      };
      onUpdateClaim(currentClaim.id, updatedClaim);
      setShowCautionDialog(false);
      setCautionMessage("");
      setActiveMenu("caution"); // Switch to caution menu
    }
  };

  if (!currentClaim) {
    return <div>Claim not found</div>;
  }
  const handleJobStatusChange = (
    jobId: string,
    newStatus: string,
  ) => {
    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === jobId ? { ...job, status: newStatus } : job,
      ),
    );
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        {/* Row 1: Back + Raise Question + Issue Caution */}
        <div className="flex items-center justify-between">
          {/* Back Button (left) */}
          <Button variant="outline" onClick={onBackToQueue}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Claims
          </Button>

          {/* Right side: Raise Question + Issue Caution */}
          <div className="flex gap-2">
            {currentRole === "Technician" &&
              currentClaim.assignedTechnicians.length > 0 &&
              currentClaim.assignedTechnicians.some(
                (tech) => tech === "John Smith",
              ) && (
                <>
                  <Button
                    variant="outline"
                    onClick={() => setShowTicketDialog(true)}
                  >
                    <MessageSquare className="h-3 w-3 mr-1" />
                    Raise Question to Dealer
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowCautionDialog(true)}
                  >
                    <AlertTriangle className="h-4 w-4 mr-1 text-yellow-600" />
                    Issue caution to dealer
                  </Button>
                </>
              )}
          </div>
        </div>

        {/* Row 2: Title/Sub + Right Actions */}
        <div className="flex items-center justify-between">
          {/* Left side: Title + Subtitle */}
          <div>
            <h1 className="text-3xl">
              Claim Details - {currentClaim.id}{" "}
              {getStatusBadge(currentClaim.status)}
            </h1>
            <p className="text-muted-foreground mt-2">
              Review and process individual claim information.
            </p>
          </div>

          {/* Right side: Status + Actions */}
          <div className="flex items-center gap-2">
            {/* Start Work (Technician + uncoded) */}
            {currentRole === "Technician" &&
              currentClaim.status === "uncoded" && (
                <Button onClick={handleStartWork}>
                  Start Work
                </Button>
              )}

            {/* Manage Technicians (only if already assigned) */}
            {currentRole === "Technician" &&
              currentClaim.assignedTechnicians.length > 0 &&
              currentClaim.assignedTechnicians.some(
                (tech) => tech === "John Smith",
              ) && (
                <Button
                  disabled={!isVerified}
                  onClick={() =>
                    setShowTechnicianPopover(
                      !showTechnicianPopover,
                    )
                  }
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Manage Technicians
                </Button>
              )}

            {/* Self Assign (Technician + no assigned techs) */}
            {currentRole === "Technician" &&
              currentClaim.assignedTechnicians.length === 0 && (
                <Button
                  onClick={() =>
                    handleAddTechnicianSelf(
                      currentUser,
                      currentClaim.id,
                    )
                  }
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <UserCheck className="h-4 w-4 mr-2" />
                  Self Assign
                </Button>
              )}
            {/* Custom Popover Content */}
            {showTechnicianPopover && (
              <div className="absolute top-full right-0 mt-2 w-[480px] bg-popover border border-border rounded-lg shadow-lg z-50 p-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">
                      Technician Management
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Assign multiple technicians to this claim.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {/* Currently Assigned Technicians */}
                    <div className="space-y-2">
                      <p className="text-sm font-medium">
                        Currently Assigned (
                        {assignedTechnicians.length}):
                      </p>
                      {assignedTechnicians.length > 0 ? (
                        <div className="max-h-32 overflow-y-auto space-y-2">
                          {assignedTechnicians.map((tech) => (
                            <div
                              key={tech}
                              className="flex items-center justify-between p-2 bg-muted rounded-md"
                            >
                              <span className="text-sm">
                                {tech}
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  handleRemoveTechnician(tech)
                                }
                                className="h-6 w-6 p-0 hover:bg-destructive hover:text-destructive-foreground"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          No technicians assigned
                        </p>
                      )}
                    </div>

                    {/* Bulk Selection for Multiple Technicians */}
                    <div className="space-y-3 pt-2 border-t">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">
                          Select Multiple Technicians:
                        </label>
                        {selectedTechnicians.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearTechnicianSelection}
                            className="text-xs"
                          >
                            Clear Selection
                          </Button>
                        )}
                      </div>

                      <div className="max-h-40 overflow-y-auto space-y-2 border rounded-md p-2">
                        {availableTechnicians
                          .filter(
                            (tech) =>
                              !assignedTechnicians.includes(
                                tech,
                              ),
                          )
                          .map((tech) => (
                            <div
                              key={tech}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={`tech-${tech}`}
                                checked={selectedTechnicians.includes(
                                  tech,
                                )}
                                onCheckedChange={() =>
                                  handleToggleTechnicianSelection(
                                    tech,
                                  )
                                }
                              />
                              <label
                                htmlFor={`tech-${tech}`}
                                className="text-sm cursor-pointer flex-1"
                              >
                                {tech}
                              </label>
                            </div>
                          ))}
                        {availableTechnicians.filter(
                          (tech) =>
                            !assignedTechnicians.includes(tech),
                        ).length === 0 && (
                          <p className="text-sm text-muted-foreground text-center py-2">
                            All technicians are already assigned
                          </p>
                        )}
                      </div>

                      {selectedTechnicians.length > 0 && (
                        <div className="p-2 bg-muted rounded-md">
                          <p className="text-xs text-muted-foreground">
                            Selected:{" "}
                            {selectedTechnicians.join(", ")}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-2 pt-2">
                      {/* Bulk Assignment Button */}
                      <Button
                        onClick={
                          handleAssignSelectedTechnicians
                        }
                        disabled={
                          selectedTechnicians.length === 0
                        }
                        className="flex-1"
                        variant={
                          selectedTechnicians.length > 0
                            ? "default"
                            : "secondary"
                        }
                      >
                        <Users className="h-4 w-4 mr-2" />
                        Assign Selected (
                        {selectedTechnicians.length})
                      </Button>
                    </div>

                    <div className="flex justify-end pt-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSelectedTechnician("");
                          setSelectedTechnicians([]);
                          setShowTechnicianPopover(false);
                        }}
                        size="sm"
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex h-screen">
        {/* Sidebar */}
        <div
          className={`bg-gray-100 border-r transition-all duration-300 ${
            collapsed ? "w-14" : "w-56"
          } flex flex-col`}
        >
          <div className="flex-1 p-2 space-y-2">
            {/* Collapse Button */}

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="w-full hover:bg-gray-200 rounded"
            >
              {collapsed ? <ChevronRight /> : <ChevronLeft />}
            </button>

            <button
              title="Claim Details"
              style={{ cursor: "pointer" }}
              className={`flex items-center w-full p-2 rounded hover:bg-gray-200 ${
                activeMenu === "details"
                  ? "bg-gray-300 font-semibold"
                  : ""
              }`}
              onClick={() => setActiveMenu("details")}
            >
              <FileText className="h-4 w-4" />
              {!collapsed && (
                <span className="ml-2">Claim Details</span>
              )}
            </button>

            <button
              title="Jobs"
              style={{ cursor: "pointer" }}
              className={`flex items-center w-full p-2 rounded hover:bg-gray-200 ${
                activeMenu === "jobs"
                  ? "bg-gray-300 font-semibold"
                  : ""
              }`}
              onClick={() => setActiveMenu("jobs")}
            >
              <Briefcase className="h-4 w-4" />
              {!collapsed && <span className="ml-2">Jobs</span>}
            </button>
            <button
              title="Activity Log"
              style={{ cursor: "pointer" }}
              className={`flex items-center w-full p-2 rounded hover:bg-gray-200 ${
                activeMenu === "audit"
                  ? "bg-gray-300 font-semibold"
                  : ""
              }`}
              onClick={() => setActiveMenu("audit")}
            >
              <Clock className="h-4 w-4" />
              {!collapsed && (
                <span className="ml-2">Activity Log</span>
              )}
            </button>

            <button
              title="Conversations"
              style={{ cursor: "pointer" }}
              className={`relative flex items-center w-full p-2 rounded hover:bg-gray-200 ${
                activeMenu === "conversation"
                  ? "bg-gray-300 font-semibold"
                  : ""
              }`}
              onClick={() => setActiveMenu("conversation")}
            >
              {/* Icon wrapper */}
              <div className="relative">
                <MessageSquare className="h-4 w-4" />

                {(currentClaim.conversation?.reduce(
                  (total: number, conv: any) =>
                    total + (conv.unreadSupport ?? 0),
                  0,
                ) ?? 0) > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-semibold rounded-full px-1.5 py-0.5">
                    {currentClaim.conversation.reduce(
                      (total: number, conv: any) =>
                        total + (conv.unreadSupport ?? 0),
                      0,
                    )}
                  </span>
                )}
              </div>

              {!collapsed && (
                <span className="ml-2">Conversations</span>
              )}
            </button>

            <button
              title="Wiki"
              style={{ cursor: "pointer" }}
              className={`flex items-center w-full p-2 rounded hover:bg-gray-200 ${
                activeMenu === "wiki"
                  ? "bg-gray-300 font-semibold"
                  : ""
              }`}
              onClick={() => setActiveMenu("wiki")}
            >
              <BookOpen className="h-4 w-4" />
              {!collapsed && <span className="ml-2">Wiki</span>}
            </button>

            {/* New Caution Menu Item */}
            <button
              title="Caution"
              style={{ cursor: "pointer" }}
              className={`flex items-center w-full p-2 rounded hover:bg-gray-200 ${
                activeMenu === "caution"
                  ? "bg-gray-300 font-semibold"
                  : ""
              }`}
              onClick={() => setActiveMenu("caution")}
            >
              <AlertTriangle className="h-4 w-4 " />
              {!collapsed && (
                <span className="ml-2">Caution</span>
              )}
            </button>
          </div>
        </div>
        {/* Content */}

        <div
          className="flex-1 p-4 overflow-y-auto relative"
          style={{ backgroundColor: "white" }}
        >
          {/* Fullscreen PDF Viewer */}
          {isPdfFullscreen ? (
            <div className="absolute inset-0 bg-white z-50 flex flex-col">
              {/* Fullscreen Header */}
              <div className="flex items-center justify-between p-4 border-b bg-white">
                <div className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span className="font-medium">
                    Claim Document - {currentClaim.roNumber}
                  </span>
                  {isEditingPdf && (
                    <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                      Edit Mode
                    </Badge>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  {!isEditingPdf ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleEditPdf}
                    >
                      <Edit className="h-4 w-4" />
                      <span>Edit PDF</span>
                    </Button>
                  ) : (
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCancelPdfEdit}
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSavePdfEdit}
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                    </div>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExitFullscreen}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Exit Fullscreen
                  </Button>
                </div>
              </div>

              {/* Fullscreen PDF Content */}
              <div className="flex-1 p-4">
                <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center relative">
                  {!isEditingPdf ? (
                    <embed
                      src={`https://docs.google.com/gview?url=${encodeURIComponent(
                        "https://ai102str6717263.blob.core.windows.net/assets/45/BaseResume/100441%20-%20Bill%20Kay%20Honda.pdf",
                      )}&embedded=true`}
                      type="application/pdf"
                      className="w-full h-full rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-full bg-white rounded-lg overflow-hidden relative">
                      <img
                        src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c..."
                        className="w-full h-full object-cover"
                        alt="Document preview"
                      />
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border">
                        <div className="flex items-center space-x-2">
                          <Edit className="h-4 w-4 text-blue-600" />
                          <div>
                            <p className="text-sm font-medium text-gray-800">
                              Document Editor
                            </p>
                            <p className="text-xs text-gray-600">
                              Make your edits and save when
                              ready
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Verification Checkbox in Fullscreen */}
                {!(
                  currentRole === "Technician" &&
                  currentClaim.assignedTechnicians.length === 0
                ) && (
                  <div className="mt-4 pt-4 border-t bg-white p-4 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="verification-check-fullscreen"
                        checked={isVerified}
                        onCheckedChange={(checked) =>
                          setIsVerified(!!checked)
                        }
                      />
                      <label
                        htmlFor="verification-check-fullscreen"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I have reviewed and verified the claim
                        document
                      </label>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 ml-6">
                      {currentClaim.status === "assigned"
                        ? "Document already verified for assigned claim"
                        : "Verification required to enable technician management"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Normal Two-column layout */
            <div className="relative flex gap-4 h-[800px]">
              {/* Left Column with dynamic width */}
              <div
                className="transition-all duration-200 ease-in-out"
                style={{ width: `${leftWidth}%` }}
              >
                <div className="col-span-1">
                  {activeMenu === "details" && (
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 mt-2">
                      <Card className="blue-enhanced-card">
                        <CardContent className="mt-2">
                          {/* Claim Information */}
                          <div className="grid grid-cols-2 gap-4 mt-4">
                            <div>
                              <label className="text-sm font-medium text-muted-foreground">
                                Claim ID
                              </label>
                              <p className="text-lg">
                                {currentClaim.id}
                              </p>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-muted-foreground">
                                RO Number
                              </label>
                              <p className="text-lg">
                                {currentClaim.roNumber}
                              </p>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-muted-foreground">
                                Dealer
                              </label>
                              <p className="text-lg">
                                {currentClaim.dealer}
                              </p>
                            </div>

                            <div>
                              <label className="text-sm font-medium text-muted-foreground">
                                Status
                              </label>
                              <div className="flex items-center space-x-2 mt-1">
                                {getStatusBadge(
                                  currentClaim.status,
                                )}
                              </div>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-muted-foreground">
                                Upload Date
                              </label>
                              <p className="text-lg">
                                {
                                  currentClaim.uploadDateTime.split(
                                    " ",
                                  )[0]
                                }
                              </p>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-muted-foreground">
                                Last Punch Date
                              </label>
                              <p className="text-lg">
                                {currentClaim.lastPunchDate}
                              </p>
                            </div>

                            {/* Assigned Technicians */}
                            {currentClaim.assignedTechnicians
                              .length > 0 && (
                              <div className="col-span-2">
                                <label className="text-sm font-medium text-muted-foreground">
                                  Assigned Technicians (
                                  {
                                    currentClaim
                                      .assignedTechnicians
                                      .length
                                  }
                                  )
                                </label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                  {currentClaim.assignedTechnicians.map(
                                    (tech) => (
                                      <div
                                        key={tech}
                                        className="flex items-center space-x-2 p-2 bg-purple-50 border border-purple-200 rounded-lg"
                                      >
                                        <UserCheck className="h-4 w-4 text-purple-600" />
                                        <span className="text-sm font-medium text-purple-800">
                                          {tech}
                                        </span>
                                        {currentClaim.aiAssigned && (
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
                                    ),
                                  )}
                                </div>
                              </div>
                            )}

                            {/* AI Assignment Note */}
                            {currentClaim.aiAssigned && (
                              <div className="col-span-2 mt-2">
                                <div className="flex items-start space-x-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                  <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <p className="text-sm font-medium text-amber-800">
                                      AI-Generated Information
                                    </p>
                                    <p className="text-xs text-amber-700 mt-1">
                                      These values are fetched
                                      from AI. Please verify all
                                      information for accuracy
                                      before proceeding.
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Classification */}
                          <Card className="mt-6 shadow-sm border rounded-xl">
                            <CardHeader>
                              <CardTitle className="text-base">
                                Classification
                              </CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">
                                  AI Suggested Classification:
                                </span>
                                <Badge className="bg-blue-500 text-white">
                                  {currentClaim.aiSuggestion}
                                </Badge>
                              </div>

                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">
                                  Confidence Level:
                                </span>
                                <span
                                  className={`font-medium ${getConfidenceColor(
                                    currentClaim.confidence,
                                  )}`}
                                >
                                  {currentClaim.confidence}%
                                </span>
                              </div>

                              <div className="border-t pt-4">
                                <label className="text-sm font-medium text-muted-foreground">
                                  Manual Classification
                                </label>
                                <Select
                                  value={selectedType}
                                  onValueChange={
                                    setSelectedType
                                  }
                                  disabled={
                                    currentClaim.status ===
                                    "assigned"
                                  }
                                >
                                  <SelectTrigger className="mt-2">
                                    <SelectValue
                                      placeholder={
                                        currentClaim.status ===
                                        "assigned"
                                          ? "Classification completed"
                                          : "Choose classification..."
                                      }
                                    />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="recall">
                                      Recall
                                    </SelectItem>
                                    <SelectItem value="standard">
                                      Standard
                                    </SelectItem>
                                    <SelectItem value="complex">
                                      Complex
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </CardContent>

                            <CardFooter className="flex space-x-2">
                              <Button
                                onClick={handleConfirm}
                                disabled={
                                  !selectedType ||
                                  currentClaim.status ===
                                    "assigned"
                                }
                                className="flex-1"
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                {currentClaim.status ===
                                "assigned"
                                  ? "Classification Complete"
                                  : "Confirm Classification"}
                              </Button>
                              <Button
                                variant="outline"
                                onClick={handleEscalate}
                                disabled={
                                  currentClaim.status ===
                                  "assigned"
                                }
                                className="flex-1"
                              >
                                <AlertTriangle className="h-4 w-4 mr-2" />
                                Escalate
                              </Button>
                            </CardFooter>
                          </Card>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {activeMenu === "jobs" && (
                    <div>
                      <Card className="shadow-sm border rounded-xl mt-2">
                        <CardContent className="mt-2">
                          <div className="space-y-4">
                            {/* Header with Add Job button */}
                            <div className="flex justify-between items-center">
                              <h4 className="font-medium">
                                Associated Jobs
                              </h4>
                              {!(
                                currentRole === "Technician" &&
                                currentClaim.assignedTechnicians
                                  .length === 0
                              ) && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    setShowAddJob(!showAddJob)
                                  }
                                >
                                  {showAddJob
                                    ? "Close"
                                    : "Add Job"}
                                </Button>
                              )}
                            </div>

                            {/* Inline Add Job form (instead of dialog) */}
                            {showAddJob && (
                              <div className="border rounded-lg p-4 bg-[var(--dialog-bg)] text-[var(--dialog-text)] space-y-6">
                                {/* Job Type Selection */}
                                <div>
                                  <label className="text-sm font-medium text-muted-foreground mb-3 block">
                                    Job Type
                                  </label>
                                  <RadioGroup
                                    value={newJobData.jobType}
                                    onValueChange={(value) =>
                                      handleJobDataChange(
                                        "jobType",
                                        value,
                                      )
                                    }
                                    className="flex space-x-6"
                                  >
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem
                                        value="all"
                                        id="job-all"
                                      />
                                      <label
                                        htmlFor="job-all"
                                        className="text-sm cursor-pointer"
                                      >
                                        All Jobs
                                      </label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem
                                        value="parts"
                                        id="job-parts"
                                      />
                                      <label
                                        htmlFor="job-parts"
                                        className="text-sm cursor-pointer"
                                      >
                                        Jobs with Parts
                                      </label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <RadioGroupItem
                                        value="recall"
                                        id="job-recall"
                                      />
                                      <label
                                        htmlFor="job-recall"
                                        className="text-sm cursor-pointer"
                                      >
                                        Recall-related Jobs
                                      </label>
                                    </div>
                                  </RadioGroup>
                                </div>

                                {/* Job Fields Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  {/* Labor Operation Code */}
                                  <div>
                                    <label className="text-sm font-medium text-muted-foreground">
                                      Labor Operation Code *
                                    </label>
                                    <Input
                                      value={
                                        newJobData.laborOperationCode
                                      }
                                      onChange={(e) =>
                                        handleJobDataChange(
                                          "laborOperationCode",
                                          e.target.value,
                                        )
                                      }
                                      placeholder="Manufacturer-required code"
                                      className="mt-1"
                                    />
                                  </div>

                                  {/* Labor Hours */}
                                  <div>
                                    <label className="text-sm font-medium text-muted-foreground">
                                      Labor Hours *
                                    </label>
                                    <Input
                                      type="number"
                                      step="0.1"
                                      value={
                                        newJobData.laborHours
                                      }
                                      onChange={(e) =>
                                        handleJobDataChange(
                                          "laborHours",
                                          e.target.value,
                                        )
                                      }
                                      placeholder="Number of hours for job"
                                      className="mt-1"
                                    />
                                  </div>

                                  {/* Conditional Part Number */}
                                  {(newJobData.jobType ===
                                    "parts" ||
                                    newJobData.jobType ===
                                      "all") && (
                                    <div>
                                      <label className="text-sm font-medium text-muted-foreground">
                                        Part Number Replaced{" "}
                                        {newJobData.jobType ===
                                        "parts"
                                          ? "*"
                                          : ""}
                                      </label>
                                      <Input
                                        value={
                                          newJobData.partNumberReplaced
                                        }
                                        onChange={(e) =>
                                          handleJobDataChange(
                                            "partNumberReplaced",
                                            e.target.value,
                                          )
                                        }
                                        placeholder="May have multiple entries"
                                        className="mt-1"
                                      />
                                    </div>
                                  )}

                                  {/* Conditional Part Cost */}
                                  {(newJobData.jobType ===
                                    "parts" ||
                                    newJobData.jobType ===
                                      "all") && (
                                    <div>
                                      <label className="text-sm font-medium text-muted-foreground">
                                        Part Cost{" "}
                                        {newJobData.jobType ===
                                        "parts"
                                          ? "*"
                                          : ""}
                                      </label>
                                      <Input
                                        type="number"
                                        step="0.01"
                                        value={
                                          newJobData.partCost
                                        }
                                        onChange={(e) =>
                                          handleJobDataChange(
                                            "partCost",
                                            e.target.value,
                                          )
                                        }
                                        placeholder="Numeric input"
                                        className="mt-1"
                                      />
                                    </div>
                                  )}

                                  {/* Failure Code */}
                                  <div>
                                    <label className="text-sm font-medium text-muted-foreground">
                                      Failure Code *
                                    </label>
                                    <Input
                                      value={
                                        newJobData.failureCode
                                      }
                                      onChange={(e) =>
                                        handleJobDataChange(
                                          "failureCode",
                                          e.target.value,
                                        )
                                      }
                                      placeholder="Reason/cause for job"
                                      className="mt-1"
                                    />
                                  </div>

                                  {/* Conditional Recall Code */}
                                  {(newJobData.jobType ===
                                    "recall" ||
                                    newJobData.jobType ===
                                      "all") && (
                                    <div>
                                      <label className="text-sm font-medium text-muted-foreground">
                                        Recall Code{" "}
                                        {newJobData.jobType ===
                                        "recall"
                                          ? "*"
                                          : ""}
                                      </label>
                                      <Input
                                        value={
                                          newJobData.recallCode
                                        }
                                        onChange={(e) =>
                                          handleJobDataChange(
                                            "recallCode",
                                            e.target.value,
                                          )
                                        }
                                        placeholder="Triggered conditionally"
                                        className="mt-1"
                                      />
                                    </div>
                                  )}

                                  {/* VIN */}
                                  <div>
                                    <label className="text-sm font-medium text-muted-foreground">
                                      VIN
                                    </label>
                                    <Input
                                      value={newJobData.vin}
                                      onChange={(e) =>
                                        handleJobDataChange(
                                          "vin",
                                          e.target.value,
                                        )
                                      }
                                      placeholder="Pulled from claim/VIN lookup"
                                      className="mt-1"
                                    />
                                  </div>

                                  {/* Repair Date */}
                                  <div>
                                    <label className="text-sm font-medium text-muted-foreground">
                                      Repair Date
                                    </label>
                                    <Input
                                      type="date"
                                      value={
                                        newJobData.repairDate
                                      }
                                      onChange={(e) =>
                                        handleJobDataChange(
                                          "repairDate",
                                          e.target.value,
                                        )
                                      }
                                      className="mt-1"
                                    />
                                  </div>

                                  {/* PO Number */}
                                  <div>
                                    <label className="text-sm font-medium text-muted-foreground">
                                      PO Number *
                                    </label>
                                    <Input
                                      value={
                                        newJobData.poNumber
                                      }
                                      onChange={(e) =>
                                        handleJobDataChange(
                                          "poNumber",
                                          e.target.value,
                                        )
                                      }
                                      placeholder="For identification/tracking"
                                      className="mt-1"
                                    />
                                  </div>
                                </div>

                                {/* Repair Narrative */}
                                <div>
                                  <label className="text-sm font-medium text-muted-foreground">
                                    Repair Narrative *
                                  </label>
                                  <Textarea
                                    value={
                                      newJobData.repairNarrative
                                    }
                                    onChange={(e) =>
                                      handleJobDataChange(
                                        "repairNarrative",
                                        e.target.value,
                                      )
                                    }
                                    placeholder="Free text description of repair work"
                                    rows={3}
                                    className="mt-1"
                                  />
                                </div>

                                {/* Internal Notes */}
                                <div>
                                  <label className="text-sm font-medium text-muted-foreground">
                                    Internal Notes
                                  </label>
                                  <Textarea
                                    value={
                                      newJobData.internalNotes
                                    }
                                    onChange={(e) =>
                                      handleJobDataChange(
                                        "internalNotes",
                                        e.target.value,
                                      )
                                    }
                                    placeholder="For tech/QA use only"
                                    rows={2}
                                    className="mt-1"
                                  />
                                </div>

                                {/* Footer Buttons */}
                                <div className="flex justify-end space-x-2 pt-4 border-t">
                                  <Button
                                    onClick={handleAddJob}
                                    disabled={
                                      !newJobData.laborOperationCode.trim() ||
                                      !newJobData.laborHours.trim() ||
                                      !newJobData.failureCode.trim() ||
                                      !newJobData.repairNarrative.trim() ||
                                      !newJobData.poNumber.trim() ||
                                      (newJobData.jobType ===
                                        "parts" &&
                                        (!newJobData.partNumberReplaced.trim() ||
                                          !newJobData.partCost.trim())) ||
                                      (newJobData.jobType ===
                                        "recall" &&
                                        !newJobData.recallCode.trim())
                                    }
                                  >
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Save Job
                                  </Button>
                                  <Button
                                    variant="outline"
                                    onClick={() =>
                                      setShowAddJob(false)
                                    }
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            )}

                            {/* Empty state */}
                            {jobs.length === 0 &&
                              !showAddJob && (
                                <p className="text-muted-foreground text-sm">
                                  No jobs associated with this
                                  claim yet.
                                </p>
                              )}

                            {/* Jobs list */}
                            {!showAddJob &&
                              jobs.map((job) => (
                                <Card
                                  key={job.id}
                                  className="p-4"
                                >
                                  <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                      {/* Left section */}
                                      <div className="space-y-1">
                                        <h5 className="font-medium">
                                          Job {job.id}{" "}
                                        </h5>
                                        <div className="flex items-center space-x-2">
                                          <Badge
                                            variant="outline"
                                            className="text-xs"
                                          >
                                            {job.jobType ===
                                            "all"
                                              ? "General"
                                              : job.jobType ===
                                                  "parts"
                                                ? "Parts Job"
                                                : "Recall Job"}
                                          </Badge>
                                          <span className="text-xs text-muted-foreground">
                                            {job.laborHours}h
                                          </span>
                                        </div>
                                      </div>

                                      {/* Right section: Message + Badge */}
                                      <div className="flex items-center space-x-2">
                                        <MessageCircle
                                          className="h-6 w-6 text-primary cursor-pointer"
                                          onClick={() => {
                                            // Check if a conversation with job.id as title already exists
                                            const existingConv =
                                              (
                                                currentClaim.conversation ||
                                                []
                                              ).find(
                                                (conv: any) =>
                                                  conv.title ===
                                                  job.id,
                                              );
                                            if (existingConv) {
                                              setActiveMenu(
                                                "conversation",
                                              );
                                              setActiveConversationId(
                                                existingConv.conversationId,
                                              );
                                            } else {
                                              // Create a new conversation with job.id as title
                                              const newConv = {
                                                conversationId: `CONV-${Date.now()}`,
                                                title: job.id,
                                                dateTime:
                                                  new Date().toISOString(),
                                                messages: [],
                                              };
                                              const updatedClaim =
                                                {
                                                  ...currentClaim,
                                                  conversation:
                                                    [
                                                      ...(currentClaim.conversation ||
                                                        []),
                                                      newConv,
                                                    ],
                                                  auditLogs: [
                                                    ...currentClaim.auditLogs,
                                                    {
                                                      id:
                                                        currentClaim
                                                          .auditLogs
                                                          .length +
                                                        1,
                                                      action:
                                                        "Conversation Created",
                                                      user: currentUser,
                                                      timestamp:
                                                        new Date().toLocaleString(),
                                                      details: `New conversation '${job.id}' created`,
                                                    },
                                                  ],
                                                };
                                              onUpdateClaim(
                                                currentClaim.id,
                                                updatedClaim,
                                              );
                                              setActiveMenu(
                                                "conversation",
                                              );
                                              setActiveConversationId(
                                                newConv.conversationId,
                                              );
                                            }
                                          }}
                                        />
                                        <Badge
                                          variant="outline"
                                          className="text-xs"
                                        >
                                          {job.id}
                                        </Badge>
                                      </div>
                                    </div>

                                    {/* Job Status Dropdown */}
                                    <div className="flex items-center gap-2">
                                      <label className="text-xs font-medium text-muted-foreground">
                                        Status:
                                      </label>
                                      <Select
                                        value={job.status}
                                        onValueChange={(
                                          value,
                                        ) =>
                                          handleJobStatusChange(
                                            job.id,
                                            value,
                                          )
                                        }
                                      >
                                        <SelectTrigger className="w-40">
                                          <SelectValue placeholder="Select status..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="New">
                                            New
                                          </SelectItem>
                                          <SelectItem value="In Process">
                                            In Process
                                          </SelectItem>
                                          <SelectItem value="Awaiting Dealer Response">
                                            Awaiting Dealer
                                            Response
                                          </SelectItem>
                                          <SelectItem value="Completed">
                                            Completed
                                          </SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                      <div>
                                        <label className="text-xs font-medium text-muted-foreground">
                                          Labor Operation Code
                                        </label>
                                        <p>
                                          {
                                            job.laborOperationCode
                                          }
                                        </p>
                                      </div>
                                      <div>
                                        <label className="text-xs font-medium text-muted-foreground">
                                          Failure Code
                                        </label>
                                        <p>{job.failureCode}</p>
                                      </div>
                                      {job.partNumberReplaced && (
                                        <div>
                                          <label className="text-xs font-medium text-muted-foreground">
                                            Part Number
                                          </label>
                                          <p>
                                            {
                                              job.partNumberReplaced
                                            }
                                          </p>
                                        </div>
                                      )}
                                      {job.partCost && (
                                        <div>
                                          <label className="text-xs font-medium text-muted-foreground">
                                            Part Cost
                                          </label>
                                          <p>${job.partCost}</p>
                                        </div>
                                      )}
                                      {job.recallCode && (
                                        <div>
                                          <label className="text-xs font-medium text-muted-foreground">
                                            Recall Code
                                          </label>
                                          <p>
                                            {job.recallCode}
                                          </p>
                                        </div>
                                      )}
                                      {job.vin && (
                                        <div>
                                          <label className="text-xs font-medium text-muted-foreground">
                                            VIN
                                          </label>
                                          <p>{job.vin}</p>
                                        </div>
                                      )}
                                      {job.repairDate && (
                                        <div>
                                          <label className="text-xs font-medium text-muted-foreground">
                                            Repair Date
                                          </label>
                                          <p>
                                            {job.repairDate}
                                          </p>
                                        </div>
                                      )}
                                      <div>
                                        <label className="text-xs font-medium text-muted-foreground">
                                          PO Number
                                        </label>
                                        <p>{job.poNumber}</p>
                                      </div>
                                    </div>

                                    {job.repairNarrative && (
                                      <div>
                                        <label className="text-xs font-medium text-muted-foreground">
                                          Repair Narrative
                                        </label>
                                        <p className="text-sm text-muted-foreground mt-1">
                                          {job.repairNarrative}
                                        </p>
                                      </div>
                                    )}

                                    {job.internalNotes && (
                                      <div className="bg-muted p-3 rounded-md">
                                        <label className="text-xs font-medium text-muted-foreground">
                                          Internal Notes
                                        </label>
                                        <p className="text-sm text-muted-foreground mt-1">
                                          {job.internalNotes}
                                        </p>
                                      </div>
                                    )}

                                    <div className="flex items-center space-x-4 text-xs text-muted-foreground pt-2 border-t">
                                      <span>
                                        Created by:{" "}
                                        {job.createdBy}
                                      </span>
                                      <span>
                                        {job.createdAt}
                                      </span>
                                    </div>
                                  </div>
                                </Card>
                              ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {activeMenu === "audit" && (
                    <div>
                      {/* Audit Logs Section */}
                      <Card className="mt-2">
                        <CardContent className="mt-2">
                          <h4 className="font-medium mb-2">
                            Activity Log
                          </h4>
                          {currentClaim.auditLogs.length ===
                          0 ? (
                            <p className="text-sm text-muted-foreground">
                              No audit logs available for this
                              claim.
                            </p>
                          ) : (
                            <div className="space-y-3">
                              {[...currentClaim.auditLogs]
                                .sort(
                                  (a, b) =>
                                    new Date(
                                      b.timestamp,
                                    ).getTime() -
                                    new Date(
                                      a.timestamp,
                                    ).getTime(),
                                )
                                .map((log) => (
                                  <Card
                                    key={log.id}
                                    className="p-3"
                                  >
                                    <div className="flex justify-between items-start">
                                      <div className="space-y-1">
                                        <div className="flex items-center space-x-2">
                                          <Badge
                                            variant="outline"
                                            className="text-xs"
                                          >
                                            {log.action}
                                          </Badge>
                                          <span className="text-sm font-medium">
                                            {log.user}
                                          </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                          {log.details}
                                        </p>
                                      </div>
                                      <span className="text-xs text-muted-foreground">
                                        {log.timestamp}
                                      </span>
                                    </div>
                                  </Card>
                                ))}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {activeMenu === "conversation" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between mb-2">
                        <h2 className="text-lg font-semibold">
                          Claim Conversations
                        </h2>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setShowNewConversationDialog(true)
                          }
                          className="ml-auto"
                        >
                          + New Conversation
                        </Button>
                      </div>
                      {/* Date Filter UI */}
                      <div className="flex gap-2 items-center mb-2">
                        <label className="text-sm font-medium">
                          From:
                        </label>
                        <Input
                          type="date"
                          value={convFromDate}
                          onChange={(e) =>
                            setConvFromDate(e.target.value)
                          }
                          className="w-36"
                        />
                        <label className="text-sm font-medium">
                          To:
                        </label>
                        <Input
                          type="date"
                          value={convToDate}
                          onChange={(e) =>
                            setConvToDate(e.target.value)
                          }
                          className="w-36"
                        />
                        {(convFromDate || convToDate) && (
                          <Button
                            className="border"
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setConvFromDate("");
                              setConvToDate("");
                            }}
                          >
                            Clear Date
                          </Button>
                        )}
                      </div>
                      {/* New Conversation Dialog */}
                      <Dialog
                        open={showNewConversationDialog}
                        onOpenChange={
                          setShowNewConversationDialog
                        }
                      >
                        <DialogContent className="sm:max-w-md bg-[var(--dialog-bg)] text-[var(--dialog-text)]">
                          <DialogHeader>
                            <DialogTitle>
                              Start New Conversation
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 py-2">
                            <div>
                              <label className="text-sm font-medium text-muted-foreground">
                                Title
                              </label>
                              <Input
                                value={newConversationTitle}
                                onChange={(e) =>
                                  setNewConversationTitle(
                                    e.target.value,
                                  )
                                }
                                placeholder="Conversation subject/title"
                                className="mt-1"
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button
                              variant="outline"
                              onClick={() =>
                                setShowNewConversationDialog(
                                  false,
                                )
                              }
                            >
                              Cancel
                            </Button>
                            <Button
                              onClick={
                                handleCreateNewConversation
                              }
                              disabled={
                                !newConversationTitle.trim()
                              }
                              className="bg-blue-500 hover:bg-blue-600 text-white"
                            >
                              Create
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      {/* If a conversation is selected, show its messages */}
                      {activeConversationId &&
                      activeConversation ? (
                        <div className="rounded-lg border shadow-sm bg-white flex flex-col h-[500px]">
                          {/* Header */}
                          <div className="flex items-center justify-between border-b p-4">
                            <Button
                              variant="link"
                              className="text-blue-700 px-0"
                              onClick={() =>
                                setActiveConversationId(null)
                              }
                            >
                              <ChevronLeft className="h-4 w-4 mr-1 inline" />{" "}
                              Back
                            </Button>
                            <span className="font-semibold text-base">
                              {activeConversation.title}
                            </span>
                          </div>
                          {/* Messages */}
                          <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {(activeConversation.messages || [])
                              .length > 0 ? (
                              activeConversation.messages.map(
                                (msg: any) => {
                                  const isResponse =
                                    msg.sender === "John Smith"; // adjust condition

                                  return (
                                    <div
                                      key={msg.id}
                                      className={`flex ${isResponse ? "justify-end" : "justify-start"}`}
                                    >
                                      <div
                                        className={`inline-block px-4 py-3 max-w-xs md:max-w-md break-words ${
                                          isResponse
                                            ? "bg-blue-500 text-white rounded-2xl"
                                            : "bg-gray-100 text-gray-900 rounded-2xl"
                                        }`}
                                      >
                                        {/* Sender */}
                                        <div className="text-xs opacity-80 mb-1">
                                          {msg.sender}
                                        </div>

                                        {/* Content */}
                                        <div className="text-sm">
                                          {msg.content}
                                        </div>

                                        {/* File */}
                                        {msg.file && (
                                          <div className="mt-2 flex items-center space-x-2">
                                            <Paperclip className="h-4 w-4 opacity-80" />
                                            <span className="text-xs">
                                              {msg.file.name}
                                            </span>
                                          </div>
                                        )}

                                        {/* Timestamp */}
                                        <div
                                          className={`text-sm mt-2 opacity-70 text-right`}
                                        >
                                          {new Date(
                                            msg.timestamp,
                                          ).toLocaleString()}
                                        </div>
                                      </div>
                                    </div>
                                  );
                                },
                              )
                            ) : (
                              <div className="text-sm text-muted-foreground">
                                No messages yet.
                              </div>
                            )}
                          </div>

                          {/* Reply UI */}
                          <div className="border-t p-4 flex items-center gap-2 bg-white">
                            <input
                              type="file"
                              accept=".pdf,image/*"
                              onChange={handleReplyFileUpload}
                              className="hidden"
                              id="reply-file-upload"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              asChild
                            >
                              <label
                                htmlFor="reply-file-upload"
                                className="cursor-pointer flex items-center"
                              >
                                <Paperclip className="h-4 w-4 mr-2" />{" "}
                                Attach
                              </label>
                            </Button>
                            <Textarea
                              value={replyMessage}
                              onChange={(e) =>
                                setReplyMessage(e.target.value)
                              }
                              placeholder="Type your message..."
                              className="flex-1 min-h-[40px]"
                            />
                            <Button
                              onClick={handleSendReply}
                              disabled={!replyMessage.trim()}
                              className="bg-blue-500 hover:bg-blue-600 text-white"
                            >
                              <MessageSquare className="h-4 w-4 mr-2" />{" "}
                              Send
                            </Button>
                          </div>
                          {/* File preview */}
                          {replyFile && (
                            <div className="px-4 pb-2 flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <FileText className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">
                                  {replyFile.name}
                                </span>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                  setReplyFile(null)
                                }
                              >
                                ✕
                              </Button>
                            </div>
                          )}
                        </div>
                      ) : (
                        // Conversation list
                        <div className="space-y-3">
                          {filteredConversations &&
                          filteredConversations.length > 0 ? (
                            [...filteredConversations]
                              .sort(
                                (a: any, b: any) =>
                                  new Date(
                                    b.dateTime,
                                  ).getTime() -
                                  new Date(
                                    a.dateTime,
                                  ).getTime(),
                              )
                              .map((conv: any) => (
                                <div
                                  key={conv.conversationId}
                                  className="p-4 border rounded-lg shadow-sm cursor-pointer hover:bg-gray-50"
                                  onClick={() => {
                                    setActiveConversationId(
                                      conv.conversationId,
                                    );
                                    // Optionally mark as read
                                    if (
                                      conv.unreadSupport &&
                                      conv.unreadSupport > 0
                                    ) {
                                      const updatedConversations =
                                        currentClaim.conversation.map(
                                          (c: any) =>
                                            c.conversationId ===
                                            conv.conversationId
                                              ? {
                                                  ...c,
                                                  unreadSupport: 0,
                                                }
                                              : c,
                                        );
                                      onUpdateClaim(
                                        currentClaim.id,
                                        {
                                          ...currentClaim,
                                          conversation:
                                            updatedConversations,
                                        },
                                      );
                                    }
                                  }}
                                >
                                  <div className="flex items-center justify-between w-full pb-2 mb-2">
                                    <div className="flex items-center gap-2">
                                      <h3 className="font-medium text-base">
                                        {conv.title}
                                      </h3>
                                      {(conv.unreadSupport ??
                                        0) > 0 && (
                                        <span className="bg-blue-500 text-white text-xs font-semibold rounded-full px-2 py-0.5">
                                          {conv.unreadSupport}
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-xs text-muted-foreground">
                                      {new Date(
                                        conv.dateTime,
                                      ).toLocaleString()}
                                    </span>
                                  </div>
                                </div>
                              ))
                          ) : (
                            <p className="text-sm text-muted-foreground">
                              No conversations available for
                              this claim.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {activeMenu === "wiki" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-2">
                        Wiki
                      </h2>
                      <div className="p-4 border rounded bg-white shadow-sm">
                        <ul className="list-disc ml-5 mt-2 text-sm text-gray-600 space-y-2">
                          {wikiData.map((item, index) => (
                            <li key={index}>
                              <span className="font-medium">
                                {item.title}:{" "}
                              </span>
                              {item.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeMenu === "caution" && (
                    <Card className="shadow-sm border rounded-xl">
                      <CardHeader className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-5 w-5 text-yellow-600" />
                          <CardTitle className="text-lg font-semibold text-yellow-800">
                            Claim Caution Notes
                          </CardTitle>
                        </div>
                        {Array.isArray(
                          currentClaim.cautionNotes,
                        ) &&
                          currentClaim.cautionNotes.length >
                            0 && (
                            <Badge
                              variant="secondary"
                              className="bg-yellow-100 text-yellow-800"
                            >
                              {currentClaim.cautionNotes.length}
                            </Badge>
                          )}
                      </CardHeader>

                      <CardContent>
                        {Array.isArray(
                          currentClaim.cautionNotes,
                        ) &&
                        currentClaim.cautionNotes.length > 0 ? (
                          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                            {currentClaim.cautionNotes.map(
                              (note: string, idx: number) => (
                                <div
                                  key={idx}
                                  className="p-3 border border-yellow-200 bg-yellow-50 rounded-lg flex items-start gap-2 shadow-sm"
                                >
                                  <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                                  <span className="text-sm text-yellow-900 leading-relaxed">
                                    {note}
                                  </span>
                                </div>
                              ),
                            )}
                          </div>
                        ) : (
                          <div className="text-center py-6 text-sm text-muted-foreground">
                            <AlertTriangle className="h-5 w-5 mx-auto mb-2 text-yellow-500" />
                            No caution notes for this claim.
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
              {/* Draggable Divider */}
              <div
                ref={dragRef}
                className={`w-1 bg-gray-300 hover:bg-blue-500 cursor-col-resize transition-colors flex items-center justify-center group ${
                  isDragging ? "bg-blue-500" : ""
                }`}
                onMouseDown={handleMouseDown}
              >
                <GripVertical className="w-4 h-4 text-gray-400 group-hover:text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Right column - PDF Viewer */}
              <div
                className="transition-all duration-200 ease-in-out"
                style={{ width: `${100 - leftWidth}%` }}
              >
                <Card className="h-[600px] mt-2 blue-enhanced-card">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <FileText className="h-5 w-5" />
                        <span>
                          Claim Document -{" "}
                          {currentClaim.roNumber}
                        </span>
                        {isEditingPdf && (
                          <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                            Edit Mode
                          </Badge>
                        )}
                      </CardTitle>
                      <div className="flex items-center space-x-2">
                        {!isEditingPdf ? (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleEditPdf}
                          >
                            <Edit className="h-4 w-4" />
                            <span>Edit PDF</span>
                          </Button>
                        ) : (
                          <div className="flex space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={handleCancelPdfEdit}
                            >
                              Cancel
                            </Button>
                            <Button
                              size="sm"
                              onClick={handleSavePdfEdit}
                            >
                              <Save className="h-4 w-4 mr-2" />
                              Save
                            </Button>
                          </div>
                        )}
                        {/* Fullscreen Button */}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleFullscreenPdf}
                        >
                          <Maximize className="h-4 w-4 mr-2" />
                          Fullscreen
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="h-full">
                    <div className="w-full h-[420px] bg-muted rounded-lg flex items-center justify-center relative">
                      {!isEditingPdf ? (
                        <embed
                          src={`https://docs.google.com/gview?url=${encodeURIComponent(
                            "https://ai102str6717263.blob.core.windows.net/assets/45/BaseResume/100441%20-%20Bill%20Kay%20Honda.pdf",
                          )}&embedded=true`}
                          type="application/pdf"
                          className="w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full bg-white rounded-lg overflow-hidden relative">
                          <img
                            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c..."
                            className="w-full h-full object-cover"
                            alt="Document preview"
                          />
                          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border">
                            <div className="flex items-center space-x-2">
                              <Edit className="h-4 w-4 text-blue-600" />
                              <div>
                                <p className="text-sm font-medium text-gray-800">
                                  Document Editor
                                </p>
                                <p className="text-xs text-gray-600">
                                  Make your edits and save when
                                  ready
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Verification Checkbox */}
                    {!(
                      currentRole === "Technician" &&
                      currentClaim.assignedTechnicians
                        .length === 0
                    ) && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="verification-check"
                            checked={isVerified}
                            onCheckedChange={(checked) =>
                              setIsVerified(!!checked)
                            }
                          />
                          <label
                            htmlFor="verification-check"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            I have reviewed and verified the
                            claim document{" "}
                          </label>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 ml-6">
                          {currentClaim.status === "assigned"
                            ? "Document already verified for assigned claim"
                            : "Verification required to enable technician management"}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reject Reason Dialog */}
      <Dialog
        open={showRejectDialog}
        onOpenChange={setShowRejectDialog}
      >
        <DialogContent className="sm:max-w-md bg-[var(--dialog-bg)] text-[var(--dialog-text)]">
          <DialogHeader>
            <DialogTitle>Reject Claim</DialogTitle>
            <DialogDescription className="text-[var(--dialog-subtext)]">
              Please provide a reason for rejecting this claim.
              This information will be logged and communicated
              to the relevant parties.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Reason for Rejection
              </label>
              <Textarea
                value={rejectReason}
                onChange={(e) =>
                  setRejectReason(e.target.value)
                }
                placeholder="Enter detailed reason for rejection..."
                className="mt-2 min-h-[100px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowRejectDialog(false);
                setRejectReason("");
                setPendingStatusChange("");
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleRejectSubmit}
              disabled={!rejectReason.trim()}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Reject Claim
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Ticket Dialog */}
      <Dialog
        open={showTicketDialog}
        onOpenChange={setShowTicketDialog}
      >
        <DialogContent className="sm:max-w-md bg-[var(--dialog-bg)] text-[var(--dialog-text)]">
          <DialogHeader>
            <DialogTitle>Raise Question to Dealer</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Messsage
              </label>
              <Textarea
                value={ticketSubject}
                onChange={(e) =>
                  setTicketSubject(e.target.value)
                }
                placeholder="Enter ticket subject..."
                className="mt-2 min-h-[100px]"
              />
              {/* File Upload */}
              <div>
                <div className="flex items-center space-x-2 mt-2">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <Button variant="ghost" size="sm" asChild>
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer"
                    >
                      <Paperclip className="h-4 w-4 mr-2" />
                      Attach File
                    </label>
                  </Button>
                </div>

                {/* File Preview */}
                {selectedFile && (
                  <div className="mt-3 flex items-center justify-between border p-2 rounded">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {selectedFile.name}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                    >
                      ✕
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowTicketDialog(false);
                setTicketSubject("");
                setTicketNotes("");
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateTicket}
              disabled={!ticketSubject.trim()}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Caution Dialog */}
      <Dialog
        open={showCautionDialog}
        onOpenChange={setShowCautionDialog}
      >
        <DialogContent className="sm:max-w-md bg-[var(--dialog-bg)] text-[var(--dialog-text)]">
          <DialogHeader>
            <DialogTitle>Issue Caution to Dealer</DialogTitle>
            <DialogDescription className="text-[var(--dialog-subtext)]">
              Please specify what you want to caution the dealer
              about for this claim. This will be logged and
              communicated.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">
                Caution Message
              </label>
              <Textarea
                value={cautionMessage}
                onChange={(e) =>
                  setCautionMessage(e.target.value)
                }
                placeholder="Enter caution details..."
                className="mt-2 min-h-[100px]"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowCautionDialog(false);
                setCautionMessage("");
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCautionSubmit}
              disabled={!cautionMessage.trim()}
              className="bg-yellow-500 hover:bg-yellow-600 text-white"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Issue Caution
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}