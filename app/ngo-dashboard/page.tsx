"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, MapPin, Truck, Calendar, Building } from "lucide-react"
import LiveOrderTracking from "@/components/live-order-tracking"
import DeliveryMap from "@/components/delivery-map"
import Link from "next/link"
import RealTimeNotifications from "@/components/real-time-notifications"
import { useFood } from "@/lib/food-context"
import { motion } from "framer-motion"

export default function NGODashboard() {
  const { availableFood, collectFood } = useFood()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      <RealTimeNotifications userType="ngo" />

      {/* Header */}
      <header className="bg-primary text-white py-4 px-6">
        <h1 className="text-3xl font-bold">NGO Dashboard</h1>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Welcome to the NGO Dashboard</h2>
          <p className="text-lg">Here you can manage food deliveries and track orders in real-time.</p>
        </div>

        {/* Live Order Tracking */}
        <div className="mb-8">
          <LiveOrderTracking orderId="ngo-orders" userType="ngo" />
        </div>

        {/* Delivery Map Section */}
        <div className="mb-8">
          <DeliveryMap userType="ngo" />
        </div>

        {/* Stats Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Available Food Items */}
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Available Food
              </h3>
              <div className="space-y-4">
                {availableFood.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No food items available at the moment. Check back later!
                  </p>
                ) : (
                  availableFood.map((food) => (
                    <motion.div
                      key={food.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 glass rounded-lg border border-white/10"
                    >
                      <div className="flex items-start space-x-4">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-lg mb-1">{food.name}</h4>
                          <div className="flex items-center space-x-2 mb-2">
                            <Building className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">{food.organization}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{food.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm">
                              <span className="text-muted-foreground">Quantity: {food.quantity}</span>
                              <span className="text-muted-foreground">Shelf life: {food.shelfLife}</span>
                            </div>
                            <Button
                              onClick={() => collectFood(food.id)}
                              className="cosmic-gradient hover:neon-glow transition-all duration-300"
                            >
                              Collect Food
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold font-montserrat mb-4">Quick Actions</h3>
              <div className="grid md:grid-cols-2 gap-3">
                <Button className="cosmic-gradient hover:neon-glow transition-all duration-300">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Request Urgent Food
                </Button>
                <Button variant="outline" className="glass border-primary/30 bg-transparent">
                  <MapPin className="w-4 h-4 mr-2" />
                  Nearby Hotels
                </Button>
                {/* Delivery Tracking Button */}
                <Link href="/delivery-tracking" className="col-span-full">
                  <Button variant="outline" className="w-full glass border-primary/30 bg-transparent">
                    <Truck className="w-4 h-4 mr-2" />
                    Track All Deliveries
                  </Button>
                </Link>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Sidebar Content */}
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold font-montserrat mb-4">Sidebar</h3>
              <p className="text-lg">Additional information and controls.</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
