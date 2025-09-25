import React, { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  LogOut,
  Building2,
  User,
  Shield,
  Bell,
  MessageSquare,
  Clock,
  ChevronDown,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import {
  useNotifications,
  ClaimNotification,
} from "./NotificationContext";

interface HeaderProps {
  currentUser: string;
  currentRole: string;
  onLogout: () => void;
  onRoleChange: (role: string) => void;
  theme: string;
  onThemeChange: (theme: string) => void;
}

export default function Header({
  currentUser,
  currentRole,
  onLogout,
  onRoleChange,
  theme,
  onThemeChange,
}: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isNotificationOpen, setIsNotificationOpen] =
    useState(false);
  const [showUserDropdown, setShowUserDropdown] =
    useState(false);

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotifications();

  const navItems =
    currentRole === "Billing specialist"
      ? [
          { path: "/finance-dashboard", label: "Dashboard" },
          { path: "/billing-claims", label: "Claims" },
          { path: "/invoices", label: "Invoices" },
        ]
      : [
          { path: "/dashboard", label: "Dashboard" },
          {
            path: "/intake-queue",
            label:
              currentRole === "Technician"
                ? "Workbench"
                : "Claims",
          },
          { path: "/conversations", label: "Conversations" },
        ];

  const availableRoles = [
    {
      value: "Technician",
      label: "Technician",
      color: "bg-green-100 text-green-800",
    },
    {
      value: "Billing specialist",
      label: "Billing specialist",
      color: "bg-purple-100 text-purple-800",
    },
  ];

  const getRoleColor = (role: string) => {
    return (
      availableRoles.find((r) => r.value === role)?.color ||
      "bg-gray-100 text-gray-800"
    );
  };

  const handleRoleChange = (newRole: string) => {
    onRoleChange(newRole);
    console.log(`Role changed to: ${newRole}`);

    // Build new nav items based on new role
    const newNavItems =
      newRole === "Billing specialist"
        ? [
            { path: "/finance-dashboard", label: "Dashboard" },
            { path: "/billing-claims", label: "Claims" },
            { path: "/invoices", label: "Invoices" },
          ]
        : [
            { path: "/dashboard", label: "Dashboard" },
            {
              path: "/intake-queue",
              label:
                newRole === "Technician"
                  ? "Workbench"
                  : "Claims",
            },
            { path: "/conversations", label: "Conversations" },
          ];

    // Navigate to the first nav item
    if (newNavItems.length > 0) {
      navigate(newNavItems[0].path);
    }
  };

  const handleNotificationClick = (
    notification: ClaimNotification,
  ) => {
    // Mark notification as read
    markAsRead(notification.id);
    // Redirect to intake-queue and open claim detail for the claimId
    if (notification.claimId) {
      navigate(`/intake-queue?claimId=${notification.claimId}`);
    } else {
      navigate("/conversations");
    }
    setIsNotificationOpen(false);
  };

  const handleMarkAllAsRead = () => {
    markAllAsRead();
  };

  const getNotificationIcon = (
    type: ClaimNotification["type"],
  ) => {
    switch (type) {
      case "new_message":
        return (
          <MessageSquare className="w-4 h-4 text-blue-500" />
        );
      case "new_conversation":
        return (
          <MessageSquare className="w-4 h-4 text-green-500" />
        );
      case "mention":
        return <User className="w-4 h-4 text-orange-500" />;
      default:
        return (
          <MessageSquare className="w-4 h-4 text-gray-500" />
        );
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor(
      (now.getTime() - time.getTime()) / (1000 * 60),
    );

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <header className="bg-card border-b blue-card shadow-lg">
      <div className="w-full mx-0 px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-primary" />
            <span className="text-xl font-medium text-primary">
              WPI Portal
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  location.pathname.startsWith(item.path)
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground hover:shadow-sm"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Notifications, Role Selector and Logout */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Notification Bell - only for Technician */}
            {currentRole === "Technician" && (
              <Popover>
                <PopoverTrigger>
                  <Button
                    variant="outline"
                    size="sm"
                    className="relative text-sm border-border hover:bg-accent hover:text-accent-foreground"
                  >
                    <Bell className="h-4 w-4" />
                    {unreadCount > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 text-white">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </Badge>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-96 p-0"
                  align="end"
                  side="bottom"
                  sideOffset={5}
                >
                  <div className="border-b p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">
                        Notifications
                      </h3>
                      {unreadCount > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleMarkAllAsRead}
                          className="text-xs text-muted-foreground hover:text-foreground"
                        >
                          Mark all as read
                        </Button>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <p className="text-sm text-muted-foreground mt-1">
                        You have {unreadCount} unread
                        notification
                        {unreadCount !== 1 ? "s" : ""}
                      </p>
                    )}
                  </div>

                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center">
                        <Bell className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          No notifications yet
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 cursor-pointer transition-colors hover:bg-muted/50 ${
                              !notification.isRead
                                ? "bg-blue-50/50"
                                : ""
                            }`}
                            onClick={() =>
                              handleNotificationClick(
                                notification,
                              )
                            }
                          >
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 mt-1">
                                {getNotificationIcon(
                                  notification.type,
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="flex-1">
                                    <p
                                      className={`text-sm ${!notification.isRead ? "font-medium" : ""}`}
                                    >
                                      {notification.title}
                                    </p>
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                      {notification.message}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                      <Badge
                                        variant="outline"
                                        className="text-xs"
                                      >
                                        {notification.claimId
                                          ? notification.claimId
                                          : notification.conversationId}
                                      </Badge>
                                      <span className="text-xs text-muted-foreground">
                                        {formatTimeAgo(
                                          notification.timestamp,
                                        )}
                                      </span>
                                    </div>
                                  </div>
                                  {!notification.isRead && (
                                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1"></div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {notifications.length > 0 && (
                    <div className="border-t p-4">
                      <Link
                        to="/conversations"
                        className="text-sm text-primary hover:underline font-medium"
                        onClick={() =>
                          setIsNotificationOpen(false)
                        }
                      >
                        View all conversations →
                      </Link>
                    </div>
                  )}
                </PopoverContent>
              </Popover>
            )}
            {/* Role Selector */}
            <div className="flex items-center space-x-2 md:space-x-3">
              <label
                htmlFor="role-select"
                className="text-sm font-medium text-foreground"
              >
                Role:
              </label>
              <Select
                value={currentRole}
                onValueChange={handleRoleChange}
              >
                <SelectTrigger className="w-28 md:w-32 h-9 text-sm bg-input-background border-border">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  {availableRoles.map((role) => (
                    <SelectItem
                      key={role.value}
                      value={role.value}
                    >
                      <div className="flex items-center space-x-2">
                        <span>{role.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* User Profile Dropdown */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2"
                onClick={() =>
                  setShowUserDropdown(!showUserDropdown)
                }
              >
                <User className="h-4 w-4" />
                {currentUser}
              </Button>

              {showUserDropdown && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-lg z-50">
                  <div className="py-1">
                    <button
                      className="w-full px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground flex items-center"
                      onClick={() => {
                        setShowUserDropdown(false);
                        navigate(`/profile`);
                      }}
                    >
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </button>
                  </div>

                  <div className="border-t border-border py-1">
                    <button
                      className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-accent hover:text-red-600 flex items-center"
                      onClick={() => {
                        setShowUserDropdown(false);
                        onLogout();
                      }}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}