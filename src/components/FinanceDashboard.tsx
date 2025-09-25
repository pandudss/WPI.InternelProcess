import React, { useState } from "react";
import { Button } from "./ui/button";

import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  TrendingUp,
  FileCheck,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Badge } from "./ui/badge";
import {
  FileText,
  MessageSquare,
  UserPlus,
  ListChecks,
  Upload,
} from "lucide-react";

interface FinanceDashboardProps {
  currentUser: string;
}

const financeKpiData: Record<
  string,
  {
    title: string;
    value: string;
    icon: React.ElementType;
    status: string;
  }[]
> = {
  "7d": [
    {
      title: "Total Claims",
      value: "320",
      icon: TrendingUp,
      status: "all",
    },
    {
      title: "Claims Under Review",
      value: "45",
      icon: AlertCircle,
      status: "in-process",
    },
    {
      title: "Claims Completed",
      value: "275",
      icon: FileCheck,
      status: "completed",
    },
  ],
  "30d": [
    {
      title: "Total Claims",
      value: "1,200",
      icon: TrendingUp,
      status: "all",
    },
    {
      title: "Claims Under Review",
      value: "120",
      icon: AlertCircle,
      status: "in-process",
    },
    {
      title: "Claims Completed",
      value: "1,080",
      icon: FileCheck,
      status: "completed",
    },
  ],
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "total":
      return "bg-blue-500 text-white";
    case "review":
      return "bg-yellow-500 text-white";
    case "completed":
      return "bg-green-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

// Recent Invoices (static for now)
const recentInvoices = [
  {
    id: "INV-2024-003",
    date: "2024-07-01",
    dealer: "LMN Cars",
    status: "Paid",
  },
  {
    id: "INV-2024-002",
    date: "2024-06-15",
    dealer: "XYZ Auto",
    status: "Due",
  },
  {
    id: "INV-2024-001",
    date: "2024-06-01",
    dealer: "ABC Motors",
    status: "Paid",
  },
];

const getInvoiceStatusBadge = (status: string) => {
  switch (status) {
    case "Paid":
      return (
        <Badge className="bg-green-100 text-green-700 border-none">
          Paid
        </Badge>
      );
    case "Due":
      return (
        <Badge className="bg-yellow-100 text-yellow-700 border-none">
          Due
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const quickActions = [
  {
    title: "Go to Claims",
    description: "Review and process individual claims",
    icon: Upload,
    path: "/billing-claims",
    color: "bg-blue-500",
  },
];

export default function FinanceDashboard({
  currentUser,
}: FinanceDashboardProps) {
  const [filter, setFilter] = useState("30d");
  const navigate = useNavigate();

  const handleCardClick = (status: string) => {
    navigate(`/billing-claims?status=${status}`);
  };

  return (
    <div className="space-y-6">
      {/* Header & KPI Cards */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Welcome, {currentUser}</h1>
          <p className="text-muted-foreground mt-2">
            Finance KPIs for claims processing.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Select Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {financeKpiData[filter].map((kpi, idx) => (
          <Card
            key={idx}
            className="h-40 cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-200"
            onClick={() => handleCardClick(kpi.status)}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">
                {kpi.title}
              </CardTitle>
              <kpi.icon className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {kpi.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* Recent Invoices & Quick Actions Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
        {/* Recent Invoices Card (3/4 width) */}
        <Card className="bg-card shadow-sm border rounded-xl lg:col-span-9">
          <CardHeader>
            <CardTitle className="text-lg text-blue-900">
              Recent Invoices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInvoices.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between py-2"
                >
                  <div>
                    <div
                      className="font-semibold text-blue-900 cursor-pointer hover:underline"
                      onClick={() =>
                        navigate(`/invoice/${inv.id}`)
                      }
                    >
                      {inv.id}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {inv.date} &middot; {inv.dealer}
                    </div>
                  </div>
                  <div>{getInvoiceStatusBadge(inv.status)}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions Card (1/4 width) */}
        <div className="lg:col-span-3">
          <h2 className="text-xl mb-4 text-foreground font-medium">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 gap-6">
            {quickActions.map((action, index) => (
              <Card
                key={index}
                className="blue-card hover:shadow-xl hover:scale-105 transition-all duration-200"
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-primary">
                      <action.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-foreground">
                        {action.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {action.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Link to={action.path}>
                    <Button className="w-full blue-button">
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}