import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export interface ClaimNotification {
  id: string;
  claimId: string;
  claimNumber: string;
  type: "new_message" | "new_conversation" | "mention";
  title: string;
  message: string;
  sender: string;
  timestamp: string;
  isRead: boolean;
  conversationId?: string;
}

interface NotificationContextType {
  notifications: ClaimNotification[];
  unreadCount: number;
  addNotification: (
    notification: Omit<ClaimNotification, "id" | "timestamp">,
  ) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
  removeNotification: (notificationId: string) => void;
}

const NotificationContext = createContext<
  NotificationContextType | undefined
>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within a NotificationProvider",
    );
  }
  return context;
};

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider: React.FC<
  NotificationProviderProps
> = ({ children }) => {
  const [notifications, setNotifications] = useState<
    ClaimNotification[]
  >([
    {
      id: "notif-1",
      claimId: "CLM-2024-008",
      claimNumber: "AUTO-2024-001234",
      type: "new_message",
      title: "New message in claim conversation",
      message:
        "Jane Smith replied: 'Assessment completed, ready for repair scheduling.'",
      sender: "Jane Smith",
      timestamp: "2024-01-17T15:30:00Z",
      isRead: false,
      conversationId: "conv-8",
    },
    {
      id: "notif-2",
      claimId: "CLM-2024-009",
      claimNumber: "AUTO-2024-001235",
      type: "new_conversation",
      title: "New conversation started",
      message:
        "Bob Johnson started a new conversation: 'Parts Availability Check'",
      sender: "Bob Johnson",
      timestamp: "2024-01-17T14:15:00Z",
      isRead: false,
      conversationId: "conv-8",
    },
    {
      id: "notif-3",
      claimId: "CLM-2024-010",
      claimNumber: "AUTO-2024-001234",
      type: "mention",
      title: "You were mentioned in a conversation",
      message:
        "Mike Wilson mentioned you: '@John Smith, can you review the damage estimate?'",
      sender: "Mike Wilson",
      timestamp: "2024-01-17T13:45:00Z",
      isRead: true,
      conversationId: "conv-8",
    },
    {
      id: "notif-4",
      claimId: "CLM-2024-012",
      claimNumber: "AUTO-2024-001236",
      type: "new_message",
      title: "New message in claim conversation",
      message:
        "Sarah Davis added: 'Customer approved the repair estimate. Proceeding with work.'",
      sender: "Sarah Davis",
      timestamp: "2024-01-17T12:20:00Z",
      isRead: true,
      conversationId: "conv-8",
    },
    // ConversationPage related notifications (no claimId)
    {
      id: "notif-conv4",
      claimId: "",
      claimNumber: "",
      type: "new_message",
      title: "New message in conversation",
      message:
        "You have unread messages in Battery Warranty with Charlie.",
      sender: "Charlie",
      timestamp: "2024-09-14T10:00:00",
      isRead: false,
      conversationId: "conv4",
    },
    {
      id: "notif-conv5",
      claimId: "",
      claimNumber: "",
      type: "new_message",
      title: "New message in conversation",
      message:
        "You have unread messages in Transmission Repair with Alice.",
      sender: "Alice",
      timestamp: "2024-09-15T16:35:00",
      isRead: false,
      conversationId: "conv5",
    },
    {
      id: "notif-conv7",
      claimId: "",
      claimNumber: "",
      type: "new_message",
      title: "New message in conversation",
      message:
        "You have unread messages in AC Compressor Claim with Bob.",
      sender: "Bob",
      timestamp: "2024-09-19T13:55:00",
      isRead: false,
      conversationId: "conv7",
    },
    {
      id: "notif-conv8",
      claimId: "",
      claimNumber: "",
      type: "new_message",
      title: "New message in conversation",
      message:
        "You have unread messages in Brake Pad Replacement with Alice.",
      sender: "Alice",
      timestamp: "2024-09-20T15:50:00",
      isRead: false,
      conversationId: "conv8",
    },
  ]);

  const unreadCount = notifications.filter(
    (n) => !n.isRead,
  ).length;

  const addNotification = (
    notification: Omit<ClaimNotification, "id" | "timestamp">,
  ) => {
    const newNotification: ClaimNotification = {
      ...notification,
      id: `notif-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  const markAsRead = (notificationId: string) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notificationId ? { ...n, isRead: true } : n,
      ),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, isRead: true })),
    );
  };

  const removeNotification = (notificationId: string) => {
    setNotifications((prev) =>
      prev.filter((n) => n.id !== notificationId),
    );
  };

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};