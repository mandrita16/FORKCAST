"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useFood } from "@/lib/food-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import RealTimeNotifications from "@/components/real-time-notifications"
import LiveOrderTracking from "@/components/live-order-tracking"
import RealTimeChat from "@/components/real-time-chat"
import DeliveryMap from "@/components/delivery-map"
import {
  Utensils,
  Building,
  Plus,
  Upload,
  Users,
  TrendingUp,
  Award,
  AlertTriangle,
  Bell,
  BarChart3,
  Calendar,
  Star,
  Heart,
  Leaf,
  Target,
  Zap,
  CheckCircle,
  Camera,
  MapPin,
  Phone,
  MessageCircle,
  Truck,
} from "lucide-react"
import Link from "next/link"

// Mock data for hotel's food donations
const mockDonationHistory = [
  {
    id: 1,
    name: "Vegetable Curry & Rice",
    quantity: "50 servings",
    ngo: "Hope Foundation",
    date: "2024-01-15",
    status: "completed",
    rating: 4.8,
    peopleServed: 50,
  },
  {
    id: 2,
    name: "Fresh Bread Assortment",
    quantity: "30 items",
    ngo: "Care Society",
    date: "2024-01-14",
    status: "completed",
    rating: 4.6,
    peopleServed: 30,
  },
  {
    id: 3,
    name: "Chicken Biryani",
    quantity: "40 servings",
    ngo: "Helping Hands",
    date: "2024-01-13",
    status: "in-transit",
    rating: null,
    peopleServed: 40,
  },
]

const mockUrgentRequests = [
  {
    id: 1,
    ngo: "Emergency Relief NGO",
    people: 200,
    urgency: "high",
    location: "Downtown Area",
    time: "2 hours ago",
    description: "Flood relief - urgent food needed for displaced families",
  },
  {
    id: 2,
    ngo: "Community Kitchen",
    people: 80,
    urgency: "medium",
    location: "East District",
    time: "4 hours ago",
    description: "Daily meal service running low on supplies",
  },
]

export default function HotelDashboard() {
  const { hotelHistory, addFood } = useFood()
  const [showAddFoodDialog, setShowAddFoodDialog] = useState(false)
  const [isDisasterMode, setIsDisasterMode] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [showChat, setShowChat] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    quantity: "",
    shelfLife: "",
    category: "",
  })

  const stats = [
    { icon: Users, value: "2,847", label: "People Fed", change: "+15%", color: "from-blue-500 to-indigo-600" },
    { icon: Utensils, value: "156", label: "Donations Made", change: "+12%", color: "from-green-500 to-emerald-600" },
    { icon: Award, value: "4.9", label: "Average Rating", change: "+0.3", color: "from-yellow-500 to-orange-600" },
    { icon: Leaf, value: "89%", label: "Waste Reduced", change: "+7%", color: "from-purple-500 to-pink-600" },
  ]

  const badges = [
    { name: "Eco Warrior", icon: Leaf, color: "from-green-500 to-emerald-600", earned: true, level: "Gold" },
    { name: "Community Hero", icon: Heart, color: "from-pink-500 to-rose-600", earned: true, level: "Silver" },
    { name: "Efficiency Master", icon: Zap, color: "from-yellow-500 to-orange-600", earned: false, level: "Bronze" },
    { name: "Impact Champion", icon: Target, color: "from-blue-500 to-indigo-600", earned: true, level: "Platinum" },
  ]

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmitFood = () => {
    if (!formData.name || !formData.quantity || !formData.shelfLife || !formData.category) {
      alert("Please fill in all required fields")
      return
    }

    addFood({
      name: formData.name,
      description: formData.description,
      quantity: formData.quantity,
      shelfLife: formData.shelfLife,
      category: formData.category,
      image: selectedImage || "/placeholder.jpg",
      organization: "Grand Palace Hotel",
    })

    setShowAddFoodDialog(false)
    setFormData({ name: "", description: "", quantity: "", shelfLife: "", category: "" })
    setSelectedImage(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "in-transit":
        return "bg-blue-500"
      case "pending":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "from-red-500 to-red-600"
      case "medium":
        return "from-yellow-500 to-orange-600"
      default:
        return "from-green-500 to-emerald-600"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      <RealTimeNotifications userType="hotel" />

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
              <Badge className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0">
                <Building className="w-3 h-3 mr-1" />
                Hotel Dashboard
              </Badge>
            </div>

            <div className="flex items-center space-x-4">
              {/* Disaster Mode Toggle */}
              <Button
                variant={isDisasterMode ? "default" : "outline"}
                className={`${
                  isDisasterMode
                    ? "bg-red-500 hover:bg-red-600 text-white pulse-glow"
                    : "glass border-red-500/50 text-red-500 hover:bg-red-500/10"
                } transition-all duration-300`}
                onClick={() => setIsDisasterMode(!isDisasterMode)}
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                {isDisasterMode ? "Disaster Mode ON" : "Disaster Mode"}
              </Button>

              <Button variant="ghost" className="glass" onClick={() => setShowChat(!showChat)}>
                <MessageCircle className="w-5 h-5" />
              </Button>

              {/* Notifications */}
              <Button variant="ghost" className="relative glass">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                  {mockUrgentRequests.length}
                </span>
              </Button>

              {/* Add Food Button */}
              <Button
                className="cosmic-gradient hover:neon-glow transition-all duration-300"
                onClick={() => setShowAddFoodDialog(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Food
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <Card className="glass p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold font-montserrat mb-2">Welcome back, Grand Palace Hotel!</h1>
                <p className="text-muted-foreground font-open-sans">
                  Continue making a positive impact by sharing your surplus food with those in need.
                </p>
              </div>
              <div className="hidden md:block">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <Building className="w-10 h-10 text-white" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mb-8">
          <LiveOrderTracking orderId="hotel-orders" userType="hotel" />
        </div>

        {/* Delivery Map */}
        <div className="mb-8">
          <DeliveryMap userType="hotel" />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="glass p-6 hover:neon-glow transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-2xl font-bold font-montserrat text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-open-sans">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Urgent Requests */}
            {mockUrgentRequests.length > 0 && (
              <Card className="glass p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold font-montserrat flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
                    Urgent NGO Requests
                  </h2>
                  <Badge className="bg-orange-500 text-white">{mockUrgentRequests.length} Active</Badge>
                </div>

                <div className="space-y-4">
                  {mockUrgentRequests.map((request) => (
                    <motion.div
                      key={request.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-4 glass rounded-lg border-l-4 border-orange-500"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{request.ngo}</h3>
                          <p className="text-sm text-muted-foreground">
                            {request.location} • {request.time}
                          </p>
                        </div>
                        <Badge className={`bg-gradient-to-r ${getUrgencyColor(request.urgency)} text-white border-0`}>
                          {request.urgency} priority
                        </Badge>
                      </div>
                      <p className="text-sm mb-3 font-open-sans">{request.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm">
                          <Users className="w-4 h-4 text-primary" />
                          <span>{request.people} people need food</span>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="glass border-primary/30 bg-transparent">
                            <Phone className="w-4 h-4 mr-1" />
                            Contact
                          </Button>
                          <Button size="sm" className="cosmic-gradient">
                            Respond
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            )}

            {/* Analytics Dashboard */}
            <Card className="glass p-6">
              <h2 className="text-xl font-bold font-montserrat mb-6 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Impact Analytics
              </h2>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3 glass">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="trends">Trends</TabsTrigger>
                  <TabsTrigger value="impact">Impact</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold">Monthly Progress</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Donations Made</span>
                            <span>156/200</span>
                          </div>
                          <Progress value={78} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>People Fed</span>
                            <span>2,847/3,000</span>
                          </div>
                          <Progress value={95} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Waste Reduced</span>
                            <span>89%</span>
                          </div>
                          <Progress value={89} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-semibold">Food Categories</h3>
                      <div className="space-y-2">
                        {[
                          { name: "Main Course", percentage: 45, color: "bg-blue-500" },
                          { name: "Bakery Items", percentage: 30, color: "bg-green-500" },
                          { name: "Desserts", percentage: 15, color: "bg-yellow-500" },
                          { name: "Beverages", percentage: 10, color: "bg-purple-500" },
                        ].map((category, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${category.color}`} />
                              <span className="text-sm">{category.name}</span>
                            </div>
                            <span className="text-sm font-medium">{category.percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="trends" className="mt-6">
                  <div className="text-center py-12">
                    <TrendingUp className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">Trend analysis coming soon</p>
                  </div>
                </TabsContent>

                <TabsContent value="impact" className="mt-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <Card className="glass p-4 text-center">
                      <Users className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                      <div className="text-2xl font-bold text-blue-500">2,847</div>
                      <div className="text-sm text-muted-foreground">Lives Impacted</div>
                    </Card>
                    <Card className="glass p-4 text-center">
                      <Leaf className="w-8 h-8 mx-auto mb-2 text-green-500" />
                      <div className="text-2xl font-bold text-green-500">1.2T</div>
                      <div className="text-sm text-muted-foreground">CO2 Saved</div>
                    </Card>
                    <Card className="glass p-4 text-center">
                      <Award className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                      <div className="text-2xl font-bold text-yellow-500">15</div>
                      <div className="text-sm text-muted-foreground">Awards Earned</div>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>

            {/* Donation History */}
            <Card className="glass p-6">
              <h2 className="text-xl font-bold font-montserrat mb-6 flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Recent Donations
              </h2>

              <div className="space-y-4">
                {mockDonationHistory.map((donation) => (
                  <div key={donation.id} className="p-4 glass rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{donation.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {donation.ngo} • {donation.date}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`${getStatusColor(donation.status)} text-white border-0`}>
                          {donation.status}
                        </Badge>
                        {donation.rating && (
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{donation.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>{donation.quantity}</span>
                      <span className="text-primary font-medium">{donation.peopleServed} people served</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievement Badges */}
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Achievement Badges
              </h3>
              <div className="space-y-3">
                {badges.map((badge, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className={`p-3 rounded-lg ${
                      badge.earned ? `bg-gradient-to-r ${badge.color} text-white` : "bg-muted/50 text-muted-foreground"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <badge.icon className="w-5 h-5" />
                        <div>
                          <div className="font-medium text-sm">{badge.name}</div>
                          <div className="text-xs opacity-80">{badge.level}</div>
                        </div>
                      </div>
                      {badge.earned && <CheckCircle className="w-4 h-4" />}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* History */}
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                History
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {hotelHistory.length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-4">
                    No food items added yet. Use "Add Food" to start sharing!
                  </p>
                ) : (
                  hotelHistory.map((food) => (
                    <motion.div
                      key={food.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 glass rounded-lg border border-white/10"
                    >
                      <div className="flex items-start space-x-3">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm truncate">{food.name}</h4>
                          <p className="text-xs text-muted-foreground">{food.organization}</p>
                          <p className="text-xs text-muted-foreground">Shelf life: {food.shelfLife}</p>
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
              <div className="space-y-3">
                <Button
                  className="w-full cosmic-gradient hover:neon-glow transition-all duration-300"
                  onClick={() => setShowAddFoodDialog(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Food Item
                </Button>
                <Button variant="outline" className="w-full glass border-primary/30 bg-transparent">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Full Analytics
                </Button>
                <Button variant="outline" className="w-full glass border-primary/30 bg-transparent">
                  <MapPin className="w-4 h-4 mr-2" />
                  Nearby NGOs
                </Button>
                <Link href="/delivery-tracking">
                  <Button variant="outline" className="w-full glass border-primary/30 bg-transparent">
                    <Truck className="w-4 h-4 mr-2" />
                    Track Deliveries
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {showChat && (
        <div className="fixed bottom-4 right-4 z-50">
          <RealTimeChat userType="hotel" />
        </div>
      )}

      {/* Add Food Dialog */}
      <Dialog open={showAddFoodDialog} onOpenChange={setShowAddFoodDialog}>
        <DialogContent className="glass backdrop-blur-xl border-white/20 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>Add Surplus Food Item</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Image Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Food Image</label>
              <div className="border-2 border-dashed border-primary/30 rounded-lg p-6 text-center glass">
                {selectedImage ? (
                  <div className="relative">
                    <img
                      src={selectedImage || "/placeholder.svg"}
                      alt="Food preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2 glass bg-transparent"
                      onClick={() => setSelectedImage(null)}
                    >
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div>
                    <Camera className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">Upload a photo of your food item</p>
                    <Button variant="outline" className="glass border-primary/30 bg-transparent" asChild>
                      <label htmlFor="image-upload" className="cursor-pointer">
                        <Upload className="w-4 h-4 mr-2" />
                        Choose Image
                      </label>
                    </Button>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Food Name</label>
                <Input
                  placeholder="e.g., Vegetable Curry"
                  className="glass border-white/20"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                  <SelectTrigger className="glass border-white/20">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="glass backdrop-blur-xl border-white/20">
                    <SelectItem value="main-course">Main Course</SelectItem>
                    <SelectItem value="bakery">Bakery Items</SelectItem>
                    <SelectItem value="dessert">Desserts</SelectItem>
                    <SelectItem value="beverages">Beverages</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea
                placeholder="Describe the food item, ingredients, and any special notes..."
                className="glass border-white/20"
                rows={3}
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Quantity</label>
                <Input
                  placeholder="e.g., 50 servings"
                  className="glass border-white/20"
                  value={formData.quantity}
                  onChange={(e) => handleInputChange("quantity", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Shelf Life</label>
                <Select value={formData.shelfLife} onValueChange={(value) => handleInputChange("shelfLife", value)}>
                  <SelectTrigger className="glass border-white/20">
                    <SelectValue placeholder="Select shelf life" />
                  </SelectTrigger>
                  <SelectContent className="glass backdrop-blur-xl border-white/20">
                    <SelectItem value="1-hour">1 hour</SelectItem>
                    <SelectItem value="2-hours">2 hours</SelectItem>
                    <SelectItem value="4-hours">4 hours</SelectItem>
                    <SelectItem value="6-hours">6 hours</SelectItem>
                    <SelectItem value="8-hours">8 hours</SelectItem>
                    <SelectItem value="12-hours">12 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                className="flex-1 glass border-white/20 bg-transparent"
                onClick={() => setShowAddFoodDialog(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 cosmic-gradient hover:neon-glow transition-all duration-300"
                onClick={handleSubmitFood}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Food Item
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
