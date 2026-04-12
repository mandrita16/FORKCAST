"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Heart, 
  CreditCard, 
  Smartphone, 
  Building, 
  ArrowLeft,
  CheckCircle,
  Shield,
  Users,
  Globe
} from "lucide-react"
import Link from "next/link"

// Payment method icons (you can replace these with actual logos)
const paymentMethods = [
  {
    id: "upi",
    name: "UPI",
    icon: Smartphone,
    description: "Pay using UPI apps",
    color: "from-purple-500 to-indigo-600",
    popular: true
  },
  {
    id: "card",
    name: "Credit/Debit Card",
    icon: CreditCard,
    description: "Visa, Mastercard, RuPay",
    color: "from-blue-500 to-cyan-600"
  },
  {
    id: "netbanking",
    name: "Net Banking",
    icon: Building,
    description: "All major banks",
    color: "from-green-500 to-emerald-600"
  }
]

const donationAmounts = [
  { amount: 100, label: "Feed 10 people" },
  { amount: 250, label: "Feed 25 people" },
  { amount: 500, label: "Feed 50 people" },
  { amount: 1000, label: "Feed 100 people" }
]

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState(500)
  const [customAmount, setCustomAmount] = useState("")
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("upi")
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const handlePayment = async () => {
    setIsProcessing(true)
    
    try {
      // Create payment order
      const orderResponse = await fetch('/api/create-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: finalAmount,
          currency: 'INR'
        })
      })

      const orderData = await orderResponse.json()
      
      if (!orderData.success) {
        throw new Error('Failed to create payment order')
      }

      const options = {
        key: "rzp_test_YOUR_KEY_HERE", // Replace with your actual Razorpay test key
        amount: finalAmount * 100, // Amount in paise
        currency: "INR",
        name: "Forkcast",
        description: "Donation for Food Waste Reduction",
        image: "/placeholder-logo.png",
        order_id: orderData.order.id,
        handler: function (response: any) {
          console.log("Payment successful:", response)
          setShowSuccess(true)
          setIsProcessing(false)
        },
        prefill: {
          name: "",
          email: "",
          contact: ""
        },
        theme: {
          color: "#10b981"
        }
      }

      // @ts-ignore
      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.error("Payment error:", error)
      setIsProcessing(false)
      alert("Payment failed. Please try again.")
    }
  }

  const finalAmount = selectedAmount || parseInt(customAmount) || 0

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Card className="glass p-12 max-w-md mx-auto">
            <CheckCircle className="w-16 h-16 mx-auto mb-6 text-green-500" />
            <h2 className="text-2xl font-bold mb-4">Thank You!</h2>
            <p className="text-muted-foreground mb-6">
              Your donation of ₹{finalAmount} has been received. You're helping us feed {Math.floor(finalAmount / 10)} people!
            </p>
            <Button asChild className="cosmic-gradient">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <header className="glass backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 cosmic-gradient rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-montserrat">Donate</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 cosmic-gradient text-white border-0">
              <Heart className="w-4 h-4 mr-2" />
              Make a Difference
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-montserrat mb-4">
              Support Our Mission
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your donation helps us connect surplus food to those in need, reducing waste and feeding communities.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Amount Selection */}
              <Card className="glass p-6">
                <h2 className="text-xl font-semibold mb-6">Choose Your Donation Amount</h2>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {donationAmounts.map((option) => (
                    <motion.div
                      key={option.amount}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant={selectedAmount === option.amount ? "default" : "outline"}
                        className={`w-full h-20 flex flex-col ${
                          selectedAmount === option.amount 
                            ? "cosmic-gradient" 
                            : "glass border-primary/30 bg-transparent"
                        }`}
                        onClick={() => {
                          setSelectedAmount(option.amount)
                          setCustomAmount("")
                        }}
                      >
                        <span className="text-lg font-bold">₹{option.amount}</span>
                        <span className="text-xs opacity-80">{option.label}</span>
                      </Button>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Or enter custom amount</label>
                  <Input
                    type="number"
                    placeholder="Enter amount in ₹"
                    className="glass border-white/20"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value)
                      setSelectedAmount(0)
                    }}
                  />
                </div>
              </Card>

              {/* Payment Method Selection */}
              <Card className="glass p-6">
                <h2 className="text-xl font-semibold mb-6">Select Payment Method</h2>
                
                <div className="space-y-4">
                  {paymentMethods.map((method) => (
                    <motion.div
                      key={method.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <Button
                        variant={selectedPaymentMethod === method.id ? "default" : "outline"}
                        className={`w-full p-4 h-auto justify-start ${
                          selectedPaymentMethod === method.id 
                            ? "cosmic-gradient" 
                            : "glass border-primary/30 bg-transparent"
                        }`}
                        onClick={() => setSelectedPaymentMethod(method.id)}
                      >
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 bg-gradient-to-r ${method.color} rounded-lg flex items-center justify-center`}>
                            <method.icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="text-left">
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold">{method.name}</span>
                              {method.popular && (
                                <Badge className="bg-green-500 text-white text-xs">Popular</Badge>
                              )}
                            </div>
                            <span className="text-sm opacity-80">{method.description}</span>
                          </div>
                        </div>
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </Card>

              {/* Donate Button */}
              <Card className="glass p-6">
                <div className="text-center">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold mb-2">Total Donation: ₹{finalAmount}</h3>
                    <p className="text-muted-foreground">
                      This will help feed approximately {Math.floor(finalAmount / 10)} people
                    </p>
                  </div>
                  
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0 px-12 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={handlePayment}
                    disabled={isProcessing || finalAmount === 0}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Heart className="w-5 h-5 mr-2" />
                        Donate ₹{finalAmount}
                      </>
                    )}
                  </Button>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Impact Stats */}
              <Card className="glass p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Your Impact
                </h3>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gradient-to-r from-green-500/10 to-emerald-600/10 rounded-lg">
                    <div className="text-2xl font-bold text-green-500">{Math.floor(finalAmount / 10)}</div>
                    <div className="text-sm text-muted-foreground">People Fed</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-r from-blue-500/10 to-cyan-600/10 rounded-lg">
                    <div className="text-2xl font-bold text-blue-500">{Math.floor(finalAmount / 50)}</div>
                    <div className="text-sm text-muted-foreground">Meals Saved</div>
                  </div>
                </div>
              </Card>

              {/* Security Info */}
              <Card className="glass p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Secure Payment
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>256-bit SSL encryption</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>PCI DSS compliant</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Razorpay secured</span>
                  </div>
                </div>
              </Card>

              {/* Global Impact */}
              <Card className="glass p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Globe className="w-5 h-5 mr-2" />
                  Global Impact
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Total Donations</span>
                    <span className="font-semibold">₹2.5M+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>People Fed</span>
                    <span className="font-semibold">250K+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Waste Reduced</span>
                    <span className="font-semibold">85%</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
