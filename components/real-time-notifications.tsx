"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bell, AlertTriangle, CheckCircle, Utensils, MapPin, X, Phone, MessageSquare } from "lucide-react"

interface Notification {
  id: string
  type: "urgent" | "order" | "delivery" | "system"
  title: string
  message: string
  timestamp: Date
  priority: "high" | "medium" | "low"
  actionRequired?: boolean
  data?: any
}

interface RealTimeNotificationsProps {
  userType: "ngo" | "hotel"
  onNotificationAction?: (notification: Notification, action: string) => void
}

export default function RealTimeNotifications({ userType, onNotificationAction }: RealTimeNotificationsProps) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)

  // Mock real-time notification data
  const mockNotifications = {
    ngo: [
      {
        type: "urgent" as const,
        title: "Emergency Food Request",
        message: "Flood relief center needs 200 meals urgently. Multiple hotels have surplus available.",
        priority: "high" as const,
        actionRequired: true,
        data: { location: "Downtown Area", people: 200 },
      },
      {
        type: "order" as const,
        title: "New Food Available",
        message: "Grand Palace Hotel just listed 50 servings of Chicken Biryani. Expires in 3 hours.",
        priority: "medium" as const,
        actionRequired: true,
        data: { hotel: "Grand Palace Hotel", food: "Chicken Biryani", servings: 50 },
      },
      {
        type: "delivery" as const,
        title: "Delivery Update",
        message: "Your order from Sunrise Cafe is out for delivery. ETA: 15 minutes.",
        priority: "medium" as const,
        data: { orderId: "ORD-001", eta: "15 minutes" },
      },
    ],
    hotel: [
      {
        type: "urgent" as const,
        title: "Urgent NGO Request",
        message: "Hope Foundation urgently needs food for 150 people. Your surplus matches their requirements.",
        priority: "high" as const,
        actionRequired: true,
        data: { ngo: "Hope Foundation", people: 150 },
      },
      {
        type: "order" as const,
        title: "New Order Received",
        message: "Care Society has ordered your Vegetable Curry (30 servings). Pickup scheduled in 1 hour.",
        priority: "medium" as const,
        data: { ngo: "Care Society", food: "Vegetable Curry", servings: 30 },
      },
      {
        type: "system" as const,
        title: "Waste Alert",
        message: "AI predicts 75% waste risk for your evening buffet. Consider early donation.",
        priority: "medium" as const,
        actionRequired: true,
        data: { wasteRisk: 75, event: "Evening Buffet" },
      },
    ],
  }

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const availableNotifications = mockNotifications[userType]
      if (!availableNotifications || availableNotifications.length === 0) return

      const randomNotification = availableNotifications[Math.floor(Math.random() * availableNotifications.length)]

      const newNotification: Notification = {
        id: `notif-${Date.now()}`,
        ...randomNotification,
        timestamp: new Date(),
      }

      setNotifications((prev) => [newNotification, ...prev.slice(0, 4)]) // Keep only 5 notifications
      setUnreadCount((prev) => prev + 1)

      // Auto-hide notification after 5 seconds if not urgent
      if (randomNotification.priority !== "high") {
        setTimeout(() => {
          setNotifications((prev) => prev.filter((n) => n.id !== newNotification.id))
        }, 5000)
      }
    }, 8000) // New notification every 8 seconds

    return () => clearInterval(interval)
  }, [userType])

  const handleNotificationClick = (notification: Notification) => {
    setUnreadCount((prev) => Math.max(0, prev - 1))
    if (onNotificationAction) {
      onNotificationAction(notification, "view")
    }
  }

  const handleNotificationAction = (notification: Notification, action: string) => {
    if (onNotificationAction) {
      onNotificationAction(notification, action)
    }
    // Remove notification after action
    setNotifications((prev) => prev.filter((n) => n.id !== notification.id))
  }

  const dismissNotification = (notificationId: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId))
    setUnreadCount((prev) => Math.max(0, prev - 1))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return AlertTriangle
      case "order":
        return Utensils
      case "delivery":
        return MapPin
      default:
        return Bell
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "from-red-500 to-red-600"
      case "medium":
        return "from-yellow-500 to-orange-600"
      default:
        return "from-blue-500 to-indigo-600"
    }
  }

  return (
    <>
      {/* Notification Bell */}
      <div className="relative">
        <Button
          variant="ghost"
          className="relative glass hover:neon-glow transition-all duration-300"
          onClick={() => setIsVisible(!isVisible)}
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white font-bold"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </motion.span>
          )}
        </Button>

        {/* Notification Panel */}
        <AnimatePresence>
          {isVisible && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute right-0 top-full mt-2 w-96 z-50"
            >
              <Card className="glass backdrop-blur-xl border-white/20 p-4 max-h-96 overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold font-montserrat">Live Notifications</h3>
                  <Button variant="ghost" size="sm" onClick={() => setIsVisible(false)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {!notifications || notifications.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No new notifications</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {notifications.map((notification) => {
                      const Icon = getNotificationIcon(notification.type)
                      return (
                        <motion.div
                          key={notification.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          className="p-3 glass rounded-lg border-l-4 border-primary cursor-pointer hover:bg-primary/5 transition-colors"
                          onClick={() => handleNotificationClick(notification)}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <div
                                className={`w-8 h-8 bg-gradient-to-r ${getPriorityColor(
                                  notification.priority,
                                )} rounded-lg flex items-center justify-center`}
                              >
                                <Icon className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <h4 className="font-medium text-sm">{notification.title}</h4>
                                <p className="text-xs text-muted-foreground">
                                  {notification.timestamp.toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                dismissNotification(notification.id)
                              }}
                              className="opacity-50 hover:opacity-100"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>

                          <p className="text-sm text-muted-foreground mb-3 font-open-sans">{notification.message}</p>

                          {notification.actionRequired && (
                            <div className="flex gap-2">
                              {notification.type === "urgent" && (
                                <>
                                  <Button
                                    size="sm"
                                    className="bg-gradient-to-r from-red-500 to-red-600 hover:neon-glow transition-all duration-300 text-xs"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleNotificationAction(notification, "respond")
                                    }}
                                  >
                                    <AlertTriangle className="w-3 h-3 mr-1" />
                                    Respond
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="glass border-primary/30 bg-transparent text-xs"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleNotificationAction(notification, "contact")
                                    }}
                                  >
                                    <Phone className="w-3 h-3 mr-1" />
                                    Contact
                                  </Button>
                                </>
                              )}
                              {notification.type === "order" && (
                                <>
                                  <Button
                                    size="sm"
                                    className="cosmic-gradient hover:neon-glow transition-all duration-300 text-xs"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleNotificationAction(notification, "view_order")
                                    }}
                                  >
                                    <Utensils className="w-3 h-3 mr-1" />
                                    View Order
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="glass border-primary/30 bg-transparent text-xs"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      handleNotificationAction(notification, "chat")
                                    }}
                                  >
                                    <MessageSquare className="w-3 h-3 mr-1" />
                                    Chat
                                  </Button>
                                </>
                              )}
                              {notification.type === "system" && (
                                <Button
                                  size="sm"
                                  className="cosmic-gradient hover:neon-glow transition-all duration-300 text-xs"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleNotificationAction(notification, "view_analytics")
                                  }}
                                >
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  View Details
                                </Button>
                              )}
                            </div>
                          )}
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Urgent Notifications */}
      <div className="fixed top-20 right-6 z-50 space-y-2">
        <AnimatePresence>
          {notifications?.length > 0 &&
            notifications
              .filter((n) => n?.priority === "high")
              .slice(0, 2)
              .map((notification) => {
                const Icon = getNotificationIcon(notification.type)
                return (
                  <motion.div
                    key={`floating-${notification.id}`}
                    initial={{ opacity: 0, x: 300 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 300 }}
                    className="w-80"
                  >
                    <Card className="glass backdrop-blur-xl border-red-500/50 p-4 border-l-4 border-l-red-500">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center pulse-glow">
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-red-500">{notification.title}</h4>
                            <p className="text-xs text-muted-foreground">Just now</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => dismissNotification(notification.id)}
                          className="opacity-50 hover:opacity-100"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 font-open-sans">{notification.message}</p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-red-500 to-red-600 hover:neon-glow transition-all duration-300 text-xs"
                          onClick={() => handleNotificationAction(notification, "urgent_respond")}
                        >
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          Respond Now
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
        </AnimatePresence>
      </div>
    </>
  )
}
