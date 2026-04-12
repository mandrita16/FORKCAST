"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Phone, Video, MoreVertical, CheckCheck, AlertCircle, ImageIcon, Paperclip } from "lucide-react"

interface Message {
  id: string
  sender: "user" | "other"
  content: string
  timestamp: Date
  type: "text" | "image" | "system"
  status?: "sent" | "delivered" | "read"
}

interface RealTimeChatProps {
  chatId: string
  userType: "ngo" | "hotel"
  otherParty: {
    name: string
    type: "ngo" | "hotel"
    avatar?: string
    online: boolean
  }
}

export default function RealTimeChat({ chatId, userType, otherParty }: RealTimeChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "other",
      content: "Hello! I saw your surplus food listing. Is the Chicken Biryani still available?",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      type: "text",
      status: "read",
    },
    {
      id: "2",
      sender: "user",
      content: "Yes, we have 40 servings available. When would you like to pick it up?",
      timestamp: new Date(Date.now() - 8 * 60 * 1000),
      type: "text",
      status: "read",
    },
    {
      id: "3",
      sender: "other",
      content: "Perfect! We can send our volunteer within the next hour. The food will help feed 40 families today.",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: "text",
      status: "read",
    },
    {
      id: "4",
      sender: "system",
      content: "Order #ORD-001 has been created for 40 servings of Chicken Biryani",
      timestamp: new Date(Date.now() - 3 * 60 * 1000),
      type: "system",
    },
  ])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Simulate real-time messages
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        // 30% chance of receiving a message
        const mockMessages = [
          "Thank you for the quick response!",
          "Our volunteer is on the way",
          "The food looks great, thank you for helping our community",
          "We've received the order successfully",
          "Is there anything else available today?",
        ]

        const randomMessage = mockMessages[Math.floor(Math.random() * mockMessages.length)]

        const newMsg: Message = {
          id: `msg-${Date.now()}`,
          sender: "other",
          content: randomMessage,
          timestamp: new Date(),
          type: "text",
          status: "delivered",
        }

        setMessages((prev) => [...prev, newMsg])

        // Simulate typing indicator
        setIsTyping(true)
        setTimeout(() => setIsTyping(false), 2000)
      }
    }, 15000) // Check every 15 seconds

    return () => clearInterval(interval)
  }, [])

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: "user",
      content: newMessage,
      timestamp: new Date(),
      type: "text",
      status: "sent",
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")

    // Simulate message status updates
    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === message.id ? { ...msg, status: "delivered" } : msg)))
    }, 1000)

    setTimeout(() => {
      setMessages((prev) => prev.map((msg) => (msg.id === message.id ? { ...msg, status: "read" } : msg)))
    }, 3000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const getMessageStatusIcon = (status?: Message["status"]) => {
    switch (status) {
      case "sent":
        return <CheckCheck className="w-3 h-3 text-muted-foreground" />
      case "delivered":
        return <CheckCheck className="w-3 h-3 text-blue-500" />
      case "read":
        return <CheckCheck className="w-3 h-3 text-green-500" />
      default:
        return null
    }
  }

  return (
    <Card className="glass h-96 flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Avatar className="w-10 h-10">
              <AvatarImage src={otherParty.avatar || "/placeholder.svg"} />
              <AvatarFallback>{otherParty.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {otherParty.online && (
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
            )}
          </div>
          <div>
            <h3 className="font-semibold">{otherParty.name}</h3>
            <p className="text-xs text-muted-foreground">{otherParty.online ? "Online" : "Last seen 5 minutes ago"}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="glass">
            <Phone className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="glass">
            <Video className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="glass">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.type === "system" ? (
                <div className="flex items-center justify-center w-full">
                  <Badge variant="outline" className="glass border-primary/30 bg-transparent text-xs">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {message.content}
                  </Badge>
                </div>
              ) : (
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.sender === "user"
                      ? "cosmic-gradient text-white"
                      : "glass border border-white/20 text-foreground"
                  }`}
                >
                  <p className="text-sm font-open-sans">{message.content}</p>
                  <div
                    className={`flex items-center justify-end space-x-1 mt-1 ${
                      message.sender === "user" ? "text-white/70" : "text-muted-foreground"
                    }`}
                  >
                    <span className="text-xs">{message.timestamp.toLocaleTimeString([], { timeStyle: "short" })}</span>
                    {message.sender === "user" && getMessageStatusIcon(message.status)}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex justify-start"
            >
              <div className="glass border border-white/20 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-1">
                  <div className="flex space-x-1">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0 }}
                      className="w-2 h-2 bg-primary rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.2 }}
                      className="w-2 h-2 bg-primary rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Number.POSITIVE_INFINITY, delay: 0.4 }}
                      className="w-2 h-2 bg-primary rounded-full"
                    />
                  </div>
                  <span className="text-xs text-muted-foreground ml-2">typing...</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="glass">
            <Paperclip className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="glass">
            <ImageIcon className="w-4 h-4" />
          </Button>
          <div className="flex-1 relative">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="glass border-white/20 pr-12"
            />
            <Button
              size="sm"
              className="absolute right-1 top-1 cosmic-gradient hover:neon-glow transition-all duration-300"
              onClick={sendMessage}
              disabled={!newMessage.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
