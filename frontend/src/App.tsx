import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './Contexts/AuthContext'
import { CartProvider } from './Contexts/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import ProductPreview from './components/ProductPreview'
import ProtectedRoute from './components/ProtectedRoute'
import ViewCart from './components/ViewCart'
import ShippingForm from './components/ShippingForm'
import UserProfile from './components/UserProfile'
import PriceAlert from './components/PriceAlert'
import AboutUs from './components/AboutUs'
import Login from './components/Login'
import Register from './components/Register'
import Review from './components/Review'
import SizeColor from './components/SizeColor'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-20">
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/product/:id" element={<ProductPreview />} />
                <Route 
                  path="/product/:id/sizecolor" 
                  element={
                    <ProtectedRoute>
                      <SizeColor />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/price-alert/:id" 
                  element={
                    <ProtectedRoute>
                      <PriceAlert />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/review/:id" 
                  element={
                    <ProtectedRoute>
                      <Review />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/cart" 
                  element={
                    <ProtectedRoute>
                      <ViewCart />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/checkout" 
                  element={
                    <ProtectedRoute>
                      <ShippingForm />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/profile" 
                  element={
                    <ProtectedRoute>
                      <UserProfile />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/alerts" 
                  element={
                    <ProtectedRoute>
                      <PriceAlert />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App

