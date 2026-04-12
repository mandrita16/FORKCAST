"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import {
  Utensils,
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  BarChart3,
  Calendar,
  Thermometer,
  Clock,
  Target,
  Lightbulb,
} from "lucide-react"
import Link from "next/link"

export default function WastePredictionPage() {
  const [formData, setFormData] = useState({
    foodType: "",
    quantity: [50],
    shelfLife: "",
    storageType: "",
    weatherCondition: "",
    eventType: "",
    location: "",
    // Foodzilla-inspired additional parameters
    seasonality: "",
    dayOfWeek: "",
    timeOfDay: "",
    historicalWaste: 0,
    demandPrediction: 0,
    preparationMethod: "",
    portionSize: "",
    customerType: "",
    specialOccasion: false,
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [predictionResults, setPredictionResults] = useState<any>(null)

  const handleInputChange = (field: string, value: string | number[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const predictWaste = async () => {
    setIsProcessing(true)
    setProcessingProgress(0)
    setShowResults(false)

    try {
      // Simulate ML processing
      const progressSteps = [
        { progress: 25, message: "Analyzing food parameters..." },
        { progress: 50, message: "Processing environmental factors..." },
        { progress: 75, message: "Calculating waste probability..." },
        { progress: 100, message: "Generating recommendations..." },
      ]

      for (const step of progressSteps) {
        await new Promise((resolve) => setTimeout(resolve, 800))
        setProcessingProgress(step.progress)
      }

      // Call the waste prediction API
      const response = await fetch('/api/waste-prediction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          foodType: formData.foodType,
          quantity: formData.quantity[0],
          shelfLife: formData.shelfLife,
          storageType: formData.storageType,
          weatherCondition: formData.weatherCondition,
          eventType: formData.eventType,
          location: formData.location,
          // Foodzilla-inspired parameters
          seasonality: formData.seasonality,
          dayOfWeek: formData.dayOfWeek,
          timeOfDay: formData.timeOfDay,
          historicalWaste: formData.historicalWaste,
          demandPrediction: formData.demandPrediction,
          preparationMethod: formData.preparationMethod,
          portionSize: formData.portionSize,
          customerType: formData.customerType,
          specialOccasion: formData.specialOccasion
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to predict waste');
      }

      const result = await response.json();
      setPredictionResults(result);
      setShowResults(true);
    } catch (error) {
      console.error('Error predicting waste:', error);
      // Fallback to mock data if API fails
      setPredictionResults({
        wasteRisk: 45,
        riskLevel: "Medium",
        peopleCanFeed: 60,
        recommendedActions: [
          "Monitor food conditions closely",
          "Consider donation within 4 hours",
          "Store in appropriate conditions"
        ],
        insights: {
          peakWasteTime: "4-6 hours",
          bestDonationWindow: "Within 4 hours",
          weatherImpact: "Standard conditions apply",
          historicalPattern: "Similar events show moderate waste patterns"
        }
      });
      setShowResults(true);
    } finally {
      setIsProcessing(false)
    }
  }

  const getRiskColor = (risk: number) => {
    if (risk >= 70) return "from-red-500 to-red-600"
    if (risk >= 40) return "from-yellow-500 to-orange-600"
    return "from-green-500 to-emerald-600"
  }

  const getRiskLevel = (risk: number) => {
    if (risk >= 70) return { level: "High", color: "text-red-500" }
    if (risk >= 40) return { level: "Medium", color: "text-yellow-500" }
    return { level: "Low", color: "text-green-500" }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="glass backdrop-blur-md border-b border-white/10 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 cosmic-gradient rounded-lg flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-montserrat">Forkcast</span>
            </Link>

            <div className="flex items-center space-x-4">
              <Link href="/food-classification">
                <Button variant="outline" className="glass border-primary/30 bg-transparent">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Food Classification
                </Button>
              </Link>
              <Link href="/auth">
                <Button className="cosmic-gradient hover:neon-glow transition-all duration-300">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-6 cosmic-gradient text-white border-0 px-4 py-2">
              <Brain className="w-4 h-4 mr-2" />
              AI-Powered Waste Prediction
            </Badge>

            <h1 className="text-4xl md:text-6xl font-black font-montserrat mb-6 bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent">
              Predict Your Waste
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto font-open-sans">
              Use advanced machine learning to predict food waste patterns and get actionable recommendations to
              minimize surplus.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Input Form */}
          <div className="space-y-6">
            <Card className="glass p-8">
              <h2 className="text-2xl font-bold font-montserrat mb-6 flex items-center">
                <BarChart3 className="w-6 h-6 mr-2" />
                Food Details
              </h2>

              <div className="space-y-6">
                {/* Food Type */}
                <div className="space-y-2">
                  <Label htmlFor="food-type">Food Type</Label>
                  <Select value={formData.foodType} onValueChange={(value) => handleInputChange("foodType", value)}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select food type" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="rice">Rice & Grains</SelectItem>
                      <SelectItem value="vegetables">Vegetables</SelectItem>
                      <SelectItem value="fruits">Fruits</SelectItem>
                      <SelectItem value="bread">Bread & Bakery</SelectItem>
                      <SelectItem value="dairy">Dairy Products</SelectItem>
                      <SelectItem value="meat">Meat & Poultry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Quantity Slider */}
                <div className="space-y-3">
                  <Label>Quantity Available (servings)</Label>
                  <div className="px-3">
                    <Slider
                      value={formData.quantity}
                      onValueChange={(value) => handleInputChange("quantity", value)}
                      max={500}
                      min={10}
                      step={10}
                      className="w-full"
                    />
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="glass border-primary/30 bg-transparent">
                      {formData.quantity[0]} servings
                    </Badge>
                  </div>
                </div>

                {/* Storage Type */}
                <div className="space-y-2">
                  <Label>Storage Type</Label>
                  <Select
                    value={formData.storageType}
                    onValueChange={(value) => handleInputChange("storageType", value)}
                  >
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select storage type" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="refrigerated">Refrigerated</SelectItem>
                      <SelectItem value="room-temp">Room Temperature</SelectItem>
                      <SelectItem value="heated">Heated/Warm</SelectItem>
                      <SelectItem value="frozen">Frozen</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Shelf Life */}
                <div className="space-y-2">
                  <Label>Estimated Shelf Life</Label>
                  <Select value={formData.shelfLife} onValueChange={(value) => handleInputChange("shelfLife", value)}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select shelf life" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="1-hour">1 hour</SelectItem>
                      <SelectItem value="2-hours">2 hours</SelectItem>
                      <SelectItem value="4-hours">4 hours</SelectItem>
                      <SelectItem value="8-hours">8 hours</SelectItem>
                      <SelectItem value="12-hours">12 hours</SelectItem>
                      <SelectItem value="24-hours">24 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            <Card className="glass p-8">
              <h3 className="text-xl font-bold font-montserrat mb-6 flex items-center">
                <Thermometer className="w-5 h-5 mr-2" />
                Environmental Factors
              </h3>

              <div className="space-y-6">
                {/* Weather Condition */}
                <div className="space-y-2">
                  <Label>Weather Condition</Label>
                  <Select
                    value={formData.weatherCondition}
                    onValueChange={(value) => handleInputChange("weatherCondition", value)}
                  >
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select weather" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="sunny">Sunny</SelectItem>
                      <SelectItem value="rainy">Rainy</SelectItem>
                      <SelectItem value="humid">Humid</SelectItem>
                      <SelectItem value="cold">Cold</SelectItem>
                      <SelectItem value="windy">Windy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Event Type */}
                <div className="space-y-2">
                  <Label>Event Type</Label>
                  <Select value={formData.eventType} onValueChange={(value) => handleInputChange("eventType", value)}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="regular-meal">Regular Meal Service</SelectItem>
                      <SelectItem value="buffet">Buffet Event</SelectItem>
                      <SelectItem value="wedding">Wedding/Celebration</SelectItem>
                      <SelectItem value="conference">Conference/Meeting</SelectItem>
                      <SelectItem value="festival">Festival/Holiday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">Location/Area</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Downtown, Business District"
                    className="glass border-white/20"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                  />
                </div>
              </div>
            </Card>

            {/* Foodzilla-Inspired Advanced Parameters */}
            <Card className="glass p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Advanced Analysis Parameters</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Seasonality */}
                <div className="space-y-2">
                  <Label>Season</Label>
                  <Select value={formData.seasonality} onValueChange={(value) => handleInputChange("seasonality", value)}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select season" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="summer">Summer</SelectItem>
                      <SelectItem value="winter">Winter</SelectItem>
                      <SelectItem value="monsoon">Monsoon</SelectItem>
                      <SelectItem value="spring">Spring</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Day of Week */}
                <div className="space-y-2">
                  <Label>Day of Week</Label>
                  <Select value={formData.dayOfWeek} onValueChange={(value) => handleInputChange("dayOfWeek", value)}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select day" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="monday">Monday</SelectItem>
                      <SelectItem value="tuesday">Tuesday</SelectItem>
                      <SelectItem value="wednesday">Wednesday</SelectItem>
                      <SelectItem value="thursday">Thursday</SelectItem>
                      <SelectItem value="friday">Friday</SelectItem>
                      <SelectItem value="saturday">Saturday</SelectItem>
                      <SelectItem value="sunday">Sunday</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Time of Day */}
                <div className="space-y-2">
                  <Label>Time of Day</Label>
                  <Select value={formData.timeOfDay} onValueChange={(value) => handleInputChange("timeOfDay", value)}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="breakfast">Breakfast</SelectItem>
                      <SelectItem value="lunch">Lunch</SelectItem>
                      <SelectItem value="dinner">Dinner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Preparation Method */}
                <div className="space-y-2">
                  <Label>Preparation Method</Label>
                  <Select value={formData.preparationMethod} onValueChange={(value) => handleInputChange("preparationMethod", value)}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="fresh">Fresh</SelectItem>
                      <SelectItem value="frozen">Frozen</SelectItem>
                      <SelectItem value="canned">Canned</SelectItem>
                      <SelectItem value="processed">Processed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Customer Type */}
                <div className="space-y-2">
                  <Label>Customer Type</Label>
                  <Select value={formData.customerType} onValueChange={(value) => handleInputChange("customerType", value)}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Select customer type" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="regular">Regular Customers</SelectItem>
                      <SelectItem value="tourist">Tourists</SelectItem>
                      <SelectItem value="corporate">Corporate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Historical Waste */}
                <div className="space-y-2">
                  <Label>Historical Waste %</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 25"
                    className="glass border-white/20"
                    value={formData.historicalWaste}
                    onChange={(e) => handleInputChange("historicalWaste", parseInt(e.target.value) || 0)}
                  />
                </div>

                {/* Demand Prediction */}
                <div className="space-y-2">
                  <Label>Predicted Demand</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 100"
                    className="glass border-white/20"
                    value={formData.demandPrediction}
                    onChange={(e) => handleInputChange("demandPrediction", parseInt(e.target.value) || 0)}
                  />
                </div>

                {/* Special Occasion */}
                <div className="space-y-2">
                  <Label>Special Occasion</Label>
                  <Select value={formData.specialOccasion ? "yes" : "no"} onValueChange={(value) => handleInputChange("specialOccasion", value === "yes")}>
                    <SelectTrigger className="glass border-white/20">
                      <SelectValue placeholder="Is it a special occasion?" />
                    </SelectTrigger>
                    <SelectContent className="glass backdrop-blur-xl border-white/20">
                      <SelectItem value="yes">Yes (Holiday/Festival)</SelectItem>
                      <SelectItem value="no">No (Regular Day)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            {/* Predict Button */}
            <Button
              className="w-full cosmic-gradient hover:neon-glow transition-all duration-300 py-6 text-lg"
              onClick={predictWaste}
              disabled={isProcessing || !formData.foodType || !formData.storageType}
            >
              {isProcessing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-2"
                  />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="w-5 h-5 mr-2" />
                  Predict Waste Risk
                </>
              )}
            </Button>

            {/* Processing Progress */}
            <AnimatePresence>
              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3"
                >
                  <Progress value={processingProgress} className="h-2" />
                  <div className="text-center text-sm text-muted-foreground">
                    Processing environmental and food parameters...
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <AnimatePresence>
              {showResults && predictionResults ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Main Results */}
                  <Card className="glass p-8">
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold font-montserrat mb-4">Waste Prediction Results</h2>

                      {/* Risk Gauge */}
                      <div className="relative w-32 h-32 mx-auto mb-6">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                            className="text-muted/20"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            stroke="url(#gradient)"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={`${(predictionResults.wasteRisk / 100) * 251.2} 251.2`}
                            className="transition-all duration-1000"
                          />
                          <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#ef4444" />
                              <stop offset="50%" stopColor="#f59e0b" />
                              <stop offset="100%" stopColor="#10b981" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-primary">{predictionResults.wasteRisk}%</div>
                            <div className="text-xs text-muted-foreground">Waste Risk</div>
                          </div>
                        </div>
                      </div>

                      <Badge
                        className={`bg-gradient-to-r ${getRiskColor(
                          predictionResults.wasteRisk,
                        )} text-white border-0 px-4 py-2`}
                      >
                        {getRiskLevel(predictionResults.wasteRisk).level} Risk
                      </Badge>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-4 glass rounded-lg">
                        <Target className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="text-lg font-bold text-primary">{predictionResults.peopleCanFeed}</div>
                        <div className="text-sm text-muted-foreground">People Can Feed</div>
                      </div>
                      <div className="text-center p-4 glass rounded-lg">
                        <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
                        <div className="text-lg font-bold text-primary">{predictionResults.insights.peakWasteTime}</div>
                        <div className="text-sm text-muted-foreground">Peak Waste Time</div>
                      </div>
                    </div>
                  </Card>

                  {/* Recommendations */}
                  <Card className="glass p-6">
                    <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                      <Lightbulb className="w-5 h-5 mr-2" />
                      Recommended Actions
                    </h3>
                    <div className="space-y-3">
                      {predictionResults.recommendedActions.map((action: string, index: number) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-3 p-3 glass rounded-lg"
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm font-open-sans">{action}</span>
                        </motion.div>
                      ))}
                    </div>
                  </Card>

                  {/* Analysis Details */}
                  {predictionResults.insights.analysisDetails && (
                    <Card className="glass p-6">
                      <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                        <Brain className="w-5 h-5 mr-2" />
                        Analysis Breakdown
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Food Type Risk</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.foodTypeRisk} points
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Storage Efficiency</div>
                          <div className="text-xs text-muted-foreground">
                            {Math.round(predictionResults.insights.analysisDetails.storageEfficiency * 100)}%
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Weather Impact</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.weatherMultiplier}x
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Event Type</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.eventTypeMultiplier}x
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Shelf Life Factor</div>
                          <div className="text-xs text-muted-foreground">
                            +{predictionResults.insights.analysisDetails.shelfLifeFactor} points
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Seasonality Risk</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.seasonalityRisk || 0} points
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Temporal Risk</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.temporalRisk || 0} points
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Historical Risk</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.historicalRisk || 0} points
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Demand Mismatch</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.demandMismatchRisk || 0} points
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Preparation Risk</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.preparationRisk || 0} points
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Customer Risk</div>
                          <div className="text-xs text-muted-foreground">
                            {predictionResults.insights.analysisDetails.customerRisk || 0} points
                          </div>
                        </div>
                      </div>
                    </Card>
                  )}

                  {/* Insights */}
                  <Card className="glass p-6">
                    <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      AI Insights
                    </h3>
                    <div className="space-y-4">
                      {Object.entries(predictionResults.insights).map(([key, value], index) => {
                        // Skip analysisDetails as it's a nested object
                        if (key === 'analysisDetails') return null;
                        
                        return (
                          <div key={index} className="flex items-start justify-between p-3 glass rounded-lg">
                            <span className="text-sm font-medium capitalize">
                              {key.replace(/([A-Z])/g, " $1").toLowerCase()}
                            </span>
                            <span className="text-sm text-muted-foreground text-right max-w-xs">
                              {typeof value === 'string' ? value : JSON.stringify(value)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </Card>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button className="flex-1 cosmic-gradient hover:neon-glow transition-all duration-300">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Alert NGOs Now
                    </Button>
                    <Button variant="outline" className="flex-1 glass border-primary/30 bg-transparent">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Donation
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 glass rounded-xl"
                >
                  <Brain className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">Ready to Predict</h3>
                  <p className="text-muted-foreground">
                    Fill in the food details to get waste predictions and recommendations
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
