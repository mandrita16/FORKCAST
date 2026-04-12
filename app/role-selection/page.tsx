"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Utensils,
  Heart,
  Building,
  Users,
  TrendingUp,
  MapPin,
  ChefHat,
  HandHeart,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import Link from "next/link"

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<"ngo" | "hotel" | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleRoleSelect = (role: "ngo" | "hotel") => {
    setSelectedRole(role)
    setIsTransitioning(true)

    // Redirect after animation
    setTimeout(() => {
      window.location.href = role === "ngo" ? "/ngo-dashboard" : "/hotel-dashboard"
    }, 1500)
  }

  const roles = [
    {
      id: "ngo" as const,
      title: "NGO Track",
      subtitle: "Receive & Distribute Food",
      description: "Access surplus food from hotels and restaurants to feed communities in need",
      icon: Heart,
      features: [
        "Browse available surplus food",
        "Real-time delivery tracking",
        "Impact metrics & reporting",
        "Emergency food requests",
      ],
      color: "from-pink-500 to-rose-600",
      bgColor: "bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950/20 dark:to-rose-950/20",
    },
    {
      id: "hotel" as const,
      title: "Hotel Track",
      subtitle: "Donate Surplus Food",
      description: "Share your excess food with NGOs and make a positive environmental impact",
      icon: Building,
      features: [
        "List surplus food items",
        "Analytics & waste tracking",
        "Donation history & badges",
        "Connect with local NGOs",
      ],
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute top-20 left-20 w-6 h-6 bg-secondary/20 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-20 right-20 w-4 h-4 bg-accent/30 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute top-1/2 left-10 w-5 h-5 bg-primary/25 rounded-full"
        />
      </div>

      {/* Back Button */}
      <Link href="/auth" className="absolute top-6 left-6 z-10">
        <Button variant="ghost" className="glass hover:neon-glow transition-all duration-300">
          <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
          Back to Auth
        </Button>
      </Link>

      <div className="w-full max-w-6xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-12 h-12 cosmic-gradient rounded-xl flex items-center justify-center">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold font-montserrat">Forkcast</span>
          </div>

          <Badge className="mb-4 cosmic-gradient text-white border-0 px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2" />
            Choose Your Path
          </Badge>

          <h1 className="text-4xl md:text-5xl font-black font-montserrat mb-4 bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent">
            How do you want to make an impact?
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-open-sans">
            Select your role to access the features designed specifically for your needs
          </p>
        </motion.div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative"
            >
              <Card
                className={`glass p-8 cursor-pointer transition-all duration-300 hover:neon-glow border-2 ${
                  selectedRole === role.id ? "border-primary neon-glow" : "border-white/20 hover:border-primary/50"
                }`}
                onClick={() => !isTransitioning && handleRoleSelect(role.id)}
              >
                {/* Role Icon */}
                <div
                  className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-r ${role.color}`}
                >
                  <role.icon className="w-8 h-8 text-white" />
                </div>

                {/* Role Info */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold font-montserrat mb-2">{role.title}</h3>
                  <p className="text-primary font-semibold mb-3">{role.subtitle}</p>
                  <p className="text-muted-foreground font-open-sans">{role.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {role.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-sm font-open-sans">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <Button
                  className={`w-full bg-gradient-to-r ${role.color} hover:neon-glow transition-all duration-300 py-6`}
                  disabled={isTransitioning}
                >
                  {isTransitioning && selectedRole === role.id ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      {role.id === "ngo" ? (
                        <HandHeart className="w-5 h-5 mr-2" />
                      ) : (
                        <ChefHat className="w-5 h-5 mr-2" />
                      )}
                      Get Started
                    </>
                  )}
                </Button>

                {/* Selection Indicator */}
                {selectedRole === role.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center"
                  >
                    <ArrowRight className="w-4 h-4 text-white" />
                  </motion.div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { icon: Users, value: "500+", label: "Active Users" },
            { icon: MapPin, value: "50+", label: "Cities" },
            { icon: TrendingUp, value: "10K+", label: "Meals Saved" },
            { icon: Heart, value: "95%", label: "Satisfaction" },
          ].map((stat, index) => (
            <Card key={index} className="glass p-4 text-center">
              <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-lg font-bold font-montserrat text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground font-open-sans">{stat.label}</div>
            </Card>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
