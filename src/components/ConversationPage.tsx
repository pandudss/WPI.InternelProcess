import React, { useMemo, useRef, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "./ui/card";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import {
  MessageCircle,
  Paperclip,
  CalendarIcon,
  Plus,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Input } from "./ui/input";

type ConversationPageProps = {
  onRedirect?: () => void;
};

export default function ConversationPage({
  onRedirect,
}: ConversationPageProps) {
  type FileLink = { name: string; url: string };
  type ChatMessage = {
    sender: string;
    text: string;
    time: string;
    isoTime?: string;
    file: FileLink | null;
  };
  type Conversation = {
    conversationId: string;
    title: string;
    dealerName: string;
    dateTime: string;
    messages: ChatMessage[];
    unreadSupport?: number;
  };

  const [message, setMessage] = useState("");
  const [customQuestion, setCustomQuestion] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fromDate, setFromDate] = useState<Date | undefined>(
    undefined,
  );
  const [toDate, setToDate] = useState<Date | undefined>(
    undefined,
  );
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const username = "You";

  const formatDate = (date: Date | undefined) => {
    if (!date) return "Select date";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const previousConversations: Conversation[] = [
    {
      conversationId: "conv2",
      title: "Warranty Question",
      dealerName: "Alic",
      dateTime: "2024-09-11T14:30:00",
      messages: [
        {
          sender: "Alice",
          text: "Yes, this repair is fully covered under warranty.",
          time: "2024-09-11 14:30",
          isoTime: "2024-09-11T14:30:00",
          file: null,
        },
        {
          sender: "You",
          text: "Is this repair covered under warranty?",
          time: "2024-09-11 14:20",
          isoTime: "2024-09-11T14:20:00",
          file: null,
        },
      ],
      unreadSupport: 0,
    },
    {
      conversationId: "conv3",
      title: "Engine Claim",
      dealerName: "Bob",
      dateTime: "2024-09-12T10:12:00",
      messages: [
        {
          sender: "Bob",
          text: "The engine replacement will be approved if we receive the diagnostic report.",
          time: "2024-09-12 10:12",
          isoTime: "2024-09-12T10:12:00",
          file: null,
        },
        {
          sender: "You",
          text: "Customer is reporting knocking noise from the engine. Will this be approved?",
          time: "2024-09-12 10:05",
          isoTime: "2024-09-12T10:05:00",
          file: null,
        },
      ],
      unreadSupport: 0,
    },
    {
      conversationId: "conv4",
      title: "Battery Warranty",
      dealerName: "Charlie",
      dateTime: "2024-09-14T09:45:00",
      messages: [
        {
          sender: "You",
          text: "The vehicle battery failed within 8 months. Is it covered?",
          time: "2024-09-14 09:45",
          isoTime: "2024-09-14T09:45:00",
          file: null,
        },
        {
          sender: "Charlie",
          text: "Yes, batteries are covered for 24 months. Please attach a photo of the battery label.",
          time: "2024-09-14 10:00",
          isoTime: "2024-09-14T10:00:00",
          file: null,
        },
      ],
      unreadSupport: 1,
    },
    {
      conversationId: "conv5",
      title: "Transmission Repair",
      dealerName: "Alice",
      dateTime: "2024-09-15T16:20:00",
      messages: [
        {
          sender: "You",
          text: "Vehicle not shifting gears properly. Can we claim for transmission repair?",
          time: "2024-09-15 16:20",
          isoTime: "2024-09-15T16:20:00",
          file: null,
        },
        {
          sender: "Alice",
          text: "Yes, please upload the scan tool report. Labor hours will be verified.",
          time: "2024-09-15 16:35",
          isoTime: "2024-09-15T16:35:00",
          file: null,
        },
      ],
      unreadSupport: 1,
    },
    {
      conversationId: "conv6",
      title: "Service Appointment",
      dealerName: "Bob",
      dateTime: "2024-09-18T11:00:00",
      messages: [
        {
          sender: "Bob",
          text: "We’ve scheduled the warranty inspection for Sept 20th at 2 PM.",
          time: "2024-09-18 11:00",
          isoTime: "2024-09-18T11:00:00",
          file: null,
        },
        {
          sender: "You",
          text: "Need to schedule a service appointment for a warranty inspection.",
          time: "2024-09-18 10:50",
          isoTime: "2024-09-18T10:50:00",
          file: null,
        },
      ],
      unreadSupport: 0,
    },
    {
      conversationId: "conv7",
      title: "AC Compressor Claim",
      dealerName: "Bob",
      dateTime: "2024-09-19T13:40:00",
      messages: [
        {
          sender: "You",
          text: "Customer AC compressor failed at 25,000 km. Is it claimable?",
          time: "2024-09-19 13:40",
          isoTime: "2024-09-19T13:40:00",
          file: null,
        },
        {
          sender: "Bob",
          text: "Yes, but we need proof of regular service history before approval.",
          time: "2024-09-19 13:55",
          isoTime: "2024-09-19T13:55:00",
          file: null,
        },
      ],
      unreadSupport: 1,
    },
    {
      conversationId: "conv8",
      title: "Brake Pad Replacement",
      dealerName: "Alice",
      dateTime: "2024-09-20T15:25:00",
      messages: [
        {
          sender: "You",
          text: "Brake pads worn at 12,000 km. Can we claim replacement under warranty?",
          time: "2024-09-20 15:25",
          isoTime: "2024-09-20T15:25:00",
          file: null,
        },
        {
          sender: "Alice",
          text: "Brake pads are considered wear-and-tear items, so not covered under warranty.",
          time: "2024-09-20 15:40",
          isoTime: "2024-09-20T15:40:00",
          file: null,
        },
        {
          sender: "You",
          text: "Understood, thanks for clarifying.",
          time: "2024-09-20 15:50",
          isoTime: "2024-09-20T15:50:00",
          file: null,
        },
      ],
      unreadSupport: 0,
    },
  ];

  const [activeConversation, setActiveConversation] = useState<
    string | null
  >(
    previousConversations.length > 0
      ? previousConversations[previousConversations.length - 1]
          .conversationId
      : null,
  );

  const [messages, setMessages] = useState<ChatMessage[]>(
    previousConversations.length > 0
      ? previousConversations[previousConversations.length - 1]
          .messages
      : [],
  );

  const [showStartConversation, setShowStartConversation] =
    useState(previousConversations.length === 0);
  const [mode, setMode] = useState<"choose" | "question">(
    previousConversations.length > 0 ? "question" : "choose",
  );
  const [selectedName, setSelectedName] =
    useState<string>("all");
  const predefinedNames = ["Alice", "Bob", "Charlie", "Diana"];
  const [conversations, setConversations] = useState<
    Conversation[]
  >(previousConversations);

  // new dialog states
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDealer, setNewDealer] = useState("Alice");

  const parseMessageDate = (msg: ChatMessage): Date | null => {
    if (msg.isoTime) {
      const d = new Date(msg.isoTime);
      return isNaN(d.getTime()) ? null : d;
    }
    if (!msg.time) return null;
    if (/^\d{4}-\d{2}-\d{2}/.test(msg.time)) {
      const isoLike = msg.time.replace(" ", "T");
      const d = new Date(isoLike);
      return isNaN(d.getTime()) ? null : d;
    }
    const d = new Date(msg.time);
    return isNaN(d.getTime()) ? null : d;
  };

  const filteredConversations = useMemo(() => {
    const start = fromDate
      ? new Date(
          fromDate.getFullYear(),
          fromDate.getMonth(),
          fromDate.getDate(),
          0,
          0,
          0,
          0,
        )
      : undefined;

    const end = toDate
      ? new Date(
          toDate.getFullYear(),
          toDate.getMonth(),
          toDate.getDate(),
          23,
          59,
          59,
          999,
        )
      : undefined;

    return conversations.filter((conv: Conversation) => {
      const inDateRange = conv.messages.some(
        (m: ChatMessage) => {
          const d = parseMessageDate(m);
          if (!d) return false;
          if (start && d < start) return false;
          if (end && d > end) return false;
          return true;
        },
      );

      if (!inDateRange) return false;

      if (selectedName && selectedName !== "all") {
        return conv.dealerName === selectedName;
      }

      return true;
    });
  }, [conversations, fromDate, toDate, selectedName]);

  const predefinedQuestions = [
    "What is the root cause of this failure?",
    "Is this repair covered under warranty?",
    "Do you need additional photos or documents for this claim?",
    "What labor operation code should be used?",
    "What parts need to be replaced?",
  ];

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSend = () => {
    if (!message.trim() && !file) return;
    const now = new Date();
    const nowDisplay = now.toLocaleString();
    const nowISO = now.toISOString();

    const newMsg: ChatMessage = {
      sender: username,
      text: message,
      time: nowDisplay,
      isoTime: nowISO,
      file: file
        ? { name: file.name, url: URL.createObjectURL(file) }
        : null,
    };

    setMessages((prev: ChatMessage[]) => [...prev, newMsg]);
    setMessage("");
    setFile(null);

    setConversations((prev: Conversation[]) => {
      if (activeConversation) {
        return prev.map((c: Conversation) =>
          c.conversationId === activeConversation
            ? {
                ...c,
                dateTime: nowISO,
                messages: [...c.messages, newMsg],
              }
            : c,
        );
      } else {
        const newId = "conv" + (prev.length + 1);
        const newConv: Conversation = {
          conversationId: newId,
          title: "General Question",
          dealerName: "Unknown",
          dateTime: nowISO,
          messages: [newMsg],
          unreadSupport: 0,
        };

        setActiveConversation(newId);
        return [...prev, newConv];
      }
    });
  };

  const handlePredefinedClick = (question: string) => {
    if (question === "Other") {
      setCustomQuestion(true);
      return;
    }

    const now = new Date();
    const nowDisplay = now.toLocaleString();
    const nowISO = now.toISOString();

    const newMsg: ChatMessage = {
      sender: username,
      text: question,
      time: nowDisplay,
      isoTime: nowISO,
      file: null,
    };

    // unique id
    const newId = `conv${Date.now()}`;

    const newConv: Conversation = {
      conversationId: newId,
      title: newTitle.trim(),
      // use currently selected dealer filter if set, otherwise fallback
      dealerName: newDealer,
      dateTime: nowISO,
      messages: [newMsg],
      unreadSupport: 0,
    };

    // add to conversations list and immediately show it on the right
    setConversations((prev) => [...prev, newConv]);
    setActiveConversation(newId);
    setMessages(newConv.messages);
    setMode("question");
    setShowStartConversation(false);
    setCustomQuestion(false);
  };

  const handleConversationClick = (convId: string) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.conversationId === convId
          ? { ...c, unreadSupport: 0 } // reset count
          : c,
      ),
    );
    const conv = conversations.find(
      (c: Conversation) => c.conversationId === convId,
    );
    if (!conv) return;

    setActiveConversation(convId);
    setMessages(conv.messages);
    setMode("question");
    setShowStartConversation(false);
  };

  const handleStartNewConversation = () => {
    setShowNewDialog(true);
    setNewTitle("");
    setNewDealer("Alice");
  };

  const handleAddConversation = () => {
    if (!newTitle.trim() || !newDealer) return;
    const newId = "conv" + (conversations.length + 1);
    const nowISO = new Date().toISOString();
    const newConv: Conversation = {
      conversationId: newId,
      title: newTitle,
      dealerName: newDealer,
      dateTime: nowISO,
      messages: [],
      unreadSupport: 0,
    };
    setConversations((prev) => [...prev, newConv]);
    setActiveConversation(newId);
    setMessages([]);
    setMode("question");
    setShowStartConversation(false);
    setCustomQuestion(false);
    setShowNewDialog(false);
  };

  return (
    <div className="flex h-screen w-full">
      {/* Sidebar */}
      <div
        className="h-full border-r bg-gray-50 p-4 overflow-y-auto"
        style={{ flex: "0 0 40%" }}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold">Conversations</h3>
          {/* New Conversation */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleStartNewConversation}
            className="flex items-center gap-1"
          >
            <Plus /> New
          </Button>
        </div>

        <div className="flex items-center gap-2 whitespace-nowrap mb-2">
          {/* From Date */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-600">From</span>
            <Popover>
              <PopoverTrigger asChild>
                <div className="relative ">
                  <input
                    type="date"
                    value={
                      fromDate
                        ? fromDate.toISOString().split("T")[0]
                        : ""
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      setFromDate(
                        val ? new Date(val) : undefined,
                      );
                    }}
                    className="border border-input bg-background px-3 py-1.5 rounded-md text-sm "
                  />
                </div>
              </PopoverTrigger>
            </Popover>
          </div>

          {/* To Date */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-600">To</span>
            <Popover>
              <PopoverTrigger asChild>
                <div className="relative ">
                  <input
                    type="date"
                    value={
                      toDate
                        ? toDate.toISOString().split("T")[0]
                        : ""
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      setToDate(
                        val ? new Date(val) : undefined,
                      );
                    }}
                    className="border border-input bg-background px-3 py-1.5 rounded-md text-sm "
                  />
                </div>
              </PopoverTrigger>
            </Popover>
          </div>

          {/* Filter by Dealer */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-600">
              Dealer Name
            </span>
            <Select
              value={selectedName}
              onValueChange={setSelectedName}
            >
              <SelectTrigger className="w-[140px] text-xs">
                <SelectValue placeholder="Filter by dealer" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                {predefinedNames.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          {filteredConversations.length === 0 ? (
            <div className="text-sm text-gray-500 p-2">
              No conversations in selected date range.
            </div>
          ) : (
            [...filteredConversations]
              .sort(
                (a, b) =>
                  new Date(b.dateTime).getTime() -
                  new Date(a.dateTime).getTime(),
              )
              .map((conv: Conversation) => {
                return (
                  <div
                    key={conv.conversationId}
                    className={`p-3 rounded cursor-pointer hover:bg-gray-200 ${
                      activeConversation === conv.conversationId
                        ? "bg-gray-300 font-medium"
                        : "bg-white"
                    }`}
                    onClick={() =>
                      handleConversationClick(
                        conv.conversationId,
                      )
                    }
                  >
                    <div className="flex justify-between">
                      <div className="flex items-center gap-2">
                        <p className="text-sm">
                          {conv.title} - {conv.dealerName}
                        </p>

                        {(conv.unreadSupport ?? 0) > 0 && (
                          <span className="bg-blue-500 text-white text-xs font-semibold rounded-full px-2 py-0.5">
                            {conv.unreadSupport}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-gray-500 truncate">
                        {new Date(
                          conv.dateTime,
                        ).toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </div>

      {/* Main Chat Panel */}
      <div
        className="min-w-0 h-full overflow-y-auto p-6 bg-white"
        style={{ flex: "0 0 60%", backgroundColor: "white" }}
      >
        <Card className="shadow-lg h-full w-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="h-6 w-6 text-primary" />
              <span>
                {activeConversation
                  ? (() => {
                      const conv = conversations.find(
                        (c: Conversation) =>
                          c.conversationId ===
                          activeConversation,
                      );
                      return conv
                        ? `${conv.title} - ${conv.dealerName}`
                        : "";
                    })()
                  : showStartConversation || mode === "choose"
                    ? "Start Conversation / Ask Question"
                    : "Start Conversation / Ask Question"}
              </span>
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 overflow-y-auto">
            {(mode === "choose" && !activeConversation) ||
            showStartConversation ? (
              <div className="space-y-4 text-center mt-10">
                <p className="text-sm text-muted-foreground">
                  How would you like to start?
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={() => {
                      setMode("question");
                      setShowStartConversation(false);
                    }}
                    variant="outline"
                  >
                    Ask a General Question
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {/* Predefined Questions */}
                {mode === "question" &&
                  messages.length === 0 &&
                  !customQuestion && (
                    <div className="space-y-3 mb-4">
                      <p className="text-sm text-gray-700">
                        Choose a predefined question:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {predefinedQuestions.map((q) => (
                          <Button
                            key={q}
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              handlePredefinedClick(q)
                            }
                          >
                            {q}
                          </Button>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            handlePredefinedClick("Other")
                          }
                        >
                          Other
                        </Button>
                      </div>
                    </div>
                  )}

                {/* Messages list */}
                {mode === "question" &&
                  (customQuestion || messages.length > 0) && (
                    <>
                      {messages.length > 0 ? (
                        <div className="h-64 border rounded-lg p-3 mb-4 overflow-y-auto bg-muted flex flex-col">
                          {messages.map(
                            (
                              msg: ChatMessage,
                              index: number,
                            ) => {
                              const isUser =
                                msg.sender === username;
                              return (
                                <div
                                  key={index}
                                  className={`flex mb-2 ${isUser ? "justify-end" : "justify-start"}`}
                                >
                                  <div
                                    className={`p-2 rounded-lg max-w-xs ${
                                      isUser
                                        ? "bg-blue-500 text-white text-right"
                                        : "bg-gray-200 text-black text-left"
                                    }`}
                                  >
                                    <div className="text-sm text-start font-semibold">
                                      {msg.sender}
                                    </div>
                                    <div className="text-start">
                                      {msg.text}
                                    </div>
                                    {msg.file && (
                                      <div className="mt-1">
                                        <a
                                          href={msg.file.url}
                                          download={
                                            msg.file.name
                                          }
                                          className="flex items-center text-sm underline"
                                        >
                                          📎 {msg.file.name}
                                        </a>
                                      </div>
                                    )}
                                    <div className="text-xs opacity-80 mt-1">
                                      {msg.time}
                                    </div>
                                  </div>
                                </div>
                              );
                            },
                          )}
                        </div>
                      ) : (
                        <div className="h-64 w-full border rounded-lg p-3 mb-4 bg-muted flex items-center justify-center text-sm text-gray-700 text-center">
                          No messages yet. Type your message
                          below.
                        </div>
                      )}

                      {/* Input area */}
                      <div className="space-y-3">
                        <textarea
                          placeholder="Type your message or response..."
                          value={message}
                          onChange={(e) =>
                            setMessage(e.target.value)
                          }
                          ref={textAreaRef}
                          className="w-full border p-2 rounded-md"
                        />

                        <div className="flex items-center justify-between mt-2">
                          <label className="flex items-center cursor-pointer text-blue-600 hover:underline">
                            <Paperclip className="h-4 w-4 mr-2" />
                            <span>Attach File</span>
                            <input
                              type="file"
                              accept="application/pdf"
                              className="hidden"
                              onChange={handleFileChange}
                            />
                          </label>
                          {file && (
                            <span className="text-xs text-gray-600">
                              {file.name}
                            </span>
                          )}

                          <Button
                            onClick={handleSend}
                            size="sm"
                          >
                            Send
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
      {/* New Conversation Dialog */}
      <Dialog
        open={showNewDialog}
        onOpenChange={setShowNewDialog}
      >
        <DialogContent className="sm:max-w-md bg-[var(--dialog-bg)] text-[var(--dialog-text)]">
          <DialogHeader>
            <DialogTitle>Start a New Conversation</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              placeholder="Conversation Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />

            <div>
              <span className="text-xs text-gray-600">
                Dealer Name
              </span>
              <Select
                value={newDealer}
                onValueChange={setNewDealer}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Dealer" />
                </SelectTrigger>
                <SelectContent>
                  {predefinedNames.map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowNewDialog(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleAddConversation}>
              Start
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}