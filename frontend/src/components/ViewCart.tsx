"use client"

import { useState, useEffect } from "react"
import * as Checkbox from "@radix-ui/react-checkbox"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { useAuth } from "../contexts/AuthContext"
import { useNavigate } from "react-router-dom"

interface CartItem {
  id: string         // product ID
  cartItemId: string // cart item ID
  name: string
  description: string
  price: number
  image: string
  selected: boolean
}

interface ShoppingCartProps {
  apiBaseUrl?: string
  onCheckout?: (selectedItems: CartItem[]) => void
}

const styles = {
  container: "max-w-4xl mx-auto p-6 bg-gray-100 min-h-screen mt-24",
  header: "flex justify-between items-center mb-6",
  title: "text-2xl font-semibold text-gray-900",
  totalBadge: "bg-white px-4 py-2 rounded-lg shadow-sm",
  totalText: "text-lg font-medium",
  errorAlert: "bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4",
  selectAllContainer: "flex items-center space-x-3 mb-6",
  selectAllLabel: "text-gray-700 cursor-pointer select-none",
  itemsContainer: "space-y-4 mb-6",
  itemCard: "bg-white rounded-lg p-6 shadow-sm",
  itemContent: "flex items-start space-x-4",
  itemImage: "w-24 h-24 object-cover rounded-lg",
  itemImageContainer: "flex-shrink-0",
  itemDetails: "flex-1",
  itemName: "text-lg font-medium text-gray-900 mb-2",
  itemDescription: "text-gray-600 text-sm mb-3 whitespace-pre-line",
  itemPrice: "text-xl font-semibold text-gray-900",
  itemActions: "flex items-center justify-between",
  removeButton:
    "text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 rounded hover:bg-red-50 transition-colors",
  loadingContainer: "max-w-4xl mx-auto p-6 bg-gray-100 min-h-screen mt-24",
  loadingContent: "animate-pulse",
  loadingTitle: "h-8 bg-gray-300 rounded w-48 mb-6",
  loadingItems: "space-y-4",
  loadingItem: "bg-white rounded-lg p-6 h-32",
}

export default function ViewCart({ apiBaseUrl = "http://localhost:5000/api", onCheckout }: ShoppingCartProps) {
  const { user, isLoading } = useAuth()
  const navigate = useNavigate(); // initialize the hook
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!isLoading && user?.token) fetchCartItems()
  }, [isLoading, user])

  const fetchCartItems = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`${apiBaseUrl}/cart`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()

      const items: CartItem[] = (data.items || [])
        .filter((item: any) => item.product)
        .map((item: any) => ({
          id: item.product._id,
          cartItemId: item._id,
          name: item.product.name,
          description: item.product.description,
          price: item.price,
          image: item.product.image?.startsWith("http")
            ? item.product.image
            : `http://localhost:5000/${item.product.image}` || "/placeholder.svg",
          selected: item.selected || false,
        }))
      setCartItems(items)
    } catch (err) {
      console.error("Failed to fetch cart items:", err)
      setError("Failed to load cart items. Try again later.")
    } finally {
      setLoading(false)
    }
  }

  const updateItemSelection = async (cartItemId: string, selected: boolean) => {
    setCartItems(prev => prev.map(item => item.cartItemId === cartItemId ? { ...item, selected } : item))
    try {
      await fetch(`${apiBaseUrl}/cart/items/${cartItemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${user?.token}` },
        body: JSON.stringify({ selected }),
      })
    } catch (err) {
      console.error("Failed to update item selection:", err)
    }
  }

  const handleSelectAll = (checked: boolean) => {
    setCartItems(prev => {
      const updated = prev.map(item => ({ ...item, selected: checked }))
      updated.forEach(item => updateItemSelection(item.cartItemId, checked))
      return updated
    })
  }

  const removeItem = async (cartItemId: string) => {
    try {
      const response = await fetch(`${apiBaseUrl}/cart/items/${cartItemId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${user?.token}` },
      })
      if (!response.ok) throw new Error(`Failed to remove item. HTTP ${response.status}`)
      setCartItems(prev => prev.filter(item => item.cartItemId !== cartItemId))
    } catch (err) {
      console.error("Failed to remove item:", err)
      setError("Failed to remove item. Try again later.")
    }
  }

  const selectedItems = cartItems.filter(item => item.selected)
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price, 0)
  const allSelected = cartItems.length > 0 && cartItems.every(item => item.selected)

  if (isLoading || loading)
    return (
      <>
        <Navbar variant="dashboard" />
        <div className={styles.loadingContainer}>
          <div className={styles.loadingContent}>
            <div className={styles.loadingTitle}></div>
            <div className={styles.loadingItems}>
              {[1, 2].map(i => <div key={i} className={styles.loadingItem}></div>)}
            </div>
          </div>
        </div>
        <Footer />
      </>
    )

  if (!user?.token)
    return (
      <>
        <Navbar variant="dashboard" />
        <div className="text-center mt-32 text-gray-700">You must be logged in to view your cart.</div>
        <Footer />
      </>
    )

  return (
    <>
      
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Your Cart ({cartItems.length})</h1>
          <div className={styles.totalBadge}>
            <span className={styles.totalText}>Total: ETB {totalPrice.toFixed(2)}</span>
          </div>
        </div>

        {error && <div className={styles.errorAlert}>{error}</div>}

        <div className={styles.selectAllContainer}>
          <Checkbox.Root
            id="select-all"
            checked={allSelected}
            onCheckedChange={checked => handleSelectAll(!!checked)}
            className="w-5 h-5 border border-gray-400 rounded flex items-center justify-center data-[state=checked]:bg-gray-900"
          >
            <Checkbox.Indicator>
              <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 13l4 4L19 7" />
              </svg>
            </Checkbox.Indicator>
          </Checkbox.Root>
          <label htmlFor="select-all" className={styles.selectAllLabel}>Select all items</label>
        </div>

        <div className={styles.itemsContainer}>
          {cartItems.map(item => (
            <div key={item.cartItemId} className={styles.itemCard}>
              <div className={styles.itemContent}>
                <Checkbox.Root
                  id={`item-${item.cartItemId}`}
                  checked={item.selected}
                  onCheckedChange={checked => updateItemSelection(item.cartItemId, !!checked)}
                  className="w-5 h-5 border border-gray-400 rounded flex items-center justify-center data-[state=checked]:bg-gray-900"
                >
                  <Checkbox.Indicator>
                    <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </Checkbox.Indicator>
                </Checkbox.Root>

                <div className={styles.itemImageContainer}>
                  <img src={item.image} alt={item.name} className={styles.itemImage} />
                </div>
                <div className={styles.itemDetails}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <div className={styles.itemDescription}>{item.description}</div>
                  <div className={styles.itemActions}>
                    <div className={styles.itemPrice}>ETB {item.price.toFixed(2)}</div>
                    <button onClick={() => removeItem(item.cartItemId)} className={styles.removeButton}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          <button
  onClick={() => navigate("/shipping")} // navigate to ShippingPage
  disabled={selectedItems.length === 0}
  className={`px-8 py-3 rounded-lg text-lg font-medium transition-colors ${
    selectedItems.length === 0
      ? "bg-gray-600 text-white opacity-50 cursor-not-allowed"
      : "bg-black text-white hover:bg-gray-900"
  }`}
>
  Checkout ({selectedItems.length})
</button>
        </div>
      </div>
    </>
  )
}
