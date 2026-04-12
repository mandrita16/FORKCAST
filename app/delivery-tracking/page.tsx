"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import DeliveryMap from "@/components/delivery-map"
import { MapPin, Search, Filter, Truck, Clock, CheckCircle, AlertTriangle, Utensils } from "lucide-react"
import Link from "next/link"

const mockActiveDeliveries = [
  {
    id: "ORD-2024-001",
    from: "Grand Palace Hotel",
    to: "Hope Foundation",
    status: "in-transit",
    driver: "Rajesh Kumar",
    eta: "3:15 PM",
    progress: 65,
    items: "Vegetable Curry & Rice (50 servings)",
  },
  {
    id: "ORD-2024-002",
    from: "Royal Inn Hotel",
    to: "Care Society",
    status: "picked-up",
    driver: "Priya Sharma",
    eta: "4:30 PM",
    progress: 25,
    items: "Fresh Bread Assortment (30 items)",
  },
  {
    id: "ORD-2024-003",
    from: "City Restaurant",
    to: "Helping Hands",
    status: "pending",
    driver: "Assigned Soon",
    eta: "5:00 PM",
    progress: 0,
    items: "Mixed Vegetables (40 servings)",
  },
]

export default function DeliveryTrackingPage() {
  const [selectedDelivery, setSelectedDelivery] = useState<string | null>("ORD-2024-001")
  const [searchQuery, setSearchQuery] = useState("")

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
        return Truck
      case "delivered":
        return CheckCircle
      default:
        return AlertTriangle
    }
  }

  const filteredDeliveries = mockActiveDeliveries.filter(
    (delivery) =>
      delivery.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      delivery.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      delivery.to.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="glass backdrop-blur-md border-b border-white/10 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 cosmic-gradient rounded-lg flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold font-montserrat">Forkcast</span>
              </Link>
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0">
                <MapPin className="w-3 h-3 mr-1" />
                Delivery Tracking
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search deliveries..."
                  className="pl-10 glass border-white/20"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" className="glass border-primary/30 bg-transparent">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Delivery List */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="glass p-6">
              <h2 className="text-xl font-bold font-montserrat mb-6 flex items-center">
                <Truck className="w-5 h-5 mr-2" />
                Active Deliveries
              </h2>

              <div className="space-y-4">
                {filteredDeliveries.map((delivery) => {
                  const StatusIcon = getStatusIcon(delivery.status)
                  return (
                    <motion.div
                      key={delivery.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 glass rounded-lg cursor-pointer transition-all duration-300 ${
                        selectedDelivery === delivery.id ? "ring-2 ring-primary/50 neon-glow" : ""
                      }`}
                      onClick={() => setSelectedDelivery(delivery.id)}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-medium text-sm">{delivery.id}</div>
                        <Badge className={`${getStatusColor(delivery.status)} text-white border-0 text-xs`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {delivery.status.replace("-", " ")}
                        </Badge>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">From:</span>
                          <span className="font-medium">{delivery.from}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">To:</span>
                          <span className="font-medium">{delivery.to}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Driver:</span>
                          <span className="font-medium">{delivery.driver}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">ETA:</span>
                          <span className="font-medium text-primary">{delivery.eta}</span>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-white/10">
                        <div className="text-xs text-muted-foreground mb-1">Items:</div>
                        <div className="text-xs">{delivery.items}</div>
                      </div>

                      {delivery.status !== "pending" && (
                        <div className="mt-3">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Progress</span>
                            <span>{delivery.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-1 rounded-full transition-all duration-300"
                              style={{ width: `${delivery.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold font-montserrat mb-4">Today's Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Deliveries</span>
                  <span className="font-bold text-primary">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Completed</span>
                  <span className="font-bold text-green-500">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">In Progress</span>
                  <span className="font-bold text-purple-500">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pending</span>
                  <span className="font-bold text-yellow-500">1</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Map View */}
          <div className="lg:col-span-2">
            <DeliveryMap orderId={selectedDelivery || undefined} userType="ngo" />
          </div>
        </div>
      </div>
    </div>
  )
}
