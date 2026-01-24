"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./AuthContext"

export interface CartItem {
  id: string
  name: string
  price: number
}

interface CartContextType {
  cartItems: CartItem[]
  setCartItems: React.Dispatch<React.SetStateAction<CartItem[]>>
  addToCart: (item: CartItem) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  getTotalPrice: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth()
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  useEffect(() => {
    if (!user?.token) return

    const fetchCart = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/cart", {
          headers: { Authorization: `Bearer ${user.token}` },
        })
        const data = await res.json()

        if (!data.items || !Array.isArray(data.items)) {
          setCartItems([])
          return
        }

        const items: CartItem[] = data.items.map((item: any) => ({
          id: item._id || item.id,
          name: item.name || "Unnamed Product",
          price: Number(item.price) || 0,
        }))

        setCartItems(items)
      } catch (err) {
        console.error("Failed to fetch cart", err)
        setCartItems([])
      }
    }

    fetchCart()
  }, [user?.token])

  const addToCart = (item: CartItem) => {
    setCartItems((prev) => {
      if (prev.find((i) => i.id === item.id)) return prev // ignore duplicates
      return [...prev, item] // always qty = 1 implicitly
    })
  }

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id))
  }

  const clearCart = () => setCartItems([])

  const getTotalPrice = () => {
    return cartItems.reduce((acc, item) => acc + item.price, 0) // ignore quantity
  }

  return (
    <CartContext.Provider
      value={{ cartItems, setCartItems, addToCart, removeFromCart, clearCart, getTotalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}
