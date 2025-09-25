import React, { useState } from "react";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  MessageSquare,
  Plus,
  Eye,
  Reply,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function Communication() {
  const [tickets, setTickets] = useState([
    {
      id: "TKT-001",
      claimId: "CLM-001",
      dealer: "ABC Motors",
      issue: "Missing documentation for recall claim",
      status: "awaiting_dealer",
      lastUpdate: "2024-09-09 10:30",
      priority: "high",
    },
    {
      id: "TKT-002",
      claimId: "CLM-003",
      dealer: "Quick Fix Garage",
      issue: "Clarification needed on labor hours",
      status: "dealer_responded",
      lastUpdate: "2024-09-09 09:15",
      priority: "medium",
    },
    {
      id: "TKT-003",
      claimId: "CLM-007",
      dealer: "Premium Service",
      issue: "Parts availability confirmation",
      status: "awaiting_dealer",
      lastUpdate: "2024-09-08 16:45",
      priority: "low",
    },
    {
      id: "TKT-004",
      claimId: "CLM-012",
      dealer: "City Motors",
      issue: "Customer signature required",
      status: "dealer_responded",
      lastUpdate: "2024-09-08 14:20",
      priority: "high",
    },
  ]);

  const [newTicket, setNewTicket] = useState({
    claimId: "",
    dealer: "",
    issue: "",
    priority: "medium",
  });

  const [isCreateDialogOpen, setIsCreateDialogOpen] =
    useState(false);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "awaiting_dealer":
        return (
          <Badge className="bg-orange-500 text-white">
            Awaiting Dealer
          </Badge>
        );
      case "dealer_responded":
        return (
          <Badge className="bg-green-500 text-white">
            Dealer Responded
          </Badge>
        );
      default:
        return (
          <Badge className="bg-gray-500 text-white">
            Unknown
          </Badge>
        );
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return (
          <Badge className="bg-red-500 text-white">High</Badge>
        );
      case "medium":
        return (
          <Badge className="bg-yellow-500 text-white">
            Medium
          </Badge>
        );
      case "low":
        return (
          <Badge className="bg-blue-500 text-white">Low</Badge>
        );
      default:
        return (
          <Badge className="bg-gray-500 text-white">
            Unknown
          </Badge>
        );
    }
  };

  const handleCreateTicket = () => {
    const ticket = {
      id: `TKT-${String(tickets.length + 1).padStart(3, "0")}`,
      ...newTicket,
      status: "awaiting_dealer",
      lastUpdate: new Date()
        .toISOString()
        .slice(0, 16)
        .replace("T", " "),
    };
    setTickets([...tickets, ticket]);
    setNewTicket({
      claimId: "",
      dealer: "",
      issue: "",
      priority: "medium",
    });
    setIsCreateDialogOpen(false);
  };

  const awaitingDealerCount = tickets.filter(
    (t) => t.status === "awaiting_dealer",
  ).length;
  const dealerRespondedCount = tickets.filter(
    (t) => t.status === "dealer_responded",
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Communication</h1>
          <p className="text-muted-foreground mt-2">
            Manage dealer communication and track issue
            resolution.
          </p>
        </div>
        <Dialog
          open={isCreateDialogOpen}
          onOpenChange={setIsCreateDialogOpen}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Ticket to Dealer
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Ticket</DialogTitle>
              <DialogDescription>
                Create a new communication ticket to send to a
                dealer.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="claimId" className="text-right">
                  Claim ID
                </Label>
                <Input
                  id="claimId"
                  value={newTicket.claimId}
                  onChange={(e) =>
                    setNewTicket({
                      ...newTicket,
                      claimId: e.target.value,
                    })
                  }
                  className="col-span-3"
                  placeholder="CLM-XXX"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="dealer" className="text-right">
                  Dealer
                </Label>
                <Input
                  id="dealer"
                  value={newTicket.dealer}
                  onChange={(e) =>
                    setNewTicket({
                      ...newTicket,
                      dealer: e.target.value,
                    })
                  }
                  className="col-span-3"
                  placeholder="Dealer name"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="issue" className="text-right">
                  Issue
                </Label>
                <Textarea
                  id="issue"
                  value={newTicket.issue}
                  onChange={(e) =>
                    setNewTicket({
                      ...newTicket,
                      issue: e.target.value,
                    })
                  }
                  className="col-span-3"
                  placeholder="Describe the issue..."
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button
                variant="outline"
                onClick={() => setIsCreateDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleCreateTicket}>
                Create Ticket
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Awaiting Dealer Response
                </p>
                <p className="text-2xl font-bold">
                  {awaitingDealerCount}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Dealer Responded
                </p>
                <p className="text-2xl font-bold">
                  {dealerRespondedCount}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Active Tickets
                </p>
                <p className="text-2xl font-bold">
                  {tickets.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Communication Tickets Table */}
      <Card>
        <CardHeader>
          <CardTitle>Communication Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Claim ID</TableHead>
                <TableHead>Dealer</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Update</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((ticket) => (
                <TableRow key={ticket.id}>
                  <TableCell className="font-medium">
                    {ticket.id}
                  </TableCell>
                  <TableCell>{ticket.claimId}</TableCell>
                  <TableCell>{ticket.dealer}</TableCell>
                  <TableCell className="max-w-xs truncate">
                    {ticket.issue}
                  </TableCell>
                  <TableCell>
                    {getPriorityBadge(ticket.priority)}
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(ticket.status)}
                  </TableCell>
                  <TableCell>{ticket.lastUpdate}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      {ticket.status === "dealer_responded" && (
                        <Button size="sm" variant="outline">
                          <Reply className="h-4 w-4 mr-1" />
                          Reply
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Communication Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                time: "2 hours ago",
                activity:
                  "Dealer response received for TKT-002 from Quick Fix Garage",
                type: "response",
              },
              {
                time: "4 hours ago",
                activity:
                  "New ticket TKT-004 created for City Motors",
                type: "created",
              },
              {
                time: "1 day ago",
                activity:
                  "Reminder sent to ABC Motors for TKT-001",
                type: "reminder",
              },
              {
                time: "2 days ago",
                activity: "TKT-003 escalated to high priority",
                type: "escalated",
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 py-2 border-b last:border-b-0"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <div className="flex-1">
                  <p className="text-sm">{activity.activity}</p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}