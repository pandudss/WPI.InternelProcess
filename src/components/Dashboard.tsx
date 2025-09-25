import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Link } from "react-router-dom";
import {
  Upload,
  UserCheck,
  TrendingUp,
  AlertCircle,
  FileCheck,
  Send,
  MessageCircle,
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface DashboardProps {
  currentUser: string;
}

export default function Dashboard({
  currentUser,
}: DashboardProps) {
  const [filter, setFilter] = useState("30d");

  // KPI data for filters

  const kpiData: Record<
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
        title: "Uncoded Claims",
        value: "247",
        icon: Upload,
        status: "new",
      },
      {
        title: "In Process Claims",
        value: "89",
        icon: AlertCircle,
        status: "In Process",
      },
      {
        title: "Awaiting Dealer Response",
        value: "156",
        icon: UserCheck,
        status: "awaiting",
      },
      {
        title: "Ready to Process",
        value: "74",
        icon: FileCheck,
        status: "ready",
      },
      {
        title: "To be Submitted",
        value: "42",
        icon: Send,
        status: "pending",
      },
    ],
    "30d": [
      {
        title: "Uncoded Claims",
        value: "1,042",
        icon: Upload,
        status: "new",
      },
      {
        title: "In Process Claims",
        value: "430",
        icon: AlertCircle,
        status: "In Process",
      },
      {
        title: "Awaiting Dealer Response",
        value: "689",
        icon: UserCheck,
        status: "awaiting-dealer-response",
      },
      {
        title: "Ready to Process",
        value: "210",
        icon: FileCheck,
        status: "ready",
      },
      {
        title: "To be Submitted",
        value: "145",
        icon: Send,
        status: "pending",
      },
    ],
  };

  // Recent activity data for filters
  const activityData = [
    {
      time: "2 minutes ago",
      action: "New claim CLM-2024-007 uploaded by Metro Auto",
      status: "new",
    },
    {
      time: "15 minutes ago",
      action: "Claim CLM-2024-005 sorted by Tech Mike Johnson",
      status: "assigned",
    },
    {
      time: "1 hour ago",
      action: "Dealer response received for Claim CLM-2024-003",
      status: "awaiting",
    },
  ];

  const quickActions = [
    {
      title: "Go to Workbench",
      description: "Review and process individual claims",
      icon: Upload,
      path: "/intake-queue",
      color: "bg-blue-500",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-500 text-white";
      case "assigned":
        return "bg-green-500 text-white";
      case "awaiting":
        return "bg-orange-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome + Filter */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">
            Welcome back, {currentUser}!
          </h1>
          <p className="text-muted-foreground mt-2">
            Here's what's happening with your claims processing
            today.
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {/* KPI Filter */}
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

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {kpiData[filter].map((kpi, index) => (
          <Link
            key={index}
            to="/intake-queue"
            className="block"
          >
            <Card className="blue-card h-40 cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-foreground">
                  {kpi.title}
                </CardTitle>
                <kpi.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {kpi.value}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Activity (col-span-9) */}
        <div className="lg:col-span-9">
          <Card className="blue-card h-full">
            <CardHeader>
              <CardTitle className="text-foreground">
                Recent Activity
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Latest updates from the claims processing system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activityData.map((activity, index) => (
                  <Link
                    key={index}
                    to="/intake-queue"
                    className="block"
                  >
                    <div className="flex items-center space-x-3 py-2 border-b border-border last:border-b-0">
                      <Badge
                        className={getStatusColor(
                          activity.status,
                        )}
                      />
                      <div className="flex-1">
                        <p className="text-sm text-foreground">
                          {activity.action}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {activity.time}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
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