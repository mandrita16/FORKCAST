import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      foodType,
      quantity,
      shelfLife,
      storageType,
      weatherCondition,
      eventType,
      location
    } = body;

    // Validate required fields
    if (!foodType || !quantity || !shelfLife || !storageType || !weatherCondition || !eventType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Analyze waste prediction based on input parameters
    const predictionResult = await analyzeWastePrediction({
      foodType,
      quantity,
      shelfLife,
      storageType,
      weatherCondition,
      eventType,
      location
    });

    return NextResponse.json(predictionResult);
  } catch (error) {
    console.error('Waste prediction error:', error);
    return NextResponse.json(
      { error: 'Failed to predict waste' },
      { status: 500 }
    );
  }
}

interface WastePredictionInput {
  foodType: string;
  quantity: number;
  shelfLife: string;
  storageType: string;
  weatherCondition: string;
  eventType: string;
  location?: string;
  // Additional parameters inspired by Foodzilla
  seasonality?: string;           // "summer", "winter", "monsoon", "spring"
  dayOfWeek?: string;             // "monday", "tuesday", etc.
  timeOfDay?: string;             // "breakfast", "lunch", "dinner"
  historicalWaste?: number;        // Previous waste percentage for this food
  demandPrediction?: number;       // Predicted demand vs actual
  preparationMethod?: string;      // "fresh", "frozen", "canned", "processed"
  portionSize?: string;           // "small", "medium", "large"
  customerType?: string;          // "regular", "tourist", "corporate"
  specialOccasion?: boolean;      // Holiday, festival, etc.
}

async function analyzeWastePrediction(input: WastePredictionInput) {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Calculate waste risk based on multiple factors
  const wasteRisk = calculateWasteRisk(input);
  const peopleCanFeed = calculatePeopleCanFeed(input);
  const peakWasteTime = calculatePeakWasteTime(input);
  const bestDonationWindow = calculateBestDonationWindow(input);
  const weatherImpact = calculateWeatherImpact(input);
  const historicalPattern = calculateHistoricalPattern(input);
  const recommendedActions = generateRecommendedActions(input, wasteRisk);

  return {
    wasteRisk: Math.round(wasteRisk),
    riskLevel: getRiskLevel(wasteRisk),
    peopleCanFeed: Math.round(peopleCanFeed),
    recommendedActions,
    insights: {
      peakWasteTime,
      bestDonationWindow,
      weatherImpact,
      historicalPattern,
      analysisDetails: {
        foodTypeRisk: getFoodTypeRisk(input.foodType),
        storageEfficiency: getStorageEfficiency(input.storageType),
        weatherMultiplier: getWeatherMultiplier(input.weatherCondition),
        eventTypeMultiplier: getEventTypeMultiplier(input.eventType),
        shelfLifeFactor: getShelfLifeFactor(input.shelfLife),
        // Foodzilla-inspired factors
        seasonalityRisk: calculateSeasonalityRisk(input),
        temporalRisk: calculateTemporalRisk(input),
        historicalRisk: calculateHistoricalRisk(input),
        demandMismatchRisk: calculateDemandMismatchRisk(input),
        preparationRisk: calculatePreparationRisk(input),
        customerRisk: calculateCustomerRisk(input)
      }
    }
  };
}

function calculateWasteRisk(input: WastePredictionInput): number {
  // Base risk calculation inspired by Foodzilla's ML approach
  let baseRisk = calculateBaseRisk(input);
  
  // Food type risk factor (weighted more heavily)
  const foodTypeRisk = getFoodTypeRisk(input.foodType);
  baseRisk += foodTypeRisk * 1.5;
  
  // Storage efficiency factor (critical for food safety)
  const storageEfficiency = getStorageEfficiency(input.storageType);
  const storageRisk = (1 - storageEfficiency) * 40;
  baseRisk += storageRisk;
  
  // Weather impact (significant for perishable foods)
  const weatherMultiplier = getWeatherMultiplier(input.weatherCondition);
  const weatherRisk = (weatherMultiplier - 1) * 25;
  baseRisk += weatherRisk;
  
  // Event type multiplier (affects portion control and timing)
  const eventTypeMultiplier = getEventTypeMultiplier(input.eventType);
  const eventRisk = (eventTypeMultiplier - 1) * 20;
  baseRisk += eventRisk;
  
  // Shelf life factor (most critical for waste prediction)
  const shelfLifeFactor = getShelfLifeFactor(input.shelfLife);
  baseRisk += shelfLifeFactor * 2; // Double weight for shelf life
  
  // Quantity factor (economies of scale vs waste risk)
  const quantityFactor = calculateQuantityFactor(input.quantity);
  baseRisk *= quantityFactor;
  
  // Time-based decay (if shelf life is very short)
  const timeDecay = calculateTimeDecay(input.shelfLife, input.storageType);
  baseRisk += timeDecay;
  
  // Cross-factor interactions
  const interactionRisk = calculateInteractionRisk(input);
  baseRisk += interactionRisk;
  
  // Foodzilla-inspired additional factors
  const seasonalityRisk = calculateSeasonalityRisk(input);
  baseRisk += seasonalityRisk;
  
  const temporalRisk = calculateTemporalRisk(input);
  baseRisk += temporalRisk;
  
  const historicalRisk = calculateHistoricalRisk(input);
  baseRisk += historicalRisk;
  
  const demandMismatchRisk = calculateDemandMismatchRisk(input);
  baseRisk += demandMismatchRisk;
  
  const preparationRisk = calculatePreparationRisk(input);
  baseRisk += preparationRisk;
  
  const customerRisk = calculateCustomerRisk(input);
  baseRisk += customerRisk;
  
  return Math.min(95, Math.max(5, Math.round(baseRisk)));
}

function calculateBaseRisk(input: WastePredictionInput): number {
  // Base risk varies by food category
  const foodCategory = getFoodCategory(input.foodType);
  
  const baseRisks = {
    "highly_perishable": 35,    // Dairy, meat, fish
    "moderately_perishable": 25, // Cooked foods, vegetables
    "semi_perishable": 15,      // Bread, some fruits
    "stable": 8                 // Dry goods, canned foods
  };
  
  return baseRisks[foodCategory] || 20;
}

function getFoodCategory(foodType: string): string {
  const highlyPerishable = ["dairy", "milk", "yogurt", "cheese", "meat", "chicken", "fish", "seafood", "eggs"];
  const moderatelyPerishable = ["cooked", "rice", "curry", "soup", "vegetables", "fruits", "salad"];
  const semiPerishable = ["bread", "bakery", "pastries", "cakes"];
  const stable = ["dry", "grains", "canned", "packaged", "beverages"];
  
  const foodTypeLower = foodType.toLowerCase();
  
  if (highlyPerishable.some(item => foodTypeLower.includes(item))) return "highly_perishable";
  if (moderatelyPerishable.some(item => foodTypeLower.includes(item))) return "moderately_perishable";
  if (semiPerishable.some(item => foodTypeLower.includes(item))) return "semi_perishable";
  if (stable.some(item => foodTypeLower.includes(item))) return "stable";
  
  return "moderately_perishable"; // Default
}

function calculateQuantityFactor(quantity: number): number {
  // More nuanced quantity factor
  if (quantity <= 20) return 0.7;      // Small quantities, less waste
  if (quantity <= 50) return 0.85;     // Medium quantities
  if (quantity <= 100) return 1.0;     // Standard quantities
  if (quantity <= 200) return 1.2;     // Large quantities, some waste
  if (quantity <= 500) return 1.4;     // Very large quantities
  return 1.6;                          // Massive quantities
}

function calculateTimeDecay(shelfLife: string, storageType: string): number {
  const hours = parseInt(shelfLife.match(/(\d+)/)?.[1] || "4");
  
  // Time decay is more severe for shorter shelf lives
  if (hours <= 2) return 15;
  if (hours <= 4) return 10;
  if (hours <= 6) return 5;
  if (hours <= 12) return 2;
  
  return 0;
}

function calculateInteractionRisk(input: WastePredictionInput): number {
  let interactionRisk = 0;
  
  // High-risk combinations
  const isHighlyPerishable = getFoodCategory(input.foodType) === "highly_perishable";
  const isHotWeather = input.weatherCondition.toLowerCase().includes("hot") || 
                      input.weatherCondition.toLowerCase().includes("humid");
  const isPoorStorage = input.storageType.toLowerCase() === "room-temp" || 
                       input.storageType.toLowerCase() === "heated";
  
  // Perishable food + hot weather + poor storage = high risk
  if (isHighlyPerishable && isHotWeather && isPoorStorage) {
    interactionRisk += 20;
  }
  
  // Large quantity + short shelf life = high risk
  const hours = parseInt(input.shelfLife.match(/(\d+)/)?.[1] || "4");
  if (input.quantity > 100 && hours <= 4) {
    interactionRisk += 15;
  }
  
  // Buffet + perishable food = high risk
  if (input.eventType.toLowerCase().includes("buffet") && isHighlyPerishable) {
    interactionRisk += 10;
  }
  
  return interactionRisk;
}

// Foodzilla-inspired seasonality analysis
function calculateSeasonalityRisk(input: WastePredictionInput): number {
  if (!input.seasonality) return 0;
  
  const seasonalityRisks: { [key: string]: number } = {
    "summer": 8,      // Higher spoilage in summer
    "monsoon": 12,    // Humidity increases spoilage
    "winter": -5,     // Cold weather reduces spoilage
    "spring": 3       // Moderate risk
  };
  
  return seasonalityRisks[input.seasonality.toLowerCase()] || 0;
}

// Temporal patterns (day of week, time of day)
function calculateTemporalRisk(input: WastePredictionInput): number {
  let risk = 0;
  
  // Day of week patterns
  if (input.dayOfWeek) {
    const dayRisks: { [key: string]: number } = {
      "monday": 5,    // Start of week, lower demand
      "tuesday": 3,
      "wednesday": 2,
      "thursday": 4,
      "friday": 8,    // Weekend starts, higher demand
      "saturday": 10, // Peak weekend day
      "sunday": 6     // End of weekend
    };
    risk += dayRisks[input.dayOfWeek.toLowerCase()] || 0;
  }
  
  // Time of day patterns
  if (input.timeOfDay) {
    const timeRisks: { [key: string]: number } = {
      "breakfast": 3, // Lower waste in breakfast
      "lunch": 5,     // Moderate waste
      "dinner": 8     // Higher waste in dinner
    };
    risk += timeRisks[input.timeOfDay.toLowerCase()] || 0;
  }
  
  return risk;
}

// Historical waste patterns (Foodzilla's ML approach)
function calculateHistoricalRisk(input: WastePredictionInput): number {
  if (!input.historicalWaste) return 0;
  
  // If historical waste is high, current risk is higher
  if (input.historicalWaste > 50) return 15;
  if (input.historicalWaste > 30) return 10;
  if (input.historicalWaste > 15) return 5;
  
  return 0;
}

// Demand prediction mismatch (Foodzilla's core feature)
function calculateDemandMismatchRisk(input: WastePredictionInput): number {
  if (!input.demandPrediction) return 0;
  
  // If predicted demand is much higher than actual, waste risk increases
  const mismatch = Math.abs(input.demandPrediction - input.quantity);
  const percentageMismatch = (mismatch / input.quantity) * 100;
  
  if (percentageMismatch > 50) return 20;
  if (percentageMismatch > 30) return 15;
  if (percentageMismatch > 20) return 10;
  if (percentageMismatch > 10) return 5;
  
  return 0;
}

// Preparation method impact
function calculatePreparationRisk(input: WastePredictionInput): number {
  if (!input.preparationMethod) return 0;
  
  const preparationRisks: { [key: string]: number } = {
    "fresh": 8,       // Fresh food spoils faster
    "frozen": -5,     // Frozen food lasts longer
    "canned": -8,     // Canned food very stable
    "processed": 3    // Moderate risk
  };
  
  return preparationRisks[input.preparationMethod.toLowerCase()] || 0;
}

// Customer type patterns
function calculateCustomerRisk(input: WastePredictionInput): number {
  if (!input.customerType) return 0;
  
  const customerRisks: { [key: string]: number } = {
    "regular": 2,     // Regular customers, predictable
    "tourist": 8,     // Tourists, unpredictable demand
    "corporate": 5    // Corporate, moderate predictability
  };
  
  return customerRisks[input.customerType.toLowerCase()] || 0;
}

function getFoodTypeRisk(foodType: string): number {
  const foodTypeLower = foodType.toLowerCase();
  
  // Highly perishable foods (highest risk)
  if (foodTypeLower.includes("dairy") || foodTypeLower.includes("milk") || 
      foodTypeLower.includes("yogurt") || foodTypeLower.includes("cheese")) {
    return 30;
  }
  if (foodTypeLower.includes("fish") || foodTypeLower.includes("seafood")) {
    return 35;
  }
  if (foodTypeLower.includes("meat") || foodTypeLower.includes("chicken") || 
      foodTypeLower.includes("poultry") || foodTypeLower.includes("beef")) {
    return 25;
  }
  if (foodTypeLower.includes("eggs")) {
    return 28;
  }
  
  // Moderately perishable foods
  if (foodTypeLower.includes("cooked") || foodTypeLower.includes("rice") || 
      foodTypeLower.includes("curry") || foodTypeLower.includes("soup")) {
    return 18;
  }
  if (foodTypeLower.includes("vegetables") || foodTypeLower.includes("salad")) {
    return 15;
  }
  if (foodTypeLower.includes("fruits")) {
    return 12;
  }
  
  // Semi-perishable foods
  if (foodTypeLower.includes("bread") || foodTypeLower.includes("bakery") || 
      foodTypeLower.includes("pastries") || foodTypeLower.includes("cake")) {
    return 10;
  }
  if (foodTypeLower.includes("desserts") || foodTypeLower.includes("sweets")) {
    return 8;
  }
  
  // Stable foods (lowest risk)
  if (foodTypeLower.includes("dry") || foodTypeLower.includes("grains") || 
      foodTypeLower.includes("pulses") || foodTypeLower.includes("lentils")) {
    return 3;
  }
  if (foodTypeLower.includes("canned") || foodTypeLower.includes("packaged")) {
    return 2;
  }
  if (foodTypeLower.includes("beverages") || foodTypeLower.includes("drinks")) {
    return 5;
  }
  
  // Default for unknown foods
  return 15;
}

function getStorageEfficiency(storageType: string): number {
  const storageEfficiencies: { [key: string]: number } = {
    "refrigerated": 0.9,
    "frozen": 0.95,
    "room-temp": 0.6,
    "heated": 0.4,
    "vacuum-sealed": 0.85,
    "air-tight": 0.75
  };

  return storageEfficiencies[storageType.toLowerCase()] || 0.6;
}

function getWeatherMultiplier(weatherCondition: string): number {
  const weatherMultipliers: { [key: string]: number } = {
    "sunny": 1.0,
    "cloudy": 1.05,
    "rainy": 1.15,
    "humid": 1.25,
    "hot": 1.3,
    "cold": 0.9,
    "windy": 1.1,
    "stormy": 1.2
  };

  return weatherMultipliers[weatherCondition.toLowerCase()] || 1.0;
}

function getEventTypeMultiplier(eventType: string): number {
  const eventMultipliers: { [key: string]: number } = {
    "regular-meal": 1.0,
    "buffet": 1.3,
    "wedding": 1.4,
    "conference": 1.2,
    "festival": 1.35,
    "party": 1.25,
    "catering": 1.15,
    "restaurant": 1.1
  };

  return eventMultipliers[eventType.toLowerCase()] || 1.0;
}

function getShelfLifeFactor(shelfLife: string): number {
  // Extract hours from shelf life string (e.g., "4-6 hours" -> 5 hours)
  const hoursMatch = shelfLife.match(/(\d+)/);
  if (!hoursMatch) return 0;

  const hours = parseInt(hoursMatch[1]);
  
  if (hours <= 2) return 20;      // Very short shelf life
  if (hours <= 4) return 15;      // Short shelf life
  if (hours <= 6) return 10;      // Medium shelf life
  if (hours <= 12) return 5;      // Long shelf life
  return 0;                       // Very long shelf life
}

function calculatePeopleCanFeed(input: WastePredictionInput): number {
  const basePortions = input.quantity;
  const foodTypeMultiplier = getFoodTypePortionMultiplier(input.foodType);
  const storageEfficiency = getStorageEfficiency(input.storageType);
  
  // Calculate waste risk
  const wasteRisk = calculateWasteRisk(input);
  
  // Calculate effective portions after waste
  const effectivePortions = basePortions * (1 - wasteRisk / 100);
  
  // Apply food type multiplier (some foods serve more people per portion)
  const adjustedPortions = effectivePortions * foodTypeMultiplier;
  
  // Apply storage efficiency (better storage = more preserved food)
  const finalPortions = adjustedPortions * storageEfficiency;
  
  // Ensure minimum of 1 person can be fed
  return Math.max(1, Math.round(finalPortions));
}

function getFoodTypePortionMultiplier(foodType: string): number {
  const portionMultipliers: { [key: string]: number } = {
    "Rice & Grains": 1.0,
    "Vegetables": 0.8,
    "Meat & Poultry": 1.2,
    "Desserts": 0.6,
    "Snacks": 0.7,
    "Soups": 0.9,
    "Bread & Bakery": 1.1
  };

  for (const [category, multiplier] of Object.entries(portionMultipliers)) {
    if (foodType.toLowerCase().includes(category.toLowerCase())) {
      return multiplier;
    }
  }

  return 1.0;
}

function calculatePeakWasteTime(input: WastePredictionInput): string {
  const shelfLifeHours = parseInt(input.shelfLife.match(/(\d+)/)?.[1] || "4");
  const eventType = input.eventType.toLowerCase();
  
  if (shelfLifeHours <= 2) return "1-2 hours";
  if (shelfLifeHours <= 4) return "2-4 hours";
  if (shelfLifeHours <= 6) return "4-6 hours";
  
  // Event type specific patterns
  if (eventType.includes("buffet")) return "3-5 hours";
  if (eventType.includes("wedding")) return "4-6 hours";
  if (eventType.includes("conference")) return "2-4 hours";
  
  return "6-8 hours";
}

function calculateBestDonationWindow(input: WastePredictionInput): string {
  const shelfLifeHours = parseInt(input.shelfLife.match(/(\d+)/)?.[1] || "4");
  const weatherCondition = input.weatherCondition.toLowerCase();
  
  if (shelfLifeHours <= 2) return "Immediate (within 1 hour)";
  if (shelfLifeHours <= 4) return "Within 2 hours";
  if (shelfLifeHours <= 6) return "Within 4 hours";
  
  // Weather adjusted windows
  if (weatherCondition.includes("hot") || weatherCondition.includes("humid")) {
    return "Within 3 hours (weather sensitive)";
  }
  
  return "Within 6 hours";
}

function calculateWeatherImpact(input: WastePredictionInput): string {
  const weatherCondition = input.weatherCondition.toLowerCase();
  const foodType = input.foodType.toLowerCase();
  
  if (weatherCondition.includes("hot") || weatherCondition.includes("humid")) {
    if (foodType.includes("dairy") || foodType.includes("meat")) {
      return "High temperature increases spoilage by 25% - immediate refrigeration recommended";
    }
    return "High temperature increases spoilage by 15% - consider cooling storage";
  }
  
  if (weatherCondition.includes("rainy") || weatherCondition.includes("stormy")) {
    return "Wet conditions may affect transport - use proper packaging";
  }
  
  if (weatherCondition.includes("cold")) {
    return "Cold weather extends shelf life by 10% - favorable for storage";
  }
  
  return "Normal weather conditions - standard storage recommendations apply";
}

function calculateHistoricalPattern(input: WastePredictionInput): string {
  const eventType = input.eventType.toLowerCase();
  const foodType = input.foodType.toLowerCase();
  
  const patterns: { [key: string]: string } = {
    "buffet": "Similar buffet events had 35-45% average waste",
    "wedding": "Wedding events typically have 40-50% food waste",
    "conference": "Conference catering shows 25-35% waste patterns",
    "restaurant": "Restaurant surplus typically has 20-30% waste",
    "party": "Party events average 30-40% food waste"
  };
  
  for (const [event, pattern] of Object.entries(patterns)) {
    if (eventType.includes(event)) {
      return pattern;
    }
  }
  
  return "Similar events show 25-35% average waste patterns";
}

function generateRecommendedActions(input: WastePredictionInput, wasteRisk: number): string[] {
  const actions: string[] = [];
  
  // High risk actions (70%+ waste risk)
  if (wasteRisk >= 70) {
    actions.push("🚨 URGENT: Contact multiple NGOs immediately - critical waste risk");
    actions.push("📞 Enable emergency mode alerts for priority notifications");
    actions.push("🔄 Consider immediate distribution to multiple organizations");
  }
  
  // Medium risk actions (40-69% waste risk)
  else if (wasteRisk >= 40) {
    actions.push("⚠️ Schedule pickup within 2-4 hours to minimize waste");
    actions.push("📋 Contact local NGOs for immediate donation");
    actions.push("🌡️ Monitor storage conditions closely");
  }
  
  // Low risk actions (<40% waste risk)
  else {
    actions.push("✅ Standard donation procedures - low waste risk");
    actions.push("📅 Schedule pickup within 6-8 hours");
    actions.push("📊 Document for future optimization");
  }
  
  // Shelf life specific actions
  const shelfLifeHours = parseInt(input.shelfLife.match(/(\d+)/)?.[1] || "4");
  if (shelfLifeHours <= 2) {
    actions.push("⏰ CRITICAL: Immediate pickup required - very short shelf life");
  } else if (shelfLifeHours <= 4) {
    actions.push("⏰ Schedule pickup within 2 hours for optimal freshness");
  } else if (shelfLifeHours <= 6) {
    actions.push("⏰ Schedule pickup within 4 hours");
  }
  
  // Storage optimization
  if (input.storageType === "room-temp") {
    actions.push("❄️ Move to refrigerated storage to extend shelf life by 50%");
  } else if (input.storageType === "heated") {
    actions.push("❄️ Transfer to refrigerated storage immediately");
  }
  
  // Quantity management
  if (input.quantity > 200) {
    actions.push("📦 Split into smaller batches for multiple NGO distribution");
  } else if (input.quantity > 100) {
    actions.push("📦 Consider splitting for better distribution");
  }
  
  // Weather-specific actions
  if (input.weatherCondition.toLowerCase().includes("hot") || 
      input.weatherCondition.toLowerCase().includes("humid")) {
    actions.push("🌡️ Use insulated containers - hot/humid weather increases spoilage");
  } else if (input.weatherCondition.toLowerCase().includes("cold")) {
    actions.push("❄️ Cold weather extends shelf life - standard procedures apply");
  }
  
  // Food type specific actions
  const foodCategory = getFoodCategory(input.foodType);
  if (foodCategory === "highly_perishable") {
    actions.push("🥛 Handle with extra care - highly perishable food detected");
  }
  
  // Event type optimization
  if (input.eventType.toLowerCase().includes("buffet")) {
    actions.push("🍽️ Consider portion control strategies for future buffet events");
  } else if (input.eventType.toLowerCase().includes("wedding")) {
    actions.push("💒 Wedding events typically have high waste - plan accordingly");
  }
  
  // Limit to most important actions
  return actions.slice(0, 8);
}

function getRiskLevel(risk: number): string {
  if (risk >= 70) return "High";
  if (risk >= 40) return "Medium";
  return "Low";
} 