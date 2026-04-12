"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  MapPin,
  Navigation,
  Clock,
  Truck,
  Phone,
  MessageCircle,
  Route,
  CheckCircle,
  AlertCircle,
  User,
  Building,
} from "lucide-react"

interface DeliveryMapProps {
  orderId?: string
  userType?: "ngo" | "hotel"
}

const mockDeliveryData = {
  orderId: "ORD-2024-001",
  status: "in-transit",
  driver: {
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    rating: 4.8,
    vehicle: "Bike - KA 01 AB 1234",
  },
  pickup: {
    name: "Grand Palace Hotel",
    address: "123 MG Road, Bangalore",
    coordinates: { lat: 12.9716, lng: 77.5946 },
    time: "2:30 PM",
  },
  delivery: {
    name: "Hope Foundation",
    address: "456 Brigade Road, Bangalore",
    coordinates: { lat: 12.9698, lng: 77.6124 },
    estimatedTime: "3:15 PM",
  },
  route: {
    distance: "8.5 km",
    duration: "25 mins",
    progress: 65,
  },
}

const mockNearbyLocations = [
  { id: 1, name: "Care Society", type: "ngo", distance: "2.3 km", coordinates: { lat: 12.975, lng: 77.598 } },
  { id: 2, name: "Helping Hands", type: "ngo", distance: "3.1 km", coordinates: { lat: 12.965, lng: 77.6 } },
  { id: 3, name: "Royal Inn Hotel", type: "hotel", distance: "1.8 km", coordinates: { lat: 12.97, lng: 77.59 } },
  { id: 4, name: "Community Kitchen", type: "ngo", distance: "4.2 km", coordinates: { lat: 12.98, lng: 77.61 } },
]

export default function DeliveryMap({ orderId, userType = "ngo" }: DeliveryMapProps) {
  const [currentLocation, setCurrentLocation] = useState({ lat: 12.9716, lng: 77.5946 })
  const [deliveryProgress, setDeliveryProgress] = useState(mockDeliveryData.route.progress)
  const [showNearbyLocations, setShowNearbyLocations] = useState(false)

  useEffect(() => {
    // Simulate real-time location updates
    const interval = setInterval(() => {
      setDeliveryProgress((prev) => {
        const newProgress = Math.min(prev + Math.random() * 2, 100)
        return newProgress
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500"
      case "picked-up":
        return "bg-blue-500"
      case "in-transit":
        return "bg-purple-500"
      case "delivered":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return Clock
      case "picked-up":
        return Truck
      case "in-transit":
        return Navigation
      case "delivered":
        return CheckCircle
      default:
        return AlertCircle
    }
  }

  const StatusIcon = getStatusIcon(mockDeliveryData.status)

  return (
    <div className="space-y-6">
      {/* Map Container */}
      <Card className="glass p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-montserrat flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            {orderId ? "Live Delivery Tracking" : "Delivery Map"}
          </h2>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              className="glass border-primary/30 bg-transparent"
              onClick={() => setShowNearbyLocations(!showNearbyLocations)}
            >
              <Building className="w-4 h-4 mr-1" />
              Nearby
            </Button>
            <Badge className={`${getStatusColor(mockDeliveryData.status)} text-white border-0`}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {mockDeliveryData.status.replace("-", " ")}
            </Badge>
          </div>
        </div>

        {/* Interactive Map Placeholder */}
        <div className="relative h-96 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-lg overflow-hidden">
          {/* Map Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 400 300">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Route Path */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset={`${deliveryProgress}%`} stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#e5e7eb" />
              </linearGradient>
            </defs>
            <path
              d="M 80 120 Q 200 80 320 180"
              stroke="url(#routeGradient)"
              strokeWidth="4"
              fill="none"
              strokeDasharray="8,4"
              className="animate-pulse"
            />
          </svg>

          {/* Pickup Location */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-24 left-16 flex flex-col items-center"
          >
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg">
              <Building className="w-4 h-4" />
            </div>
            <div className="mt-2 bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-lg text-xs font-medium">Pickup</div>
          </motion.div>

          {/* Delivery Location */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute bottom-24 right-16 flex flex-col items-center"
          >
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="mt-2 bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-lg text-xs font-medium">
              Delivery
            </div>
          </motion.div>

          {/* Moving Delivery Vehicle */}
          <motion.div
            className="absolute top-32 left-48 flex flex-col items-center"
            animate={{
              x: [0, 50, 100, 150],
              y: [0, -10, 20, 40],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          >
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white shadow-lg pulse-glow">
              <Truck className="w-3 h-3" />
            </div>
          </motion.div>

          {/* Nearby Locations */}
          {showNearbyLocations &&
            mockNearbyLocations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`absolute ${
                  index === 0
                    ? "top-16 right-24"
                    : index === 1
                      ? "bottom-16 left-32"
                      : index === 2
                        ? "top-32 right-32"
                        : "bottom-32 right-48"
                } flex flex-col items-center cursor-pointer hover:scale-110 transition-transform`}
              >
                <div
                  className={`w-6 h-6 ${
                    location.type === "ngo" ? "bg-orange-500" : "bg-cyan-500"
                  } rounded-full flex items-center justify-center text-white shadow-lg`}
                >
                  {location.type === "ngo" ? <User className="w-3 h-3" /> : <Building className="w-3 h-3" />}
                </div>
                <div className="mt-1 bg-white dark:bg-gray-800 px-1 py-0.5 rounded shadow text-xs">
                  {location.distance}
                </div>
              </motion.div>
            ))}
        </div>

        {/* Route Progress */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Delivery Progress</span>
            <span className="text-sm text-muted-foreground">{Math.round(deliveryProgress)}% Complete</span>
          </div>
          <Progress value={deliveryProgress} className="h-2" />

          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Route className="w-4 h-4 text-blue-500" />
              <span>Distance: {mockDeliveryData.route.distance}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-purple-500" />
              <span>Duration: {mockDeliveryData.route.duration}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Navigation className="w-4 h-4 text-green-500" />
              <span>ETA: {mockDeliveryData.delivery.estimatedTime}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Delivery Details */}
      {orderId && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Driver Information */}
          <Card className="glass p-6">
            <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
              <User className="w-5 h-5 mr-2" />
              Delivery Driver
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{mockDeliveryData.driver.name}</div>
                  <div className="text-sm text-muted-foreground">{mockDeliveryData.driver.vehicle}</div>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="text-yellow-500">★</div>
                  <span className="text-sm">{mockDeliveryData.driver.rating}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="flex-1 glass border-primary/30 bg-transparent">
                  <Phone className="w-4 h-4 mr-1" />
                  Call
                </Button>
                <Button size="sm" variant="outline" className="flex-1 glass border-primary/30 bg-transparent">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Message
                </Button>
              </div>
            </div>
          </Card>

          {/* Delivery Timeline */}
          <Card className="glass p-6">
            <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Delivery Timeline
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="text-sm font-medium">Order Confirmed</div>
                  <div className="text-xs text-muted-foreground">2:00 PM</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="text-sm font-medium">Food Picked Up</div>
                  <div className="text-xs text-muted-foreground">{mockDeliveryData.pickup.time}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full pulse-glow"></div>
                <div>
                  <div className="text-sm font-medium">In Transit</div>
                  <div className="text-xs text-muted-foreground">Current</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground">Delivery</div>
                  <div className="text-xs text-muted-foreground">{mockDeliveryData.delivery.estimatedTime}</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Nearby Locations List */}
      {showNearbyLocations && (
        <Card className="glass p-6">
          <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
            <Building className="w-5 h-5 mr-2" />
            Nearby {userType === "ngo" ? "Hotels & Restaurants" : "NGOs"}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {mockNearbyLocations
              .filter((loc) => (userType === "ngo" ? loc.type === "hotel" : loc.type === "ngo"))
              .map((location) => (
                <motion.div
                  key={location.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 glass rounded-lg cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{location.name}</h4>
                    <Badge variant="secondary" className="text-xs">
                      {location.distance}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>Available for pickup</span>
                  </div>
                  <Button size="sm" className="w-full mt-3 cosmic-gradient">
                    {userType === "ngo" ? "View Menu" : "Contact"}
                  </Button>
                </motion.div>
              ))}
          </div>
        </Card>
      )}
    </div>
  )
}
