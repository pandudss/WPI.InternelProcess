import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
    ResizablePanelGroup,
    ResizablePanel,
    ResizableHandle,
} from "./ui/resizable";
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
    Maximize,
    X,
} from "lucide-react";
import PDFViewer from "./PDFViewer";

interface ClaimDetailsProps {
    currentRole: string;
    currentUser?: string;
}

// Mock data - in a real app this would come from your data source
const mockClaim = {
    id: "CLM-2024-001",
    claimNumber: "AUTO-2024-001234",
    status: "in-process",
    customerName: "John Doe",
    vehicleInfo: "2022 Honda Accord",
    dateCreated: "2024-01-15",
    assignedTechnicians: ["Jane Smith", "Bob Johnson"],
    amount: "$4,500.00",
    description: "Rear-end collision damage to bumper and trunk",
    auditLogs: [
        {
            id: 1,
            action: "Claim Created",
            user: "System",
            timestamp: "2024-01-15 09:00:00",
            details: "Initial claim submission",
        },
        {
            id: 2,
            action: "Status Changed",
            user: "Admin",
            timestamp: "2024-01-15 10:30:00",
            details: "Status changed from 'New' to 'In Process'",
        },
    ],
    messages: [
        {
            id: "MSG-1",
            sender: "Jane Smith",
            content: "Initial assessment completed. Damage appears to be within estimate range.",
            timestamp: "2024-01-16 14:30:00",
            file: null,
        },
        {
            id: "MSG-2", 
            sender: "John Doe",
            content: "When can I expect repairs to begin?",
            timestamp: "2024-01-17 09:15:00",
            file: null,
        },
    ],
    conversation: [
        {
            conversationId: "CONV-1",
            title: "Damage Assessment Discussion",
            participants: ["Jane Smith", "Bob Johnson", "John Doe"],
            messages: [
                {
                    id: "MSG-CONV-1",
                    sender: "Jane Smith",
                    content: "Initial damage assessment shows impact to rear bumper, trunk lid, and potential frame damage.",
                    timestamp: "2024-01-16T14:30:00Z",
                    file: null,
                },
                {
                    id: "MSG-CONV-2",
                    sender: "Bob Johnson", 
                    content: "I've reviewed the photos. Frame damage appears minimal. Should be repairable.",
                    timestamp: "2024-01-16T15:45:00Z",
                    file: null,
                },
            ],
        },
        {
            conversationId: "CONV-2",
            title: "Parts Availability",
            participants: ["Jane Smith", "Parts Supplier"],
            messages: [
                {
                    id: "MSG-CONV-3",
                    sender: "Jane Smith",
                    content: "Need availability check for 2022 Honda Accord rear bumper and trunk lid.",
                    timestamp: "2024-01-17T10:00:00Z",
                    file: null,
                },
            ],
        },
    ],
};

const availableTechnicians = [
    "Jane Smith",
    "Bob Johnson", 
    "Mike Wilson",
    "Sarah Davis",
    "Tom Anderson",
];

export default function ClaimDetails({ currentRole, currentUser = "John Smith" }: ClaimDetailsProps) {
    const { claimId } = useParams();
    const navigate = useNavigate();
    
    // Use mock data - in real app, fetch based on claimId
    const currentClaim = mockClaim;
    
    const [activeMenu, setActiveMenu] = useState("details");
    const [isPdfFullscreen, setIsPdfFullscreen] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [ticketSubject, setTicketSubject] = useState("");
    const [showTicketDialog, setShowTicketDialog] = useState(false);
    
    // Conversation state
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    const [replyMessage, setReplyMessage] = useState("");
    const [replyFile, setReplyFile] = useState<File | null>(null);
    const [showNewConversationDialog, setShowNewConversationDialog] = useState(false);
    const [newConversationTitle, setNewConversationTitle] = useState("");
    const [newConversationMessage, setNewConversationMessage] = useState("");

    const onBackToQueue = () => {
        navigate("/intake-queue");
    };

    const onUpdateClaim = (claimId: string, updates: any) => {
        // In a real app, this would update the claim in your data store
        console.log("Updating claim:", claimId, updates);
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "new":
                return <Badge className="bg-blue-500 text-white">New</Badge>;
            case "uncoded":
                return <Badge className="bg-gray-500 text-white">Uncoded</Badge>;
            case "in-process":
                return <Badge className="bg-yellow-500 text-white">In Process</Badge>;
            case "categorized":
                return <Badge className="bg-green-500 text-white">Categorized</Badge>;
            case "assigned":
                return <Badge className="bg-purple-600 text-white">Assigned</Badge>;
            case "on-hold":
                return <Badge className="bg-orange-500 text-white">On Hold</Badge>;
            case "needs-re-scan":
                return <Badge className="bg-pink-500 text-white">Needs Re-scan</Badge>;
            case "rejected":
                return <Badge className="bg-red-500 text-white">Rejected</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const handleFullscreenPdf = () => {
        setIsPdfFullscreen(true);
    };

    const handleExitFullscreen = () => {
        setIsPdfFullscreen(false);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleCreateTicket = () => {
        if (ticketSubject.trim() && currentClaim) {
            const newMessage = {
                id: `MSG-${Date.now()}`,
                sender: currentUser,
                content: ticketSubject,
                file: selectedFile ? { name: selectedFile.name } : null,
                timestamp: new Date().toLocaleString(),
            };

            // In a real app, this would update the claim
            console.log("Creating ticket:", newMessage);

            // Reset form state
            setTicketSubject("");
            setSelectedFile(null);
            setShowTicketDialog(false);
            setActiveMenu("conversation");
        }
    };

    // Get active conversation object
    const activeConversation = activeConversationId
        ? currentClaim.conversation?.find(
            (conv: any) => conv.conversationId === activeConversationId
        )
        : null;

    const handleReplyFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setReplyFile(e.target.files[0]);
        }
    };

    const handleSendReply = () => {
        if (!replyMessage.trim() || !activeConversation) return;
        
        const newMsg = {
            id: `MSG-${Date.now()}`,
            sender: currentUser,
            content: replyMessage,
            file: replyFile ? { name: replyFile.name } : null,
            timestamp: new Date().toISOString(),
        };

        // In a real app, this would update the conversation
        console.log("Sending reply:", newMsg);

        // Reset form
        setReplyMessage("");
        setReplyFile(null);
    };

    const handleStartNewConversation = () => {
        if (!newConversationTitle.trim() || !newConversationMessage.trim()) return;

        const newConversation = {
            conversationId: `CONV-${Date.now()}`,
            title: newConversationTitle,
            participants: [currentUser],
            messages: [
                {
                    id: `MSG-${Date.now()}`,
                    sender: currentUser,
                    content: newConversationMessage,
                    timestamp: new Date().toISOString(),
                    file: null,
                },
            ],
        };

        // In a real app, this would update the claim
        console.log("Starting new conversation:", newConversation);

        // Reset form
        setNewConversationTitle("");
        setNewConversationMessage("");
        setShowNewConversationDialog(false);
    };

    if (!currentClaim) {
        return (
            <div className="p-6">
                <Card className="card-enhanced">
                    <CardContent className="p-6">
                        <div className="text-center">
                            <AlertTriangle className="mx-auto h-12 w-12 text-yellow-500 mb-4" />
                            <h3>Claim Not Found</h3>
                            <p className="text-muted-foreground mb-4">
                                The requested claim could not be found.
                            </p>
                            <Button onClick={onBackToQueue} variant="outline">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Back to Queue
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="p-6 h-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <Button onClick={onBackToQueue} variant="outline" size="sm">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Queue
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold">Claim Details</h1>
                        <p className="text-muted-foreground">
                            {currentClaim.claimNumber} • {currentClaim.customerName}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {getStatusBadge(currentClaim.status)}
                    <Button onClick={() => setShowTicketDialog(true)} variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        New Message
                    </Button>
                </div>
            </div>

            {/* Resizable Layout */}
            <div className="h-[calc(100vh-200px)]">
                <ResizablePanelGroup direction="horizontal" className="h-full rounded-lg border">
                    {/* Left Panel - PDF Viewer */}
                    <ResizablePanel defaultSize={50} minSize={30}>
                        <Card className="h-full rounded-none border-0">
                            <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg">Document Viewer</CardTitle>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={handleFullscreenPdf}
                                        >
                                            <Maximize className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-0 h-[calc(100%-80px)]">
                                <div className="h-full bg-gray-50 rounded-lg m-4 flex items-center justify-center">
                                    <div className="text-center">
                                        <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                                            Document Preview
                                        </h3>
                                        <p className="text-gray-500 mb-4">
                                            Claim documents and images will appear here
                                        </p>
                                        <Button variant="outline">
                                            <FileText className="w-4 h-4 mr-2" />
                                            Upload Document
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </ResizablePanel>

                    <ResizableHandle withHandle />

                    {/* Right Panel - Claim Details & Messages */}
                    <ResizablePanel defaultSize={50} minSize={30}>
                        <Card className="h-full rounded-none border-0">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-4 border-b">
                                    {["details", "conversation", "history"].map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveMenu(tab)}
                                            className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors ${
                                                activeMenu === tab
                                                    ? "border-primary text-primary"
                                                    : "border-transparent text-muted-foreground hover:text-foreground"
                                            }`}
                                        >
                                            {tab === "details" && "Claim Details"}
                                            {tab === "conversation" && "Messages"}
                                            {tab === "history" && "Activity Log"}
                                        </button>
                                    ))}
                                </div>
                            </CardHeader>
                            <CardContent className="p-4 h-[calc(100%-80px)] overflow-y-auto">
                                {/* Claim Details Tab */}
                                {activeMenu === "details" && (
                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-lg font-medium mb-4">Claim Information</h3>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <Label className="text-sm font-medium text-muted-foreground">
                                                        Claim Number
                                                    </Label>
                                                    <p className="text-sm">{currentClaim.claimNumber}</p>
                                                </div>
                                                <div>
                                                    <Label className="text-sm font-medium text-muted-foreground">
                                                        Customer
                                                    </Label>
                                                    <p className="text-sm">{currentClaim.customerName}</p>
                                                </div>
                                                <div>
                                                    <Label className="text-sm font-medium text-muted-foreground">
                                                        Vehicle
                                                    </Label>
                                                    <p className="text-sm">{currentClaim.vehicleInfo}</p>
                                                </div>
                                                <div>
                                                    <Label className="text-sm font-medium text-muted-foreground">
                                                        Amount
                                                    </Label>
                                                    <p className="text-sm font-semibold">{currentClaim.amount}</p>
                                                </div>
                                                <div className="col-span-2">
                                                    <Label className="text-sm font-medium text-muted-foreground">
                                                        Description
                                                    </Label>
                                                    <p className="text-sm">{currentClaim.description}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-medium mb-4">Assigned Technicians</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {currentClaim.assignedTechnicians.map((tech) => (
                                                    <Badge key={tech} variant="secondary">
                                                        <User className="w-3 h-3 mr-1" />
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="flex gap-2">
                                            <Button>
                                                <Save className="w-4 h-4 mr-2" />
                                                Save Changes
                                            </Button>
                                            <Button variant="outline">
                                                <Edit className="w-4 h-4 mr-2" />
                                                Edit Claim
                                            </Button>
                                        </div>
                                    </div>
                                )}

                                {/* Messages Tab */}
                                {activeMenu === "conversation" && (
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-lg font-medium">Conversations</h3>
                                            <Button
                                                onClick={() => setShowNewConversationDialog(true)}
                                                size="sm"
                                            >
                                                <Plus className="w-4 h-4 mr-2" />
                                                New Conversation
                                            </Button>
                                        </div>

                                        {/* Conversations List */}
                                        {!activeConversationId && (
                                            <div className="space-y-2">
                                                {currentClaim.conversation?.map((conv: any) => (
                                                    <Card
                                                        key={conv.conversationId}
                                                        className="cursor-pointer hover:bg-accent transition-colors"
                                                        onClick={() => setActiveConversationId(conv.conversationId)}
                                                    >
                                                        <CardContent className="p-4">
                                                            <div className="flex items-start justify-between">
                                                                <div>
                                                                    <h4 className="font-medium">{conv.title}</h4>
                                                                    <p className="text-sm text-muted-foreground">
                                                                        {conv.participants.join(", ")}
                                                                    </p>
                                                                    <p className="text-sm text-muted-foreground mt-1">
                                                                        {conv.messages?.length || 0} messages
                                                                    </p>
                                                                </div>
                                                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                ))}

                                                {(!currentClaim.conversation || currentClaim.conversation.length === 0) && (
                                                    <div className="text-center py-8">
                                                        <MessageSquare className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                                                        <h4 className="text-lg font-medium text-gray-900 mb-2">
                                                            No conversations yet
                                                        </h4>
                                                        <p className="text-gray-500 mb-4">
                                                            Start a conversation to collaborate on this claim
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Active Conversation */}
                                        {activeConversationId && activeConversation && (
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => setActiveConversationId(null)}
                                                    >
                                                        <ChevronLeft className="w-4 h-4" />
                                                        Back
                                                    </Button>
                                                    <div>
                                                        <h4 className="font-medium">{activeConversation.title}</h4>
                                                        <p className="text-sm text-muted-foreground">
                                                            {activeConversation.participants.join(", ")}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="space-y-3 max-h-96 overflow-y-auto">
                                                    {activeConversation.messages?.map((msg: any) => (
                                                        <div key={msg.id} className="flex gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                                                <User className="w-4 h-4" />
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="flex items-center gap-2 mb-1">
                                                                    <span className="font-medium text-sm">
                                                                        {msg.sender}
                                                                    </span>
                                                                    <span className="text-xs text-muted-foreground">
                                                                        {new Date(msg.timestamp).toLocaleString()}
                                                                    </span>
                                                                </div>
                                                                <p className="text-sm">{msg.content}</p>
                                                                {msg.file && (
                                                                    <div className="flex items-center gap-2 mt-2 p-2 bg-muted rounded">
                                                                        <Paperclip className="w-4 h-4" />
                                                                        <span className="text-sm">{msg.file.name}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="border-t pt-4">
                                                    <div className="space-y-3">
                                                        <Textarea
                                                            placeholder="Type your reply..."
                                                            value={replyMessage}
                                                            onChange={(e) => setReplyMessage(e.target.value)}
                                                        />
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-2">
                                                                <input
                                                                    type="file"
                                                                    id="reply-file"
                                                                    className="hidden"
                                                                    onChange={handleReplyFileUpload}
                                                                />
                                                                <Label
                                                                    htmlFor="reply-file"
                                                                    className="cursor-pointer text-sm text-muted-foreground hover:text-foreground"
                                                                >
                                                                    <Paperclip className="w-4 h-4" />
                                                                </Label>
                                                                {replyFile && (
                                                                    <span className="text-sm text-muted-foreground">
                                                                        {replyFile.name}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <Button onClick={handleSendReply}>Send</Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Activity Log Tab */}
                                {activeMenu === "history" && (
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-medium">Activity Log</h3>
                                        <div className="space-y-3">
                                            {currentClaim.auditLogs.map((log) => (
                                                <div key={log.id} className="flex gap-3 p-3 rounded-lg bg-muted/50">
                                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                                        <Clock className="w-4 h-4" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="font-medium text-sm">{log.action}</span>
                                                            <span className="text-xs text-muted-foreground">
                                                                by {log.user}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground">{log.details}</p>
                                                        <span className="text-xs text-muted-foreground">
                                                            {log.timestamp}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </ResizablePanel>
                </ResizablePanelGroup>
            </div>

            {/* New Message Dialog */}
            <Dialog open={showTicketDialog} onOpenChange={setShowTicketDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>New Message</DialogTitle>
                        <DialogDescription>
                            Send a message about this claim
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="message">Message</Label>
                            <Textarea
                                id="message"
                                placeholder="Enter your message..."
                                value={ticketSubject}
                                onChange={(e) => setTicketSubject(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="file">Attachment (optional)</Label>
                            <Input
                                id="file"
                                type="file"
                                onChange={handleFileUpload}
                            />
                            {selectedFile && (
                                <p className="text-sm text-muted-foreground mt-1">
                                    Selected: {selectedFile.name}
                                </p>
                            )}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowTicketDialog(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleCreateTicket}>Send Message</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* New Conversation Dialog */}
            <Dialog open={showNewConversationDialog} onOpenChange={setShowNewConversationDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Start New Conversation</DialogTitle>
                        <DialogDescription>
                            Create a new conversation thread for this claim
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="conv-title">Conversation Title</Label>
                            <Input
                                id="conv-title"
                                placeholder="Enter conversation title..."
                                value={newConversationTitle}
                                onChange={(e) => setNewConversationTitle(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="conv-message">Initial Message</Label>
                            <Textarea
                                id="conv-message"
                                placeholder="Enter your message..."
                                value={newConversationMessage}
                                onChange={(e) => setNewConversationMessage(e.target.value)}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setShowNewConversationDialog(false)}>
                            Cancel
                        </Button>
                        <Button onClick={handleStartNewConversation}>Start Conversation</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* PDF Fullscreen Modal */}
            {isPdfFullscreen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg w-[90vw] h-[90vh] flex flex-col">
                        <div className="flex items-center justify-between p-4 border-b">
                            <h3 className="text-lg font-medium">Document Viewer</h3>
                            <Button variant="ghost" size="sm" onClick={handleExitFullscreen}>
                                <X className="w-4 h-4" />
                            </Button>
                        </div>
                        <div className="flex-1 p-4">
                            <div className="h-full bg-gray-50 rounded-lg flex items-center justify-center">
                                <div className="text-center">
                                    <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                                        Document Preview
                                    </h3>
                                    <p className="text-gray-500">
                                        Document content would be displayed here
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}