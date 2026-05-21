"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Search, MessageCircle, Star, Clock } from "lucide-react"

interface Message {
  id: string
  senderId: string
  senderName: string
  content: string
  timestamp: string
  isFromFarmer: boolean
}

interface Conversation {
  id: string
  buyerName: string
  buyerInitials: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  status: "active" | "resolved" | "pending"
  rating?: number
  messages: Message[]
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    buyerName: "Sarah Johnson",
    buyerInitials: "SJ",
    lastMessage: "Thank you for the fresh tomatoes! They were perfect.",
    lastMessageTime: "2 hours ago",
    unreadCount: 0,
    status: "resolved",
    rating: 5,
    messages: [
      {
        id: "1",
        senderId: "buyer1",
        senderName: "Sarah Johnson",
        content: "Hi! I'm interested in your organic tomatoes. Are they still available?",
        timestamp: "2024-01-15 10:30",
        isFromFarmer: false,
      },
      {
        id: "2",
        senderId: "farmer1",
        senderName: "You",
        content: "Yes, they are! I have about 20 lbs available. They were just harvested yesterday.",
        timestamp: "2024-01-15 10:45",
        isFromFarmer: true,
      },
      {
        id: "3",
        senderId: "buyer1",
        senderName: "Sarah Johnson",
        content: "Perfect! I'll take 5 lbs. When can I pick them up?",
        timestamp: "2024-01-15 11:00",
        isFromFarmer: false,
      },
      {
        id: "4",
        senderId: "buyer1",
        senderName: "Sarah Johnson",
        content: "Thank you for the fresh tomatoes! They were perfect.",
        timestamp: "2024-01-15 16:30",
        isFromFarmer: false,
      },
    ],
  },
  {
    id: "2",
    buyerName: "Mike Rodriguez",
    buyerInitials: "MR",
    lastMessage: "Do you have any delivery options available?",
    lastMessageTime: "1 day ago",
    unreadCount: 2,
    status: "pending",
    messages: [
      {
        id: "5",
        senderId: "buyer2",
        senderName: "Mike Rodriguez",
        content: "Hi! I'm interested in your weekly vegetable box subscription.",
        timestamp: "2024-01-14 14:20",
        isFromFarmer: false,
      },
      {
        id: "6",
        senderId: "buyer2",
        senderName: "Mike Rodriguez",
        content: "Do you have any delivery options available?",
        timestamp: "2024-01-14 14:25",
        isFromFarmer: false,
      },
    ],
  },
  {
    id: "3",
    buyerName: "Emma Wilson",
    buyerInitials: "EW",
    lastMessage: "Great! I'll place the order now.",
    lastMessageTime: "3 days ago",
    unreadCount: 0,
    status: "active",
    messages: [
      {
        id: "7",
        senderId: "buyer3",
        senderName: "Emma Wilson",
        content: "Are your eggs from free-range chickens?",
        timestamp: "2024-01-12 09:15",
        isFromFarmer: false,
      },
      {
        id: "8",
        senderId: "farmer1",
        senderName: "You",
        content: "Yes, absolutely! Our chickens roam freely on pasture and are fed organic feed.",
        timestamp: "2024-01-12 09:30",
        isFromFarmer: true,
      },
      {
        id: "9",
        senderId: "buyer3",
        senderName: "Emma Wilson",
        content: "Great! I'll place the order now.",
        timestamp: "2024-01-12 09:45",
        isFromFarmer: false,
      },
    ],
  },
]

export function MessagingInterface() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations)
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0])
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredConversations = conversations.filter((conv) =>
    conv.buyerName.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: "farmer1",
      senderName: "You",
      content: newMessage,
      timestamp: new Date().toLocaleString(),
      isFromFarmer: true,
    }

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === selectedConversation.id
          ? {
              ...conv,
              messages: [...conv.messages, message],
              lastMessage: newMessage,
              lastMessageTime: "Just now",
            }
          : conv,
      ),
    )

    setSelectedConversation((prev) =>
      prev
        ? {
            ...prev,
            messages: [...prev.messages, message],
            lastMessage: newMessage,
            lastMessageTime: "Just now",
          }
        : null,
    )

    setNewMessage("")
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "resolved":
        return "secondary"
      case "pending":
        return "destructive"
      default:
        return "default"
    }
  }

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0)

  return (
    <div className="space-y-6">
      {/* Messaging Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <MessageCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{conversations.length}</p>
                <p className="text-sm text-muted-foreground">Total Conversations</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Clock className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalUnread}</p>
                <p className="text-sm text-muted-foreground">Unread Messages</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Star className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">4.9</p>
                <p className="text-sm text-muted-foreground">Avg Customer Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-chart-1/10 rounded-lg">
                <MessageCircle className="h-6 w-6 text-chart-1" />
              </div>
              <div>
                <p className="text-2xl font-bold">95%</p>
                <p className="text-sm text-muted-foreground">Response Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Messaging Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <Card>
          <CardHeader>
            <CardTitle>Messages</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`p-4 cursor-pointer hover:bg-muted/50 border-b ${
                    selectedConversation?.id === conversation.id ? "bg-muted" : ""
                  }`}
                  onClick={() => setSelectedConversation(conversation)}
                >
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{conversation.buyerInitials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium truncate">{conversation.buyerName}</p>
                        <div className="flex items-center gap-2">
                          {conversation.unreadCount > 0 && (
                            <Badge variant="destructive" className="text-xs">
                              {conversation.unreadCount}
                            </Badge>
                          )}
                          <Badge variant={getStatusColor(conversation.status)} className="text-xs">
                            {conversation.status}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-xs text-muted-foreground">{conversation.lastMessageTime}</p>
                        {conversation.rating && (
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs">{conversation.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Interface */}
        <div className="lg:col-span-2">
          {selectedConversation ? (
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{selectedConversation.buyerInitials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{selectedConversation.buyerName}</CardTitle>
                      <Badge variant={getStatusColor(selectedConversation.status)} className="text-xs">
                        {selectedConversation.status}
                      </Badge>
                    </div>
                  </div>
                  {selectedConversation.rating && (
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{selectedConversation.rating}</span>
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col p-0">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedConversation.messages.map((message) => (
                    <div key={message.id} className={`flex ${message.isFromFarmer ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[70%] p-3 rounded-lg ${
                          message.isFromFarmer ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="border-t p-4">
                  <div className="flex gap-2">
                    <Textarea
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="flex-1 min-h-[60px] resize-none"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault()
                          sendMessage()
                        }
                      }}
                    />
                    <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-[600px] flex items-center justify-center">
              <div className="text-center">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Select a conversation to start messaging</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
