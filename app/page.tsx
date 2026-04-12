"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Utensils, Brain, MapPin, Users, TrendingUp, Sparkles, ChefHat, Heart, Zap, Globe } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  const [bowlFilled, setBowlFilled] = useState(0)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3])

  useEffect(() => {
    const timer = setInterval(() => {
      setBowlFilled((prev) => (prev < 100 ? prev + 2 : 0))
    }, 100)
    return () => clearInterval(timer)
  }, [])

  const stats = [
    { icon: Users, value: "50K+", label: "Meals Saved" },
    { icon: MapPin, value: "200+", label: "Partner Hotels" },
    { icon: Heart, value: "100+", label: "NGOs Connected" },
    { icon: TrendingUp, value: "85%", label: "Waste Reduced" },
  ]

  const features = [
    {
      icon: Brain,
      title: "AI Food Classification",
      description: "Instantly identify food types and estimate portions using advanced computer vision",
    },
    {
      icon: TrendingUp,
      title: "Waste Prediction",
      description: "Predict surplus food generation patterns to optimize donation timing",
    },
    {
      icon: MapPin,
      title: "Smart Matching",
      description: "Connect nearby hotels with NGOs for efficient food distribution",
    },
    {
      icon: Zap,
      title: "Real-time Tracking",
      description: "Track deliveries and impact metrics in real-time with live updates",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10 overflow-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          style={{ y, opacity }}
          className="absolute top-20 left-10 w-4 h-4 bg-secondary/30 rounded-full float-animation"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "30%"]) }}
          className="absolute top-40 right-20 w-6 h-6 bg-accent/20 rounded-full float-animation"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "70%"]) }}
          className="absolute bottom-40 left-1/4 w-3 h-3 bg-primary/40 rounded-full float-animation"
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 cosmic-gradient rounded-lg flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-montserrat">Forkcast</span>
            </motion.div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#impact" className="text-muted-foreground hover:text-foreground transition-colors">
                Impact
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="hover:glass" asChild>
                <Link href="/auth">Login</Link>
              </Button>
              <Button className="cosmic-gradient hover:neon-glow transition-all duration-300" asChild>
                <Link href="/auth">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Badge className="mb-6 cosmic-gradient text-white border-0 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              AI-Powered Food Waste Solution
            </Badge>

            <h1 className="text-5xl md:text-7xl font-black font-montserrat mb-6 bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent">
              Zero Food Waste,
              <br />
              Maximum Impact
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto font-open-sans">
              Connect surplus food from hotels and restaurants to NGOs instantly. Use AI to predict waste, classify
              food, and create a sustainable future.
            </p>

            {/* Bowl Animation */}
            <div className="relative mb-12">
              <motion.div
                className="w-32 h-32 mx-auto relative"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
              >
                <div className="w-full h-full rounded-full border-4 border-primary/30 relative overflow-hidden">
                  <motion.div
                    className="absolute bottom-0 w-full cosmic-gradient"
                    style={{ height: `${bowlFilled}%` }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-2 rounded-full border-2 border-white/20" />
                </div>
                <motion.div
                  className="absolute -top-2 left-1/2 transform -translate-x-1/2"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  <ChefHat className="w-6 h-6 text-primary" />
                </motion.div>
              </motion.div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="cosmic-gradient hover:neon-glow transition-all duration-300 pulse-glow px-8 py-4 text-lg font-semibold"
                asChild
              >
                <a href="https://waste-prediction.vercel.app/" target="_blank" rel="noopener noreferrer">
                  <Brain className="w-5 h-5 mr-2" />
                  Predict Your Waste
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass hover:glass-dark transition-all duration-300 px-8 py-4 text-lg font-semibold border-primary/30 bg-transparent"
                asChild
              >
                <Link href="/food-classification">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Food Classification
                </Link>
              </Button>
            </div>
            
            <div className="mt-6">
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                asChild
              >
                <Link href="/donate">
                  <Heart className="w-5 h-5 mr-2" />
                  Donate Now
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass p-6 text-center hover:neon-glow transition-all duration-300">
                  <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold font-montserrat text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-open-sans">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold font-montserrat mb-4">Powered by Advanced AI</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-open-sans">
              Our cutting-edge technology makes food waste management effortless and impactful
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="glass p-6 h-full hover:neon-glow transition-all duration-300">
                  <div className="w-12 h-12 cosmic-gradient rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold font-montserrat mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground font-open-sans">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 px-6 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Globe className="w-16 h-16 mx-auto mb-6 text-primary float-animation" />
            <h2 className="text-4xl font-bold font-montserrat mb-4">Creating Global Impact</h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto font-open-sans">
              Every meal saved through Forkcast contributes to a more sustainable world. Join thousands of hotels and
              NGOs making a difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="cosmic-gradient hover:neon-glow transition-all duration-300 px-8 py-4">
                Join as Hotel Partner
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass hover:glass-dark transition-all duration-300 px-8 py-4 border-primary/30 bg-transparent"
              >
                Register as NGO
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border/50">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 cosmic-gradient rounded-lg flex items-center justify-center">
              <Utensils className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-montserrat">Forkcast</span>
          </div>
          <p className="text-muted-foreground font-open-sans">Transforming food waste into hope, one meal at a time.</p>
        </div>
      </footer>
    </div>
  )
}
