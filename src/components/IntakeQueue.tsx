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
import { Input } from "./ui/input";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "./ui/tabs";
import {
    CheckCircle,
    XCircle,
    Eye,
    AlertTriangle,
    UserCheck,
    Bot,
    Filter,
    Users,
    Search,
    Calendar,
    Clock,
    User,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import ClaimDetails from "./ClaimDetails";

interface IntakeQueueProps {
    currentRole: string;
    currentUser?: string;
}

export default function IntakeQueue({
    currentRole,
    currentUser = "John Smith", // Default technician name for demo
}: IntakeQueueProps) {
    const location = useLocation();
    const [viewingClaim, setViewingClaim] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [punchDateFromFilter, setPunchDateFromFilter] =
        useState("");
    const [punchDateToFilter, setPunchDateToFilter] =
        useState("");
    const [stopSalesOnly, setStopSalesOnly] = useState(false);
    const [claims, setClaims] = useState([
        {
            id: "CLM-2024-001",
            dealer: "ABC Motors",
            policyNumber: "POL-789123",
            claimant: "John Smith",
            uploadDateTime: "2024-09-11 14:30",
            amount: "$2,340.00",
            category: "Engine",
            status: "new",
            roNumber: "RO-2024-4567",
            lastPunchDate: "2024-09-10 14:34",
            priority: "High",
            aiSuggestion: "Recall",
            confidence: 95,
            assignedSorter: "",
            assignedTechnicians: [],
            aiAssigned: false,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-11 14:30",
                    details:
                        "Claim automatically created from dealer upload",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-1",
                    title: "Initial Query",
                    dealerName: "ABC Motors",
                    dateTime: "2024-09-11T14:35:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Smith",
                            content: "Has my claim been received?",
                            timestamp: "2024-09-11 14:35",
                        },
                        {
                            id: "MSG-2",
                            sender: "Claims Team",
                            content:
                                "Yes, we’ve received it and it’s under review.",
                            timestamp: "2024-09-11 14:40",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: true,
            cautionNotes: [
                "VIN mismatch detected. Please verify.",
                "Missing dealer signature on uploaded document.",
            ],
        },
        {
            id: "CLM-2024-002",
            dealer: "XYZ Auto",
            policyNumber: "POL-456789",
            claimant: "Sarah Johnson",
            uploadDateTime: "2024-09-11 13:15",
            amount: "$1,850.00",
            category: "Transmission",
            status: "uncoded",
            roNumber: "RO-2024-4568",
            lastPunchDate: "2024-09-09 12:00",
            priority: "Medium",
            aiSuggestion: "Standard",
            confidence: 87,
            assignedSorter: "AI System",
            assignedTechnicians: ["John Smith", "Sarah Johnson"],
            aiAssigned: true,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-11 13:15",
                    details: "Claim created from dealer upload",
                },
                {
                    id: 2,
                    action: "Status Changed",
                    user: "System",
                    timestamp: "2024-09-11 13:16",
                    details: "Status changed from 'New' to 'Uncoded'",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-2",
                    title: "Assignment Clarification",
                    dealerName: "XYZ Auto",
                    dateTime: "2024-09-11T13:25:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Sarah Johnson",
                            content: "Who is handling my claim?",
                            timestamp: "2024-09-11 13:25",
                        },
                        {
                            id: "MSG-2",
                            sender: "John Smith",
                            content:
                                "Your claim has been assigned to our technicians.",
                            timestamp: "2024-09-11 13:27",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: false,
            cautionNotes: [
                "Labor hours exceed policy maximum.",
            ],
        },
        {
            id: "CLM-2024-003",
            dealer: "LMN Cars",
            policyNumber: "POL-123456",
            claimant: "Michael Brown",
            uploadDateTime: "2024-09-10 11:10",
            amount: "$3,200.00",
            category: "Suspension",
            status: "in-process",
            roNumber: "RO-2024-4569",
            lastPunchDate: "2024-09-08 9:00",
            priority: "High",
            aiSuggestion: "Complex",
            confidence: 78,
            assignedSorter: "Alice Johnson",
            assignedTechnicians: ["Smith", "George"],
            aiAssigned: false,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-10 11:10",
                    details: "Claim received from dealer upload",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-3",
                    title: "Status Update",
                    dealerName: "LMN Cars",
                    dateTime: "2024-09-10T12:30:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Michael Brown",
                            content: "Can you provide an update on my claim?",
                            timestamp: "2024-09-10 12:30",
                        },
                        {
                            id: "MSG-2",
                            sender: "Smith",
                            content:
                                "Your claim is currently being processed.",
                            timestamp: "2024-09-10 14:15",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: false,
            cautionNotes: [
                "Recall code not provided.",
                "Part cost missing for replaced item.",
            ],
        },
        {
            id: "CLM-2024-004",
            dealer: "PQR Motors",
            policyNumber: "POL-654321",
            claimant: "Emma Wilson",
            uploadDateTime: "2024-09-10 10:00",
            amount: "$4,500.00",
            category: "Electrical",
            status: "categorized",
            roNumber: "RO-2024-4570",
            lastPunchDate: "2024-09-07 11:00",
            priority: "Medium",
            aiSuggestion: "Standard",
            confidence: 92,
            assignedSorter: "Bob Martinez",
            assignedTechnicians: ["Lisa Wilson"],
            aiAssigned: true,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-10 10:00",
                    details: "Claim created successfully",
                },
            ],
            conversation: [],
            stopSales: false,
            cautionNotes: [],
        },
        {
            id: "CLM-2024-005",
            dealer: "RST Auto",
            policyNumber: "POL-987654",
            claimant: "David Lee",
            uploadDateTime: "2024-09-09 16:30",
            amount: "$5,100.00",
            category: "Brakes",
            status: "rejected",
            roNumber: "RO-2024-4571",
            lastPunchDate: "2024-09-06 14:00",
            priority: "High",
            aiSuggestion: "Recall",
            confidence: 65,
            assignedSorter: "Carol Williams",
            assignedTechnicians: ["Carry"],
            aiAssigned: false,
            rejectReason:
                "Duplicate claim already processed under CLM-2024-003",
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-09 16:30",
                    details: "Claim submitted",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-5",
                    title: "Rejection Discussion",
                    dealerName: "RST Auto",
                    dateTime: "2024-09-10T09:30:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "David Lee",
                            content: "Why was my claim rejected?",
                            timestamp: "2024-09-10 09:30",
                        },
                        {
                            id: "MSG-2",
                            sender: "Claims Team",
                            content: "It’s a duplicate of CLM-2024-003.",
                            timestamp: "2024-09-10 10:00",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: true,
            cautionNotes: [],
        },
        {
            id: "CLM-2024-006",
            dealer: "UVW Motors",
            policyNumber: "POL-112233",
            claimant: "Sophia Davis",
            uploadDateTime: "2024-09-09 09:45",
            amount: "$2,750.00",
            category: "AC System",
            status: "on-hold",
            roNumber: "RO-2024-4572",
            lastPunchDate: "2024-09-05 15:00",
            priority: "Medium",
            aiSuggestion: "Standard",
            confidence: 81,
            assignedSorter: "Alice Johnson",
            assignedTechnicians: ["George"],
            aiAssigned: false,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-09 09:45",
                    details: "Claim created successfully",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-6",
                    title: "On-Hold Clarification",
                    dealerName: "UVW Motors",
                    dateTime: "2024-09-09T15:00:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Sophia Davis",
                            content: "When will my claim be processed?",
                            timestamp: "2024-09-09 15:00",
                        },
                        {
                            id: "MSG-2",
                            sender: "Claims Team",
                            content:
                                "It’s on hold pending document clarification.",
                            timestamp: "2024-09-09 15:20",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: true,
            cautionNotes: [],
        },
        {
            id: "CLM-2024-007",
            dealer: "DEF Auto Service",
            policyNumber: "POL-555444",
            claimant: "James Wilson",
            uploadDateTime: "2024-09-11 16:15",
            amount: "$1,200.00",
            category: "Engine",
            status: "in-process",
            roNumber: "RO-2024-4573",
            lastPunchDate: "2024-09-10 08:00",
            priority: "Medium",
            aiSuggestion: "Standard",
            confidence: 91,
            assignedSorter: "AI System",
            assignedTechnicians: ["Emily Garcia", "Robert Brown"],
            aiAssigned: true,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-11 16:15",
                    details:
                        "Claim automatically created from dealer upload",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-7",
                    title: "AI Assignment Follow-up",
                    dealerName: "DEF Auto Service",
                    dateTime: "2024-09-11T16:30:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "James Wilson",
                            content:
                                "I saw AI assigned my claim. Who will fix it?",
                            timestamp: "2024-09-11 16:30",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: false,
            cautionNotes: [],
        },
        {
            id: "CLM-2024-008",
            dealer: "GHI Motors",
            policyNumber: "POL-333222",
            claimant: "Lisa Brown",
            uploadDateTime: "2024-09-11 12:30",
            amount: "$890.00",
            category: "Transmission",
            status: "in-process",
            roNumber: "RO-2024-4574",
            lastPunchDate: "2024-09-09 11:00",
            priority: "Low",
            aiSuggestion: "Standard",
            confidence: 89,
            assignedSorter: "",
            assignedTechnicians: ["John Smith"],
            aiAssigned: false,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-11 12:30",
                    details: "Claim created from dealer upload",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-8",
                    title: "Low Priority Update",
                    dealerName: "GHI Motors",
                    dateTime: "2024-09-11T13:00:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Lisa Brown",
                            content: "Why is my claim still pending?",
                            timestamp: "2024-09-11 13:00",
                        },
                    ],
                    unreadSupport: 1,
                },
                {
                    conversationId: "conv-9",
                    title: "AI Assignment Follow-up",
                    dealerName: "DEF Auto Service",
                    dateTime: "2024-09-11T16:30:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "James Wilson",
                            content:
                                "I saw AI assigned my claim. Who will fix it?",
                            timestamp: "2024-09-11 16:30",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: true,
            cautionNotes: [],
        },
        {
            id: "CLM-2024-009",
            dealer: "GHI Motors",
            policyNumber: "POL-333222",
            claimant: "Lisa Brown",
            uploadDateTime: "2024-09-11 12:30",
            amount: "$890.00",
            category: "Transmission",
            status: "awaiting-dealer-response",
            roNumber: "RO-2024-4574",
            lastPunchDate: "2024-09-09 11:00",
            priority: "Low",
            aiSuggestion: "Standard",
            confidence: 89,
            assignedSorter: "",
            assignedTechnicians: ["John Smith"],
            aiAssigned: false,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-11 12:30",
                    details: "Claim created from dealer upload",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-8",
                    title: "Low Priority Update",
                    dealerName: "GHI Motors",
                    dateTime: "2024-09-11T13:00:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Lisa Brown",
                            content: "Why is my claim still pending?",
                            timestamp: "2024-09-11 13:00",
                        },
                    ],
                    unreadSupport: 1,
                },
                {
                    conversationId: "conv-9",
                    title: "AI Assignment Follow-up",
                    dealerName: "DEF Auto Service",
                    dateTime: "2024-09-11T16:30:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "James Wilson",
                            content:
                                "I saw AI assigned my claim. Who will fix it?",
                            timestamp: "2024-09-11 16:30",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: true,
            cautionNotes: [],
        },
        {
            id: "CLM-2024-010",
            dealer: "GHI Motors",
            policyNumber: "POL-333222",
            claimant: "Lisa Brown",
            uploadDateTime: "2024-09-11 12:30",
            amount: "$890.00",
            category: "Transmission",
            status: "in-process",
            roNumber: "RO-2024-4574",
            lastPunchDate: "2024-09-09 11:00",
            priority: "Low",
            aiSuggestion: "Standard",
            confidence: 89,
            assignedSorter: "",
            assignedTechnicians: ["John Smith"],
            aiAssigned: false,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-11 12:30",
                    details: "Claim created from dealer upload",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-8",
                    title: "Low Priority Update",
                    dealerName: "GHI Motors",
                    dateTime: "2024-09-11T13:00:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Lisa Brown",
                            content: "Why is my claim still pending?",
                            timestamp: "2024-09-11 13:00",
                        },
                    ],
                    unreadSupport: 1,
                },
                {
                    conversationId: "conv-9",
                    title: "AI Assignment Follow-up",
                    dealerName: "DEF Auto Service",
                    dateTime: "2024-09-11T16:30:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "James Wilson",
                            content:
                                "I saw AI assigned my claim. Who will fix it?",
                            timestamp: "2024-09-11 16:30",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: true,
            cautionNotes: [],
        },
        {
            id: "CLM-2024-011",
            dealer: "XYZ Auto",
            policyNumber: "POL-456789",
            claimant: "Sarah Johnson",
            uploadDateTime: "2024-09-11 13:15",
            amount: "$1,850.00",
            category: "Transmission",
            status: "uncoded",
            roNumber: "RO-2024-4568",
            lastPunchDate: "2024-09-09 12:00",
            priority: "Medium",
            aiSuggestion: "Standard",
            confidence: 87,
            assignedSorter: "AI System",
            assignedTechnicians: ["John Smith", "Sarah Johnson"],
            aiAssigned: true,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-11 13:15",
                    details: "Claim created from dealer upload",
                },
                {
                    id: 2,
                    action: "Status Changed",
                    user: "System",
                    timestamp: "2024-09-11 13:16",
                    details: "Status changed from 'New' to 'Uncoded'",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-2",
                    title: "Assignment Clarification",
                    dealerName: "XYZ Auto",
                    dateTime: "2024-09-11T13:25:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Sarah Johnson",
                            content: "Who is handling my claim?",
                            timestamp: "2024-09-11 13:25",
                        },
                        {
                            id: "MSG-2",
                            sender: "John Smith",
                            content:
                                "Your claim has been assigned to our technicians.",
                            timestamp: "2024-09-11 13:27",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: false,
            cautionNotes: [],
        },
        {
            id: "CLM-2024-012",
            dealer: "GHI Motors",
            policyNumber: "POL-333222",
            claimant: "Lisa Brown",
            uploadDateTime: "2024-09-11 12:30",
            amount: "$890.00",
            category: "Transmission",
            status: "in-process",
            roNumber: "RO-2024-4574",
            lastPunchDate: "2024-09-09 11:00",
            priority: "Low",
            aiSuggestion: "Standard",
            confidence: 89,
            assignedSorter: "",
            assignedTechnicians: ["John Smith"],
            aiAssigned: false,
            auditLogs: [
                {
                    id: 1,
                    action: "Claim Created",
                    user: "System",
                    timestamp: "2024-09-11 12:30",
                    details: "Claim created from dealer upload",
                },
            ],
            conversation: [
                {
                    conversationId: "conv-8",
                    title: "Low Priority Update",
                    dealerName: "GHI Motors",
                    dateTime: "2024-09-11T13:00:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "Lisa Brown",
                            content: "Why is my claim still pending?",
                            timestamp: "2024-09-11 13:00",
                        },
                    ],
                    unreadSupport: 1,
                },
                {
                    conversationId: "conv-9",
                    title: "AI Assignment Follow-up",
                    dealerName: "DEF Auto Service",
                    dateTime: "2024-09-11T16:30:00",
                    messages: [
                        {
                            id: "MSG-1",
                            sender: "James Wilson",
                            content:
                                "I saw AI assigned my claim. Who will fix it?",
                            timestamp: "2024-09-11 16:30",
                        },
                    ],
                    unreadSupport: 0,
                },
            ],
            stopSales: true,
            cautionNotes: [],
        },
    ]);

    const [statusFilter, setStatusFilter] = useState("all");

    // Available technicians for the ClaimDetails component
    const availableTechnicians = [
        "John Smith",
        "Sarah Johnson",
        "Mike Davis",
        "Lisa Wilson",
        "Robert Brown",
        "Emily Garcia",
        "Alice Johnson",
        "Bob Martinez",
        "Carol Williams",
    ];

    // Filtered claims based on status
    const applyStatusFilter = (list: typeof claims) => {
        if (statusFilter === "all") return list;
        return list.filter(
            (claim) => claim.status === statusFilter,
        );
    };

    const applySearchFilter = (list: typeof claims) => {
        if (!searchTerm.trim()) return list;

        const term = searchTerm.toLowerCase();
        return list.filter(
            (claim) =>
                claim.id.toLowerCase().includes(term) ||
                claim.roNumber.toLowerCase().includes(term) ||
                claim.dealer.toLowerCase().includes(term),
        );
    };

    const applyDateFilter = (list: typeof claims) => {
        return list.filter((claim) => {
            const claimDate = new Date(claim.lastPunchDate);
            const from = punchDateFromFilter
                ? new Date(punchDateFromFilter)
                : null;
            const to = punchDateToFilter
                ? new Date(punchDateToFilter)
                : null;

            if (from && claimDate < from) return false;
            if (to && claimDate > to) return false;
            return true;
        });
    };

    const applyStopSalesFilter = (list: typeof claims) => {
        if (!stopSalesOnly) return list;
        return list.filter((claim) => claim.stopSales);
    };

    const applyAllFilters = (list: typeof claims) => {
        let filtered = applyStatusFilter(list);
        filtered = applySearchFilter(filtered);
        filtered = applyDateFilter(filtered);
        filtered = applyStopSalesFilter(filtered);
        return filtered;
    };

    // For Sorter role – filter all claims
    const filteredClaims = useMemo(() => {
        return currentRole === "Sorter"
            ? applyAllFilters(claims)
            : claims;
    }, [
        claims,
        statusFilter,
        searchTerm,
        punchDateFromFilter,
        punchDateToFilter,
        stopSalesOnly,
        currentRole,
    ]);

    // For Technician role – filter My Claims
    const myClaims = useMemo(() => {
        const mine = claims.filter((c) =>
            c.assignedTechnicians.includes("John Smith"),
        );
        return currentRole === "Technician"
            ? applyAllFilters(mine)
            : mine;
    }, [
        claims,
        statusFilter,
        searchTerm,
        punchDateFromFilter,
        punchDateToFilter,
        stopSalesOnly,
        currentRole,
    ]);

    // For Technician role – filter Unassigned Claims
    const unassignedClaims = useMemo(() => {
        const unassigned = claims.filter(
            (c) =>
                !c.assignedTechnicians.some(
                    (tech) => tech === "John Smith",
                ),
        );

        return currentRole === "Technician"
            ? applyAllFilters(unassigned)
            : unassigned;
    }, [
        claims,
        statusFilter,
        searchTerm,
        punchDateFromFilter,
        punchDateToFilter,
        stopSalesOnly,
        currentRole,
    ]);

    // Available status options for filtering
    const statusOptions = [
        {
            value: "all",
            label: "All status",
            count: claims.length,
        },
        // Conditionally include "New" only if role is not Technician
        ...(currentRole !== "Technician"
            ? [
                {
                    value: "new",
                    label: "New",
                    count: claims.filter((c) => c.status === "new")
                        .length,
                },
            ]
            : []),
        {
            value: "uncoded",
            label: "Uncoded",
            count: claims.filter((c) => c.status === "uncoded")
                .length,
        },
        {
            value: "in-process",
            label: "In Process",
            count: claims.filter((c) => c.status === "in-process")
                .length,
        },
        {
            value: "categorized",
            label: "Categorized",
            count: claims.filter((c) => c.status === "categorized")
                .length,
        },
        {
            value: "assigned",
            label: "Assigned",
            count: claims.filter((c) => c.status === "assigned")
                .length,
        },
        {
            value: "on-hold",
            label: "On Hold",
            count: claims.filter((c) => c.status === "on-hold")
                .length,
        },
        {
            value: "needs-re-scan",
            label: "Needs Re-scan",
            count: claims.filter((c) => c.status === "needs-re-scan")
                .length,
        },
        {
            value: "rejected",
            label: "Rejected",
            count: claims.filter((c) => c.status === "rejected")
                .length,
        },
        {
            value: "awaiting-dealer-response",
            label: "Awaiting Dealer Response",
            count: claims.filter((c) => c.status === "awaiting-dealer-response").length,
        },
    ];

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
                    <Badge className="bg-amber-700 text-white ">
                        Awaiting Dealer Response
                    </Badge>

                );



            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const handleViewClaim = (claimId: string) => {
        setViewingClaim(claimId);
    };

    const handleBackToQueue = () => {
        setViewingClaim(null);
    };

    const handleUpdateClaim = (
        claimId: string,
        updatedClaim: any,
    ) => {
        setClaims(
            claims.map((claim) =>
                claim.id === claimId ? updatedClaim : claim,
            ),
        );
    };

    React.useEffect(() => {
        // Check for claimId in query string
        const params = new URLSearchParams(location.search);
        const claimId = params.get("claimId");
        if (claimId) {
            setViewingClaim(claimId);
        }
    }, [location.search]);

    // If viewing a specific claim, show the ClaimDetails component
    if (viewingClaim) {
        const currentClaim = claims.find(
            (claim) => claim.id === viewingClaim,
        );
        if (!currentClaim) {
            return <div>Claim not found</div>;
        }

        return (
            <ClaimDetails
                currentClaim={currentClaim}
                currentRole={currentRole}
                currentUser={currentUser}
                onBackToQueue={handleBackToQueue}
                onUpdateClaim={handleUpdateClaim}
                availableTechnicians={availableTechnicians}
            />
        );
    }

    return (
        <div className="space-y-6">
            {currentRole === "Sorter" && (
                <>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl">Claims</h1>
                            <p className="text-muted-foreground mt-2">
                                Review and process individual claims through the
                                sorting workflow: New → Uncoded → In Progress →
                                Categorized → Assigned
                            </p>
                        </div>
                    </div>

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
                                                claims.filter((c) => c.status === "new")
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
                                                claims.filter(
                                                    (c) => c.status === "uncoded",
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
                                    <User className="h-5 w-5 text-warning" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            In Progress
                                        </p>
                                        <p className="text-2xl font-bold text-foreground">
                                            {
                                                claims.filter(
                                                    (c) => c.status === "in-process",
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
                                                claims.filter(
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
                                                claims.filter(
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
                                                claims.filter(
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
                    {/* 🔹 Common Filter Section */}
                    <div className="flex flex-row gap-4 bg-white p-4 rounded-lg flex-wrap items-center">
                        {/* Search Box */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by Claim ID, RO Number, Dealer"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>

                        {/* Status Filter */}
                        <div className="flex items-center space-x-2">
                            <Filter className="h-4 w-4 text-muted-foreground" />
                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }
                                className="border border-input bg-background px-3 py-2 rounded-md text-sm min-w-[150px]"
                            >
                                {statusOptions.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Date Filters Title */}
                        <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-blue-600" />
                            <h3 className="text-sm font-semibold text-gray-800">
                                Filter by Last Punch Date
                            </h3>
                        </div>

                        {/* From Date */}
                        <div className="flex items-center space-x-2">
                            <label className="text-sm text-gray-600">
                                From:
                            </label>
                            <input
                                type="date"
                                value={punchDateFromFilter}
                                onChange={(e) =>
                                    setPunchDateFromFilter(e.target.value)
                                }
                                className="border border-input bg-background px-3 py-1.5 rounded-md text-sm"
                            />
                        </div>

                        {/* To Date */}
                        <div className="flex items-center space-x-2">
                            <label className="text-sm text-gray-600">
                                To:
                            </label>
                            <input
                                type="date"
                                value={punchDateToFilter}
                                onChange={(e) =>
                                    setPunchDateToFilter(e.target.value)
                                }
                                className="border border-input bg-background px-3 py-1.5 rounded-md text-sm"
                            />
                        </div>

                        {/* Clear Dates Button */}
                        {(punchDateFromFilter || punchDateToFilter) && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setPunchDateFromFilter("");
                                    setPunchDateToFilter("");
                                }}
                                className="text-gray-600 hover:text-gray-800"
                            >
                                Clear Dates
                            </Button>
                        )}

                        {/* Stop Sales Checkbox */}
                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="stopSalesOnly"
                                checked={stopSalesOnly}
                                onChange={(e) =>
                                    setStopSalesOnly(e.target.checked)
                                }
                                className="h-4 w-4"
                            />
                            <label
                                htmlFor="stopSalesOnly"
                                className="text-sm text-gray-700"
                            >
                                Stop Sales Only
                            </label>
                        </div>
                    </div>
                    {/* 🔹 End Common Filter */}

                    {/* Intake Queue Table */}
                    <Card className="blue-enhanced-card">
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Claim ID</TableHead>
                                        <TableHead>RO Number</TableHead>
                                        <TableHead>Dealer</TableHead>
                                        <TableHead>Upload Date/Time</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Priority</TableHead>
                                        <TableHead>Last Punch Date</TableHead>
                                        <TableHead>Assigned Technicians</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredClaims.length === 0 ? (
                                        <TableRow>
                                            <TableCell
                                                colSpan={6}
                                                className="text-center py-8 text-muted-foreground"
                                            >
                                                No claims available
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        filteredClaims.map((claim) => (
                                            <TableRow
                                                key={claim.id}
                                                className={`hover:bg-gray-50 ${claim.stopSales
                                                        ? "bg-gray-100 ring-2"
                                                        : "ring-0"
                                                    }`}
                                                style={{
                                                    boxShadow: claim.stopSales
                                                        ? `0 0 0 2px oklch(0.93 0.02 261.37)`
                                                        : undefined,
                                                }}
                                            >
                                                <TableCell>{claim.id}</TableCell>
                                                <TableCell>{claim.roNumber}</TableCell>
                                                <TableCell>{claim.dealer}</TableCell>
                                                <TableCell className="text-sm">
                                                    {claim.uploadDateTime}
                                                </TableCell>
                                                <TableCell>
                                                    {getStatusBadge(claim.status)}
                                                </TableCell>
                                                <TableCell>{claim.priority}</TableCell>
                                                <TableCell>
                                                    {claim.lastPunchDate}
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
                                                                {claim.assignedTechnicians
                                                                    .length > 2 && (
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
                                                        View
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </>
            )}

            {currentRole === "Technician" && (
                <Tabs defaultValue="my-claims">
                    <TabsList>
                        <TabsTrigger value="my-claims">
                            My Claims
                        </TabsTrigger>
                        <TabsTrigger value="unassigned">
                            All Claims
                        </TabsTrigger>
                    </TabsList>

                    {/* 🔹 Common Filter Section */}
                    <div className="flex flex-row gap-4 bg-white p-4 rounded-lg flex-wrap items-center">
                        {/* Search Box */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by Claim ID, RO Number, Dealer"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>

                        {/* Status Filter */}
                        <div className="flex items-center space-x-2">
                            <Filter className="h-4 w-4 text-muted-foreground" />
                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }
                                className="border border-input bg-background px-3 py-2 rounded-md text-sm min-w-[150px]"
                            >
                                {statusOptions.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Date Filters */}
                        <div className="flex items-center space-x-2">
                            <Calendar className="h-4 w-4 text-blue-600" />
                            <h3 className="text-sm font-semibold text-gray-800">
                                Filter by Last Punch Date
                            </h3>
                        </div>

                        <div className="flex items-center space-x-2">
                            <label className="text-sm text-gray-600">
                                From:
                            </label>
                            <input
                                type="date"
                                value={punchDateFromFilter}
                                onChange={(e) =>
                                    setPunchDateFromFilter(e.target.value)
                                }
                                className="border border-input bg-background px-3 py-1.5 rounded-md text-sm"
                            />
                        </div>

                        <div className="flex items-center space-x-2">
                            <label className="text-sm text-gray-600">
                                To:
                            </label>
                            <input
                                type="date"
                                value={punchDateToFilter}
                                onChange={(e) =>
                                    setPunchDateToFilter(e.target.value)
                                }
                                className="border border-input bg-background px-3 py-1.5 rounded-md text-sm"
                            />
                        </div>

                        {/* Clear Date Filters Button */}
                        {(punchDateFromFilter || punchDateToFilter) && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    setPunchDateFromFilter("");
                                    setPunchDateToFilter("");
                                }}
                                className="text-gray-600 hover:text-gray-800"
                            >
                                Clear Dates
                            </Button>
                        )}

                        {/* Stop Sales */}
                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="stopSalesOnly"
                                checked={stopSalesOnly}
                                onChange={(e) =>
                                    setStopSalesOnly(e.target.checked)
                                }
                                className="h-4 w-4"
                            />
                            <label
                                htmlFor="stopSalesOnly"
                                className="text-sm text-gray-700"
                            >
                                Stop Sales Only
                            </label>
                        </div>
                    </div>
                    {/* 🔹 End Common Filter */}

                    {/* My Claims Tab */}
                    <TabsContent value="my-claims">
                        <Card className="blue-enhanced-card">
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Claim ID</TableHead>
                                            <TableHead>RO Number</TableHead>
                                            <TableHead>Dealer</TableHead>
                                            <TableHead>Upload Date/Time</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Priority</TableHead>
                                            <TableHead>Last Punch Date</TableHead>
                                            <TableHead>Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {myClaims.length === 0 ? (
                                            <TableRow>
                                                <TableCell
                                                    colSpan={8}
                                                    className="text-center py-8 text-muted-foreground"
                                                >
                                                    No claims available
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            myClaims.map((claim) => (
                                                <TableRow
                                                    key={claim.id}
                                                    className={`hover:bg-gray-50 ${claim.stopSales
                                                            ? "bg-gray-100 ring-2"
                                                            : "ring-0"
                                                        }`}
                                                    style={{
                                                        boxShadow: claim.stopSales
                                                            ? `0 0 0 2px oklch(0.93 0.02 261.37)`
                                                            : undefined,
                                                    }}
                                                >
                                                    <TableCell>
                                                        <div className="flex items-center space-x-2">
                                                            {claim.id}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        {claim.roNumber}
                                                    </TableCell>
                                                    <TableCell>{claim.dealer}</TableCell>
                                                    <TableCell className="text-sm">
                                                        {claim.uploadDateTime}
                                                    </TableCell>
                                                    <TableCell>
                                                        {getStatusBadge(claim.status)}
                                                    </TableCell>
                                                    <TableCell>
                                                        {claim.priority}
                                                    </TableCell>
                                                    <TableCell>
                                                        {claim.lastPunchDate}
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
                                                            View
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Unassigned Claims Tab */}
                    <TabsContent value="unassigned">
                        <Card className="blue-enhanced-card">
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Claim ID</TableHead>
                                            <TableHead>RO Number</TableHead>
                                            <TableHead>Dealer</TableHead>
                                            <TableHead>Upload Date/Time</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>Priority</TableHead>
                                            <TableHead>Last Punch Date</TableHead>
                                            <TableHead>Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {unassignedClaims.length === 0 ? (
                                            <TableRow>
                                                <TableCell
                                                    colSpan={8}
                                                    className="text-center py-8 text-muted-foreground"
                                                >
                                                    No claims available
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            unassignedClaims.map((claim) => (
                                                <TableRow
                                                    key={claim.id}
                                                    className={`hover:bg-gray-50 ${claim.stopSales
                                                            ? "bg-gray-100 ring-2"
                                                            : "ring-0"
                                                        }`}
                                                    style={{
                                                        boxShadow: claim.stopSales
                                                            ? `0 0 0 2px oklch(0.93 0.02 261.37)`
                                                            : undefined,
                                                    }}
                                                >
                                                    <TableCell>
                                                        <div className="flex items-center space-x-2">
                                                            {claim.id}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        {claim.roNumber}
                                                    </TableCell>
                                                    <TableCell>{claim.dealer}</TableCell>
                                                    <TableCell className="text-sm">
                                                        {claim.uploadDateTime}
                                                    </TableCell>
                                                    <TableCell>
                                                        {getStatusBadge(claim.status)}
                                                    </TableCell>
                                                    <TableCell>
                                                        {claim.priority}
                                                    </TableCell>
                                                    <TableCell>
                                                        {claim.lastPunchDate}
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
                                                            View
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            )}
        </div>
    );
}