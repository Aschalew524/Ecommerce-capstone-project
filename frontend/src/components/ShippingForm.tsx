"use client"

import React, { useState } from "react"
import { useAuth } from "../Contexts/AuthContext"
import { useCart } from "../Contexts/CartContext"
import type { CartItem } from "../Contexts/CartContext"

interface FormData {
  fullName: string
  city: string
  village: string
  phoneNumber: string
}

export default function ShippingForm() {
  const { user } = useAuth()
  const { cartItems, clearCart } = useCart()

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    city: "",
    village: "",
    phoneNumber: "",
  })
  const [showSuccess, setShowSuccess] = useState(false)
  const [deliveryDate, setDeliveryDate] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (!user?.token) {
      setError("You must be logged in to place an order")
      setLoading(false)
      return
    }

    if (!cartItems || cartItems.length === 0) {
      setError("Your cart is empty")
      setLoading(false)
      return
    }

    try {
      const orderItems = cartItems.map((item: CartItem) => ({
        product: item.id,
        name: item.name,
        qty: 1, // always 1
        price: Number(item.price) || 0,
      }))

      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          orderItems,
          shippingAddress: formData,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || "Failed to place order")
      }

      const data = await response.json()
      setDeliveryDate(data.order.deliveredAt) // <-- correct path
      setShowSuccess(true)
      setFormData({ fullName: "", city: "", village: "", phoneNumber: "" })
      clearCart()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const closeModal = () => {
    setShowSuccess(false)
    setDeliveryDate(null)
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handlePlaceOrder} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-semibold text-center text-gray-900 mb-8">
          Fill shipping address
        </h1>

        {error && <div className="bg-red-100 text-red-600 px-4 py-2 rounded-md">{error}</div>}

        {["fullName", "city", "village", "phoneNumber"].map((field) => (
          <div key={field} className="space-y-2">
            <label htmlFor={field} className="block text-gray-900 font-medium">
              {field === "village" ? "Village (local name)" : field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            <input
              id={field}
              type={field === "phoneNumber" ? "tel" : "text"}
              value={(formData as any)[field]}
              onChange={(e) => handleInputChange(field as keyof FormData, e.target.value)}
              className="w-full h-12 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
              required
            />
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 bg-black hover:bg-gray-800 text-white font-medium rounded-md transition-colors duration-200 disabled:opacity-50"
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>

      {showSuccess && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-lg p-8 max-w-sm w-full text-center shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Order is Successfully Placed!</h2>

            {deliveryDate && (
              <>
                <p className="text-gray-600 mb-2">Estimated Delivery date:</p>
                <p className="text-green-500 font-medium">
                  {new Date(deliveryDate).toDateString()}
                </p>
              </>
            )}

            <button
              onClick={closeModal}
              className="mt-6 bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-md transition-colors duration-200"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
