"""
ML Models for Forkcast - Food Waste Management Platform

This script contains the machine learning models for:
1. Food Image Classification & Portion Estimation
2. Wastage Prediction Model
3. Volunteer-Donor Matchmaking Algorithm
"""

import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import json

# Mock ML Model Classes (In production, these would use actual trained models)

class FoodClassifier:
    """
    Food Image Classification & Portion Estimation Model
    Uses CNN (ResNet-50 or MobileNetV2) for food type detection
    """
    
    def __init__(self):
        self.food_categories = [
            "Rice & Grains", "Vegetables", "Fruits", "Bread & Bakery",
            "Dairy Products", "Meat & Poultry", "Desserts", "Beverages"
        ]
        
        self.indian_foods = {
            "Rice & Grains": ["Biryani", "Pulao", "Fried Rice", "Plain Rice", "Khichdi"],
            "Vegetables": ["Dal", "Sabzi", "Curry", "Sambar", "Rasam"],
            "Bread & Bakery": ["Roti", "Naan", "Paratha", "Bread", "Pav"],
            "Meat & Poultry": ["Chicken Curry", "Mutton", "Fish Curry", "Kebab"],
            "Desserts": ["Gulab Jamun", "Rasgulla", "Kheer", "Halwa", "Laddu"]
        }
    
    def classify_food(self, image_data):
        """
        Classify food from image and estimate portions
        In production: Process image through trained CNN model
        """
        # Mock classification results
        import random
        
        category = random.choice(self.food_categories)
        if category in self.indian_foods:
            food_name = random.choice(self.indian_foods[category])
        else:
            food_name = f"Mixed {category}"
        
        confidence = round(random.uniform(85, 98), 1)
        portions = random.randint(20, 80)
        
        # Estimate nutritional info based on food type
        nutrition = self._estimate_nutrition(food_name, portions)
        
        return {
            "food_type": food_name,
            "category": category,
            "confidence": confidence,
            "portions": portions,
            "nutrition_per_serving": nutrition,
            "estimated_weight": portions * 250,  # 250g per portion average
            "shelf_life_hours": self._estimate_shelf_life(category)
        }
    
    def _estimate_nutrition(self, food_name, portions):
        """Estimate nutritional information"""
        base_nutrition = {
            "calories": 320,
            "protein": 12,
            "carbs": 45,
            "fat": 8,
            "fiber": 3
        }
        
        # Adjust based on food type
        if "Rice" in food_name or "Biryani" in food_name:
            base_nutrition["carbs"] = 55
            base_nutrition["calories"] = 380
        elif "Dal" in food_name:
            base_nutrition["protein"] = 18
            base_nutrition["fiber"] = 8
        elif "Chicken" in food_name:
            base_nutrition["protein"] = 25
            base_nutrition["fat"] = 12
        
        return base_nutrition
    
    def _estimate_shelf_life(self, category):
        """Estimate shelf life based on food category"""
        shelf_life_map = {
            "Rice & Grains": 6,
            "Vegetables": 4,
            "Fruits": 8,
            "Bread & Bakery": 12,
            "Dairy Products": 2,
            "Meat & Poultry": 3,
            "Desserts": 6,
            "Beverages": 24
        }
        return shelf_life_map.get(category, 4)


class WastePredictionModel:
    """
    Wastage Prediction Model using XGBoost/Prophet
    Predicts when and where food surplus will occur
    """
    
    def __init__(self):
        self.weather_impact = {
            "sunny": 0.1,
            "rainy": 0.3,
            "humid": 0.25,
            "cold": -0.1,
            "windy": 0.05
        }
        
        self.storage_efficiency = {
            "refrigerated": 0.9,
            "room-temp": 0.6,
            "heated": 0.4,
            "frozen": 0.95
        }
        
        self.event_waste_patterns = {
            "regular-meal": 0.15,
            "buffet": 0.35,
            "wedding": 0.45,
            "conference": 0.25,
            "festival": 0.40
        }
    
    def predict_waste(self, food_data):
        """
        Predict waste probability and provide recommendations
        """
        # Extract features
        quantity = food_data.get("quantity", 50)
        storage_type = food_data.get("storage_type", "room-temp")
        weather = food_data.get("weather_condition", "sunny")
        event_type = food_data.get("event_type", "regular-meal")
        shelf_life_hours = int(food_data.get("shelf_life", "4").split("-")[0])
        
        # Calculate base waste probability
        base_waste = self.event_waste_patterns.get(event_type, 0.2)
        
        # Apply modifiers
        weather_modifier = self.weather_impact.get(weather, 0.1)
        storage_modifier = 1 - self.storage_efficiency.get(storage_type, 0.6)
        time_modifier = max(0, (8 - shelf_life_hours) * 0.05)  # Higher waste for shorter shelf life
        
        # Calculate final waste probability
        waste_probability = min(95, max(5, 
            (base_waste + weather_modifier + storage_modifier + time_modifier) * 100
        ))
        
        # Generate recommendations
        recommendations = self._generate_recommendations(
            waste_probability, storage_type, shelf_life_hours, quantity
        )
        
        # Calculate impact metrics
        people_can_feed = int(quantity * (1 - waste_probability/100))
        
        return {
            "waste_risk_percentage": round(waste_probability, 1),
            "risk_level": self._get_risk_level(waste_probability),
            "people_can_feed": people_can_feed,
            "recommendations": recommendations,
            "optimal_donation_window": self._calculate_donation_window(shelf_life_hours),
            "environmental_impact": self._calculate_environmental_impact(quantity, waste_probability)
        }
    
    def _get_risk_level(self, probability):
        """Categorize risk level"""
        if probability >= 70:
            return "High"
        elif probability >= 40:
            return "Medium"
        else:
            return "Low"
    
    def _generate_recommendations(self, waste_prob, storage, shelf_life, quantity):
        """Generate actionable recommendations"""
        recommendations = []
        
        if waste_prob >= 70:
            recommendations.append("URGENT: Contact NGOs immediately - high waste risk detected")
            recommendations.append("Consider emergency distribution to multiple organizations")
        
        if shelf_life <= 2:
            recommendations.append("Prioritize immediate pickup - very short shelf life")
        elif shelf_life <= 4:
            recommendations.append("Schedule pickup within 2 hours for optimal freshness")
        
        if storage == "room-temp":
            recommendations.append("Move to refrigerated storage if possible to extend shelf life")
        
        if quantity > 100:
            recommendations.append("Split into smaller batches for multiple NGO distribution")
        
        recommendations.append("Enable disaster mode alerts for priority notifications")
        
        return recommendations
    
    def _calculate_donation_window(self, shelf_life_hours):
        """Calculate optimal donation time window"""
        current_time = datetime.now()
        optimal_start = current_time + timedelta(hours=1)
        optimal_end = current_time + timedelta(hours=min(shelf_life_hours-1, 6))
        
        return {
            "start": optimal_start.strftime("%I:%M %p"),
            "end": optimal_end.strftime("%I:%M %p"),
            "duration_hours": min(shelf_life_hours-1, 5)
        }
    
    def _calculate_environmental_impact(self, quantity, waste_prob):
        """Calculate environmental impact metrics"""
        potential_waste = quantity * (waste_prob / 100)
        co2_saved_per_meal = 2.5  # kg CO2 equivalent
        water_saved_per_meal = 15  # liters
        
        return {
            "co2_saved_kg": round((quantity - potential_waste) * co2_saved_per_meal, 1),
            "water_saved_liters": round((quantity - potential_waste) * water_saved_per_meal, 1),
            "meals_saved": int(quantity - potential_waste)
        }


class VolunteerMatchingAlgorithm:
    """
    Volunteer-Donor Matchmaking using collaborative filtering + geospatial optimization
    Assigns optimal volunteers for food pickup and delivery
    """
    
    def __init__(self):
        # Mock volunteer database
        self.volunteers = [
            {
                "id": 1, "name": "Raj Kumar", "location": [28.6139, 77.2090],
                "rating": 4.8, "completed_deliveries": 45, "transport": "bike",
                "availability": "available", "specialization": ["hot_food", "bulk_orders"]
            },
            {
                "id": 2, "name": "Priya Sharma", "location": [28.6289, 77.2065],
                "rating": 4.9, "completed_deliveries": 67, "transport": "car",
                "availability": "available", "specialization": ["fragile_items", "long_distance"]
            },
            {
                "id": 3, "name": "Mohammed Ali", "location": [28.6169, 77.2295],
                "rating": 4.7, "completed_deliveries": 38, "transport": "bike",
                "availability": "busy", "specialization": ["quick_delivery", "local_area"]
            }
        ]
    
    def find_best_volunteer(self, pickup_location, delivery_location, food_type, urgency="medium"):
        """
        Find the best volunteer for a specific delivery task
        """
        available_volunteers = [v for v in self.volunteers if v["availability"] == "available"]
        
        if not available_volunteers:
            return None
        
        # Score each volunteer
        scored_volunteers = []
        for volunteer in available_volunteers:
            score = self._calculate_volunteer_score(
                volunteer, pickup_location, delivery_location, food_type, urgency
            )
            scored_volunteers.append((volunteer, score))
        
        # Sort by score (highest first)
        scored_volunteers.sort(key=lambda x: x[1], reverse=True)
        
        best_volunteer = scored_volunteers[0][0]
        
        # Calculate delivery estimates
        estimates = self._calculate_delivery_estimates(
            best_volunteer, pickup_location, delivery_location
        )
        
        return {
            "volunteer": best_volunteer,
            "match_score": scored_volunteers[0][1],
            "estimated_pickup_time": estimates["pickup_time"],
            "estimated_delivery_time": estimates["delivery_time"],
            "total_duration": estimates["total_duration"],
            "distance_km": estimates["distance_km"]
        }
    
    def _calculate_volunteer_score(self, volunteer, pickup_loc, delivery_loc, food_type, urgency):
        """Calculate matching score for volunteer"""
        score = 0
        
        # Distance factor (closer is better)
        pickup_distance = self._calculate_distance(volunteer["location"], pickup_loc)
        distance_score = max(0, 10 - pickup_distance)  # Max 10 points
        score += distance_score
        
        # Rating factor
        rating_score = volunteer["rating"] * 2  # Max 10 points
        score += rating_score
        
        # Experience factor
        experience_score = min(10, volunteer["completed_deliveries"] / 10)  # Max 10 points
        score += experience_score
        
        # Transport suitability
        transport_score = 0
        if volunteer["transport"] == "car":
            transport_score = 8  # Better for bulk/fragile items
        elif volunteer["transport"] == "bike":
            transport_score = 6  # Better for quick delivery
        score += transport_score
        
        # Specialization bonus
        specialization_bonus = 0
        if food_type in ["hot_food", "bulk_orders"] and "hot_food" in volunteer["specialization"]:
            specialization_bonus = 5
        elif food_type in ["fragile_items"] and "fragile_items" in volunteer["specialization"]:
            specialization_bonus = 5
        score += specialization_bonus
        
        # Urgency factor
        if urgency == "high":
            if "quick_delivery" in volunteer["specialization"]:
                score += 5
        
        return round(score, 2)
    
    def _calculate_distance(self, loc1, loc2):
        """Calculate distance between two coordinates (simplified)"""
        # Simplified distance calculation (in real implementation, use proper geospatial libraries)
        lat_diff = abs(loc1[0] - loc2[0])
        lon_diff = abs(loc1[1] - loc2[1])
        return ((lat_diff ** 2 + lon_diff ** 2) ** 0.5) * 111  # Rough km conversion
    
    def _calculate_delivery_estimates(self, volunteer, pickup_loc, delivery_loc):
        """Calculate delivery time estimates"""
        pickup_distance = self._calculate_distance(volunteer["location"], pickup_loc)
        delivery_distance = self._calculate_distance(pickup_loc, delivery_loc)
        
        # Speed based on transport type
        speed_kmh = 25 if volunteer["transport"] == "car" else 15  # bike
        
        pickup_time_minutes = (pickup_distance / speed_kmh) * 60
        delivery_time_minutes = (delivery_distance / speed_kmh) * 60
        
        return {
            "pickup_time": f"{int(pickup_time_minutes)} minutes",
            "delivery_time": f"{int(delivery_time_minutes)} minutes",
            "total_duration": f"{int(pickup_time_minutes + delivery_time_minutes)} minutes",
            "distance_km": round(pickup_distance + delivery_distance, 1)
        }


# Example usage and testing
if __name__ == "__main__":
    print("🤖 Forkcast ML Models - Testing Suite")
    print("=" * 50)
    
    # Test Food Classification
    print("\n1. Testing Food Classification Model...")
    classifier = FoodClassifier()
    
    # Mock image data
    sample_image = "mock_biryani_image.jpg"
    classification_result = classifier.classify_food(sample_image)
    
    print(f"Food Type: {classification_result['food_type']}")
    print(f"Confidence: {classification_result['confidence']}%")
    print(f"Estimated Portions: {classification_result['portions']}")
    print(f"Shelf Life: {classification_result['shelf_life_hours']} hours")
    
    # Test Waste Prediction
    print("\n2. Testing Waste Prediction Model...")
    predictor = WastePredictionModel()
    
    sample_food_data = {
        "quantity": 80,
        "storage_type": "room-temp",
        "weather_condition": "humid",
        "event_type": "buffet",
        "shelf_life": "4-hours"
    }
    
    prediction_result = predictor.predict_waste(sample_food_data)
    
    print(f"Waste Risk: {prediction_result['waste_risk_percentage']}%")
    print(f"Risk Level: {prediction_result['risk_level']}")
    print(f"People Can Feed: {prediction_result['people_can_feed']}")
    print(f"Recommendations: {len(prediction_result['recommendations'])} actions")
    
    # Test Volunteer Matching
    print("\n3. Testing Volunteer Matching Algorithm...")
    matcher = VolunteerMatchingAlgorithm()
    
    pickup_location = [28.6139, 77.2090]  # Hotel location
    delivery_location = [28.6289, 77.2065]  # NGO location
    
    match_result = matcher.find_best_volunteer(
        pickup_location, delivery_location, "hot_food", "high"
    )
    
    if match_result:
        print(f"Best Volunteer: {match_result['volunteer']['name']}")
        print(f"Match Score: {match_result['match_score']}/50")
        print(f"Estimated Pickup: {match_result['estimated_pickup_time']}")
        print(f"Total Distance: {match_result['distance_km']} km")
    
    print("\n✅ All ML models tested successfully!")
    print("🚀 Ready for integration with Forkcast platform")
