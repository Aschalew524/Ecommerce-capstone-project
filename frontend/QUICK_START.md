# Quick Start Guide

## Step-by-Step Setup

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Setup Backend

1. Create `.env` file in `backend/` folder:
```env
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
PORT=5000
```

2. Start MongoDB (if using local MongoDB)

3. Start backend:
```bash
cd backend
npm start
```

You should see: `🚀 Server running on port 5000`

### 3. Setup Frontend

1. Start frontend:
```bash
cd frontend
npm run dev
```

You should see: `Local: http://localhost:3000/`

### 4. Open Browser

Go to: `http://localhost:3000`

## What You Should See

1. **Navbar** at the top with:
   - QuickBuy logo (placeholder)
   - Home button
   - Search bar
   - Sign in button
   - About us button

2. **Hero Section** with:
   - Shopping image (placeholder)
   - Welcome text

3. **Products Section** with:
   - "Our Products" heading
   - Product cards (if products exist in database)

4. **Footer** at the bottom with:
   - Company links
   - Help links
   - Social media links

## If Nothing Shows

1. **Check Browser Console** (F12):
   - Look for red errors
   - Check Network tab for failed requests

2. **Check Terminal**:
   - Backend should show: "✅ MongoDB connected successfully"
   - Frontend should show: "VITE v5.x.x ready"

3. **Verify URLs**:
   - Backend: http://localhost:5000/api/health
   - Frontend: http://localhost:3000

4. **Common Fixes**:
   - Clear browser cache (Ctrl+Shift+Delete)
   - Restart both servers
   - Check if ports 3000 and 5000 are available

## Add Test Products

If no products show, add some via backend API or MongoDB directly.

