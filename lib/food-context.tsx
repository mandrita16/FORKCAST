"use client"

import React, { createContext, useContext, useState, ReactNode } from 'react'

export interface FoodItem {
  id: string
  name: string
  description: string
  quantity: string
  shelfLife: string
  category: string
  image: string
  organization: string
  createdAt: Date
}

interface FoodContextType {
  availableFood: FoodItem[]
  hotelHistory: FoodItem[]
  addFood: (food: Omit<FoodItem, 'id' | 'createdAt'>) => void
  collectFood: (foodId: string) => void
}

const FoodContext = createContext<FoodContextType | undefined>(undefined)

export function FoodProvider({ children }: { children: ReactNode }) {
  const [availableFood, setAvailableFood] = useState<FoodItem[]>([])
  const [hotelHistory, setHotelHistory] = useState<FoodItem[]>([])

  const addFood = (foodData: Omit<FoodItem, 'id' | 'createdAt'>) => {
    const newFood: FoodItem = {
      ...foodData,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    
    setAvailableFood(prev => [...prev, newFood])
    setHotelHistory(prev => [...prev, newFood])
  }

  const collectFood = (foodId: string) => {
    setAvailableFood(prev => prev.filter(food => food.id !== foodId))
  }

  return (
    <FoodContext.Provider value={{
      availableFood,
      hotelHistory,
      addFood,
      collectFood,
    }}>
      {children}
    </FoodContext.Provider>
  )
}

export function useFood() {
  const context = useContext(FoodContext)
  if (context === undefined) {
    throw new Error('useFood must be used within a FoodProvider')
  }
  return context
}
