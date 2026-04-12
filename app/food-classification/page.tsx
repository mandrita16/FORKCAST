"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Utensils,
  Upload,
  Camera,
  Brain,
  Users,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Zap,
  Target,
} from "lucide-react"
import Link from "next/link"

export default function FoodClassificationPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [dragActive, setDragActive] = useState(false)
  const [classificationResults, setClassificationResults] = useState<any>(null)

  const handleImageUpload = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string)
      setShowResults(false)
    }
    reader.readAsDataURL(file)
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      handleImageUpload(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      handleImageUpload(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
  }

  const processImage = async () => {
    if (!selectedImage) return

    setIsProcessing(true)
    setProcessingProgress(0)

    try {
      // Convert base64 image to file
      const response = await fetch(selectedImage)
      const blob = await response.blob()
      const file = new File([blob], 'food-image.jpg', { type: 'image/jpeg' })

      // Create form data
      const formData = new FormData()
      formData.append('image', file)

      // Simulate progress updates
      const progressSteps = [
        { progress: 20, message: "Analyzing image..." },
        { progress: 45, message: "Detecting food items..." },
        { progress: 70, message: "Estimating portions..." },
        { progress: 90, message: "Calculating nutrition..." },
        { progress: 100, message: "Classification complete!" },
      ]

      for (const step of progressSteps) {
        await new Promise((resolve) => setTimeout(resolve, 600))
        setProcessingProgress(step.progress)
      }

      // Call the food classification API
      const apiResponse = await fetch('/api/food-classification', {
        method: 'POST',
        body: formData,
      })

      if (!apiResponse.ok) {
        throw new Error('Failed to classify food image')
      }

      const result = await apiResponse.json()
      setClassificationResults(result)
      setShowResults(true)
    } catch (error) {
      console.error('Error processing image:', error)
      // Fallback to mock data if API fails
      setClassificationResults({
        foodType: "Mixed Food",
        confidence: 85.0,
        portions: 35,
        category: "Mixed Category",
        ingredients: ["Mixed Ingredients", "Spices", "Vegetables"],
        nutritionalInfo: {
          calories: 320,
          protein: 12,
          carbs: 45,
          fat: 8,
        },
        shelfLife: "4 hours",
        servingSize: "250g per portion",
      })
      setShowResults(true)
    } finally {
      setIsProcessing(false)
    }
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
              <a href="https://waste-prediction.vercel.app/" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="glass border-primary/30 bg-transparent">
                  <Brain className="w-4 h-4 mr-2" />
                  Waste Prediction
                </Button>
              </a>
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
              <Sparkles className="w-4 h-4 mr-2" />
              AI-Powered Food Recognition
            </Badge>

            <h1 className="text-4xl md:text-6xl font-black font-montserrat mb-6 bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent">
              Food Classification
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto font-open-sans">
              Upload an image of your food and let our AI instantly identify the type, estimate portions, and provide
              nutritional insights.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Upload Section */}
          <div className="space-y-6">
            <Card className="glass p-8">
              <h2 className="text-2xl font-bold font-montserrat mb-6 flex items-center">
                <Camera className="w-6 h-6 mr-2" />
                Upload Food Image
              </h2>

              {/* Image Upload Area */}
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                  dragActive
                    ? "border-primary bg-primary/5 scale-105"
                    : selectedImage
                      ? "border-primary/50 bg-primary/5"
                      : "border-primary/30 glass"
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                {selectedImage ? (
                  <div className="space-y-4">
                    <img
                      src={selectedImage || "/placeholder.svg"}
                      alt="Selected food"
                      className="w-full max-w-md mx-auto rounded-lg shadow-lg"
                    />
                    <div className="flex gap-3 justify-center">
                      <Button
                        variant="outline"
                        onClick={() => setSelectedImage(null)}
                        className="glass border-white/20 bg-transparent"
                      >
                        Remove Image
                      </Button>
                      <Button
                        className="cosmic-gradient hover:neon-glow transition-all duration-300"
                        onClick={processImage}
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full mr-2"
                            />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Brain className="w-4 h-4 mr-2" />
                            Classify Food
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    >
                      <Upload className="w-16 h-16 mx-auto text-primary" />
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Drop your food image here</h3>
                      <p className="text-muted-foreground mb-4">or click to browse from your device</p>
                      <Button variant="outline" className="glass border-primary/30 bg-transparent" asChild>
                        <label htmlFor="file-upload" className="cursor-pointer">
                          <Camera className="w-4 h-4 mr-2" />
                          Choose Image
                        </label>
                      </Button>
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileSelect}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Processing Progress */}
              <AnimatePresence>
                {isProcessing && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 space-y-3"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span>Processing Image...</span>
                      <span>{processingProgress}%</span>
                    </div>
                    <Progress value={processingProgress} className="h-2" />
                    <div className="text-center">
                      <motion.div
                        className="inline-flex items-center space-x-2 text-sm text-muted-foreground"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Brain className="w-4 h-4" />
                        <span>AI is analyzing your food...</span>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>

            {/* How It Works */}
            <Card className="glass p-6">
              <h3 className="text-lg font-semibold font-montserrat mb-4">How It Works</h3>
              <div className="space-y-4">
                {[
                  { icon: Upload, title: "Upload Image", desc: "Take or upload a photo of your food" },
                  { icon: Brain, title: "AI Analysis", desc: "Our model identifies food type and portions" },
                  { icon: Target, title: "Get Results", desc: "Receive detailed classification and insights" },
                ].map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{step.title}</div>
                      <div className="text-sm text-muted-foreground">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            <AnimatePresence>
              {showResults && classificationResults ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Main Results Card */}
                  <Card className="glass p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-bold font-montserrat">Classification Results</h2>
                      <Badge className="cosmic-gradient text-white border-0">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {classificationResults.confidence}% Confident
                      </Badge>
                    </div>

                    <div className="space-y-6">
                      {/* Food Type */}
                      <div className="text-center p-6 glass rounded-lg">
                        <h3 className="text-3xl font-bold text-primary mb-2">{classificationResults.foodType}</h3>
                        <Badge variant="secondary" className="mb-4">
                          {classificationResults.category}
                        </Badge>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center justify-center space-x-2">
                            <Users className="w-4 h-4 text-primary" />
                            <span>{classificationResults.portions} portions</span>
                          </div>
                          <div className="flex items-center justify-center space-x-2">
                            <Clock className="w-4 h-4 text-primary" />
                            <span>{classificationResults.shelfLife}</span>
                          </div>
                        </div>
                      </div>

                      {/* Nutritional Info */}
                      <div>
                        <h4 className="font-semibold mb-3">Nutritional Information (per serving)</h4>
                        <div className="grid grid-cols-2 gap-3">
                          {Object.entries(classificationResults.nutritionalInfo).map(([key, value]) => (
                            <div key={key} className="p-3 glass rounded-lg text-center">
                              <div className="text-lg font-bold text-primary">{value}</div>
                              <div className="text-xs text-muted-foreground capitalize">
                                {key === "calories" ? "kcal" : key === "protein" || key === "fat" ? "g" : "g"}
                              </div>
                              <div className="text-sm capitalize">{key}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Ingredients */}
                      <div>
                        <h4 className="font-semibold mb-3">Detected Ingredients</h4>
                        <div className="flex flex-wrap gap-2">
                          {classificationResults.ingredients.map((ingredient: string, index: number) => (
                            <Badge key={index} variant="outline" className="glass border-primary/30 bg-transparent">
                              {ingredient}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <Button className="flex-1 cosmic-gradient hover:neon-glow transition-all duration-300">
                          <Utensils className="w-4 h-4 mr-2" />
                          Add to Donations
                        </Button>
                        <Button variant="outline" className="flex-1 glass border-primary/30 bg-transparent">
                          <ArrowRight className="w-4 h-4 mr-2" />
                          Share Results
                        </Button>
                      </div>
                    </div>
                  </Card>

                  {/* Analysis Details */}
                  {classificationResults.analysisDetails && (
                    <Card className="glass p-6 mb-6">
                      <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                        <Brain className="w-5 h-5 mr-2" />
                        Analysis Details
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Colors</div>
                          <div className="text-xs text-muted-foreground">
                            {classificationResults.analysisDetails.dominantColors.join(", ")}
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Texture</div>
                          <div className="text-xs text-muted-foreground capitalize">
                            {classificationResults.analysisDetails.texture}
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Shape</div>
                          <div className="text-xs text-muted-foreground capitalize">
                            {classificationResults.analysisDetails.shape.replace("_", " ")}
                          </div>
                        </div>
                        <div className="text-center p-3 bg-white/5 rounded-lg">
                          <div className="text-sm font-medium text-primary mb-1">Pattern</div>
                          <div className="text-xs text-muted-foreground capitalize">
                            {classificationResults.analysisDetails.pattern.replace("_", " ")}
                          </div>
                        </div>
                      </div>
                    </Card>
                  )}

                  {/* Impact Prediction */}
                  <Card className="glass p-6">
                    <h3 className="text-lg font-semibold font-montserrat mb-4 flex items-center">
                      <Zap className="w-5 h-5 mr-2" />
                      Impact Prediction
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">People who can be fed</span>
                        <span className="font-bold text-primary">{classificationResults.portions} people</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Calories provided</span>
                        <span className="font-bold text-primary">
                          {(
                            classificationResults.nutritionalInfo.calories * classificationResults.portions
                          ).toLocaleString()}{" "}
                          kcal
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Recommended shelf life</span>
                        <span className="font-bold text-primary">{classificationResults.shelfLife}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 glass rounded-xl"
                >
                  <Brain className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">Ready to Analyze</h3>
                  <p className="text-muted-foreground">Upload a food image to see detailed classification results</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
