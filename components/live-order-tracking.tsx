"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MapPin, Clock, User, Phone, MessageSquare, CheckCircle, Truck, Package, Star, Navigation } from "lucide-react"

interface OrderStatus {
  id: string
  status: "confirmed" | "preparing" | "pickup" | "in_transit" | "delivered"
  timestamp: Date
  message: string
}

interface LiveOrderTrackingProps {
  orderId: string
  userType: "ngo" | "hotel"
}

export default function LiveOrderTracking({ orderId, userType }: LiveOrderTrackingProps) {
  const [currentStatus, setCurrentStatus] = useState<OrderStatus["status"]>("confirmed")
  const [progress, setProgress] = useState(20)
  const [estimatedTime, setEstimatedTime] = useState(25)
  const [volunteerLocation, setVolunteerLocation] = useState({ lat: 28.6139, lng: 77.209 })
  const [orderStatuses, setOrderStatuses] = useState<OrderStatus[]>([
    {
      id: "1",
      status: "confirmed",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      message: "Order confirmed by Grand Palace Hotel",
    },
  ])

  // Mock volunteer data
  const volunteer = {
    name: "Raj Kumar",
    phone: "+91 98765 43210",
    rating: 4.8,
    vehicle: "Bike",
    photo: "/placeholder.svg?height=40&width=40",
  }

  // Mock order data
  const orderData = {
    hotel: "Grand Palace Hotel",
    ngo: "Hope Foundation",
    items: [
      { name: "Chicken Biryani", quantity: "40 servings" },
      { name: "Vegetable Curry", quantity: "30 servings" },
    ],
    totalServings: 70,
    pickupAddress: "123 Hotel Street, Downtown",
    deliveryAddress: "456 NGO Lane, Community Center",
  }

  // Simulate real-time order progress
  useEffect(() => {
    const statusFlow: OrderStatus["status"][] = ["confirmed", "preparing", "pickup", "in_transit", "delivered"]
    const progressSteps = [20, 40, 60, 80, 100]
    const timeSteps = [25, 20, 15, 10, 0]

    const interval = setInterval(() => {
      const currentIndex = statusFlow.indexOf(currentStatus)
      if (currentIndex < statusFlow.length - 1) {
        const nextStatus = statusFlow[currentIndex + 1]
        const nextProgress = progressSteps[currentIndex + 1]
        const nextTime = timeSteps[currentIndex + 1]

        setCurrentStatus(nextStatus)
        setProgress(nextProgress)
        setEstimatedTime(nextTime)

        // Add new status update
        const newStatus: OrderStatus = {
          id: `${currentIndex + 2}`,
          status: nextStatus,
          timestamp: new Date(),
          message: getStatusMessage(nextStatus),
        }

        setOrderStatuses((prev) => [...prev, newStatus])

        // Simulate volunteer movement
        if (nextStatus === "in_transit") {
          const moveInterval = setInterval(() => {
            setVolunteerLocation((prev) => ({
              lat: prev.lat + (Math.random() - 0.5) * 0.001,
              lng: prev.lng + (Math.random() - 0.5) * 0.001,
            }))
          }, 2000)

          setTimeout(() => clearInterval(moveInterval), 10000)
        }
      }
    }, 8000) // Progress every 8 seconds

    return () => clearInterval(interval)
  }, [currentStatus])

  const getStatusMessage = (status: OrderStatus["status"]) => {
    const messages = {
      confirmed: "Order confirmed by Grand Palace Hotel",
      preparing: "Food is being prepared and packaged",
      pickup: "Volunteer has arrived for pickup",
      in_transit: "Order is on the way to destination",
      delivered: "Order delivered successfully",
    }
    return messages[status]
  }

  const getStatusIcon = (status: OrderStatus["status"]) => {
    const icons = {
      confirmed: CheckCircle,
      preparing: Package,
      pickup: User,
      in_transit: Truck,
      delivered: CheckCircle,
    }
    return icons[status]
  }

  const getStatusColor = (status: OrderStatus["status"]) => {
    const colors = {
      confirmed: "text-blue-500",
      preparing: "text-yellow-500",
      pickup: "text-orange-500",
      in_transit: "text-purple-500",
      delivered: "text-green-500",
    }
    return colors[status]
  }

  return (
    <div className="space-y-6">
      {/* Order Header */}
      <Card className="glass p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold font-montserrat">Order #{orderId}</h2>
            <p className="text-muted-foreground">
              {userType === "ngo" ? `From ${orderData.hotel}` : `To ${orderData.ngo}`}
            </p>
          </div>
          <Badge className="cosmic-gradient text-white border-0 px-4 py-2">{orderData.totalServings} servings</Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Order Progress</span>
            <span className="text-sm text-muted-foreground">
              {estimatedTime > 0 ? `ETA: ${estimatedTime} minutes` : "Delivered"}
            </span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Current Status */}
        <div className="flex items-center space-x-3 p-4 glass rounded-lg">
          <div className="w-10 h-10 cosmic-gradient rounded-full flex items-center justify-center">
            {(() => {
              const Icon = getStatusIcon(currentStatus)
              return <Icon className="w-5 h-5 text-white" />
            })()}
          </div>
          <div>
            <h3 className="font-semibold capitalize">{currentStatus.replace("_", " ")}</h3>
            <p className="text-sm text-muted-foreground">{getStatusMessage(currentStatus)}</p>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Live Map */}
        <Card className="glass p-6">
          <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            Live Tracking
          </h3>

          {/* Mock Map */}
          <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg relative overflow-hidden mb-4">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Navigation className="w-12 h-12 mx-auto mb-4 text-primary" />
                <p className="text-muted-foreground">Live Map View</p>
                <p className="text-sm text-muted-foreground">
                  Volunteer Location: {volunteerLocation.lat.toFixed(4)}, {volunteerLocation.lng.toFixed(4)}
                </p>
              </div>
            </div>

            {/* Animated Volunteer Marker */}
            {currentStatus === "in_transit" && (
              <motion.div
                animate={{
                  x: [100, 150, 200, 250],
                  y: [100, 120, 140, 160],
                }}
                transition={{
                  duration: 10,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                className="absolute w-4 h-4 bg-red-500 rounded-full shadow-lg"
              />
            )}
          </div>

          {/* Addresses */}
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full mt-2" />
              <div>
                <p className="font-medium text-sm">Pickup Location</p>
                <p className="text-sm text-muted-foreground">{orderData.pickupAddress}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-red-500 rounded-full mt-2" />
              <div>
                <p className="font-medium text-sm">Delivery Location</p>
                <p className="text-sm text-muted-foreground">{orderData.deliveryAddress}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Volunteer Info & Status Timeline */}
        <div className="space-y-6">
          {/* Volunteer Info */}
          {currentStatus !== "confirmed" && currentStatus !== "preparing" && (
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                <User className="w-5 h-5 mr-2" />
                Delivery Volunteer
              </h3>

              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={volunteer.photo || "/placeholder.svg"}
                  alt={volunteer.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">{volunteer.name}</h4>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <span>{volunteer.vehicle}</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{volunteer.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 glass border-primary/30 bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
                <Button size="sm" className="flex-1 cosmic-gradient hover:neon-glow transition-all duration-300">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Chat
                </Button>
              </div>
            </Card>
          )}

          {/* Status Timeline */}
          <Card className="glass p-6">
            <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Order Timeline
            </h3>

            <div className="space-y-4">
              {orderStatuses.map((status, index) => {
                const Icon = getStatusIcon(status.status)
                const isActive = status.status === currentStatus
                const isCompleted = orderStatuses.findIndex((s) => s.status === currentStatus) > index

                return (
                  <motion.div
                    key={status.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isActive
                          ? "cosmic-gradient pulse-glow"
                          : isCompleted
                            ? "bg-green-500"
                            : "bg-muted border-2 border-muted-foreground"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive || isCompleted ? "text-white" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-medium capitalize ${isActive ? "text-primary" : ""}`}>
                          {status.status.replace("_", " ")}
                        </h4>
                        <span className="text-xs text-muted-foreground">{status.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{status.message}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Order Items */}
      <Card className="glass p-6">
        <h3 className="text-lg font-semibold font-montserrat mb-4">Order Items</h3>
        <div className="space-y-3">
          {orderData.items.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 glass rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium">{item.name}</h4>
                  <p className="text-sm text-muted-foreground">{item.quantity}</p>
                </div>
              </div>
              <Badge variant="outline" className="glass border-primary/30 bg-transparent">
                Ready
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
