# Troubleshooting Guide

## If the page is not displaying correctly:

### 1. Check if Backend is Running
```bash
cd backend
npm start
```
Backend should run on `http://localhost:5000`

### 2. Check if Frontend is Running
```bash
cd frontend
npm run dev
```
Frontend should run on `http://localhost:3000`

### 3. Check Browser Console
Open browser DevTools (F12) and check:
- Console tab for errors
- Network tab for failed API calls

### 4. Common Issues

#### Issue: "Failed to fetch products"
**Solution**: Make sure backend is running on port 5000

#### Issue: "CORS error"
**Solution**: Backend should have CORS enabled (already configured in server.js)

#### Issue: "Cannot read property of undefined"
**Solution**: Check if MongoDB is connected and has data

#### Issue: Page is blank
**Solution**: 
1. Check browser console for errors
2. Verify all dependencies are installed: `npm install`
3. Clear browser cache and hard refresh (Ctrl+Shift+R)

### 5. Verify Setup

1. **Backend .env file exists** with:
   - MONGO_URI
   - JWT_SECRET
   - PORT (optional, defaults to 5000)

2. **MongoDB is running** and accessible

3. **All npm packages installed**:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

### 6. Test API Endpoints

Test if backend is working:
```bash
curl http://localhost:5000/api/health
```

Should return: `{"status":"OK","message":"Server is running"}`

### 7. Check Product Data

If no products show:
1. Make sure MongoDB has products in the database
2. Check backend logs for errors
3. Test API directly: `curl http://localhost:5000/api/products`

