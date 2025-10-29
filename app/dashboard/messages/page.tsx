"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, PlusCircle } from "lucide-react"

export default function MessagesPage() {
  const [activeChat, setActiveChat] = useState(1)
  const [messageText, setMessageText] = useState("")

  // Mock conversations data
  const conversations = [
    {
      id: 1,
      name: "Sarah Johnson",
      lastMessage: "Looking forward to the alumni event next month!",
      time: "10:30 AM",
      unread: true,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      name: "Alumni Group Chat",
      lastMessage: "Michael: Has anyone seen the latest newsletter?",
      time: "Yesterday",
      unread: false,
      avatar: "/placeholder.svg?height=40&width=40",
      isGroup: true,
    },
    {
      id: 3,
      name: "David Kim",
      lastMessage: "Thanks for connecting me with your colleague.",
      time: "Yesterday",
      unread: false,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 4,
      name: "Career Services",
      lastMessage: "We have a new job opportunity that matches your profile.",
      time: "Monday",
      unread: false,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 5,
      name: "Emily Rodriguez",
      lastMessage: "Can you share your experience working at Tech Solutions?",
      time: "Last week",
      unread: false,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  // Mock messages for the active conversation
  const messages = [
    {
      id: 1,
      senderId: "other",
      text: "Hi there! How have you been since graduation?",
      time: "10:15 AM",
    },
    {
      id: 2,
      senderId: "me",
      text: "I've been great! Working at a tech company in San Francisco now. How about you?",
      time: "10:18 AM",
    },
    {
      id: 3,
      senderId: "other",
      text: "That sounds exciting! I'm working in research at the university. By the way, are you planning to attend the alumni event next month?",
      time: "10:25 AM",
    },
    {
      id: 4,
      senderId: "me",
      text: "Yes, I already RSVP'd. It'll be great to catch up with everyone in person!",
      time: "10:28 AM",
    },
    {
      id: 5,
      senderId: "other",
      text: "Looking forward to the alumni event next month!",
      time: "10:30 AM",
    },
  ]

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (messageText.trim()) {
      // In a real app, this would send the message to the backend
      console.log("Sending message:", messageText)
      setMessageText("")
    }
  }

  const activeConversation = conversations.find((conv) => conv.id === activeChat)

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-4rem)]">
      <div className="p-4 border-b">
        <h2 className="text-2xl font-bold">Messages</h2>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Conversations List */}
        <div className="w-full md:w-80 border-r overflow-y-auto">
          <div className="p-3 border-b">
            <Button variant="outline" className="w-full justify-start">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Message
            </Button>
          </div>
          <div className="divide-y">
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-3 flex items-center gap-3 cursor-pointer hover:bg-gray-100 ${
                  activeChat === conversation.id ? "bg-gray-100" : ""
                }`}
                onClick={() => setActiveChat(conversation.id)}
              >
                <Avatar>
                  <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                  <AvatarFallback>{conversation.isGroup ? "GC" : conversation.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="font-medium truncate">{conversation.name}</p>
                    <p className="text-xs text-muted-foreground">{conversation.time}</p>
                  </div>
                  <p className={`text-sm truncate ${conversation.unread ? "font-semibold" : "text-muted-foreground"}`}>
                    {conversation.lastMessage}
                  </p>
                </div>
                {conversation.unread && <div className="w-2 h-2 bg-purple-600 rounded-full"></div>}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="hidden md:flex flex-1 flex-col">
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-3 border-b flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={activeConversation.avatar || "/placeholder.svg"} alt={activeConversation.name} />
                  <AvatarFallback>
                    {activeConversation.isGroup ? "GC" : activeConversation.name.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{activeConversation.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {activeConversation.isGroup ? "Group Chat • 5 members" : "Alumni • Class of 2010"}
                  </p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === "me" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          message.senderId === "me" ? "bg-purple-600 text-white" : "bg-gray-100"
                        }`}
                      >
                        <p>{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${message.senderId === "me" ? "text-purple-100" : "text-gray-500"}`}
                        >
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="p-3 border-t">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <p className="text-muted-foreground">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
