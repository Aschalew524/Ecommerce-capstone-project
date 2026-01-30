# How to Seed the Database

## Quick Start

1. **Make sure MongoDB is running** (local or Atlas)

2. **Make sure your `.env` file is set up** in the `backend/` folder:
   ```env
   MONGO_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your-secret-key
   ```

3. **Run the seed script**:
   ```bash
   cd backend
   npm run seed
   ```

4. **You should see**:
   ```
   ✅ Connected to MongoDB
   🗑️  Cleared existing data
   ✅ Created default category
   ✅ Created 8 products
   
   🎉 Database seeded successfully!
   📦 Total products: 8
   ```

5. **Now start your backend**:
   ```bash
   npm start
   ```

6. **Start your frontend** (in another terminal):
   ```bash
   cd frontend
   npm run dev
   ```

7. **Open browser**: `http://localhost:3000`

You should now see 8 sample products on the homepage!

## What Gets Created

- **1 Category**: "General"
- **8 Products**: 
  - Classic White T-Shirt
  - Denim Jeans
  - Running Shoes
  - Leather Jacket
  - Cotton Hoodie
  - Sneakers
  - Summer Dress
  - Backpack

## Note

The seed script will **delete all existing products and categories** before adding new ones. This is safe for development but be careful in production!

## Troubleshooting

**Error: "Cannot connect to MongoDB"**
- Make sure MongoDB is running
- Check your MONGO_URI in `.env` file
- For local MongoDB: `mongodb://localhost:27017/ecommerce`
- For Atlas: Use your connection string

**Error: "Category already exists"**
- The script handles this automatically, but if you see errors, it's okay to ignore them

**No products showing on frontend**
- Make sure backend is running: `npm start`
- Check backend terminal for errors
- Verify products exist: Visit `http://localhost:5000/api/products` in browser

