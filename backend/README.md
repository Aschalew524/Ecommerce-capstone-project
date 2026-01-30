# E-commerce Backend API

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root of the `backend` directory with the following variables:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/ecommerce

# JWT Secret (use a long random string in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Port
PORT=5000

# Email Configuration (for price alerts and notifications)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Recommendation Service URL (Flask service)
RECOMMENDATION_SERVICE_URL=http://127.0.0.1:3000
```

### 3. Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000` (or the port specified in your `.env` file).

## API Endpoints

- **Auth**: `/api/auth/*`
- **Products**: `/api/products/*`
- **Cart**: `/api/cart/*`
- **Orders**: `/api/orders/*`
- **Categories**: `/api/categories/*`
- **Reviews**: `/api/reviews/*`
- **Price Alerts**: `/api/alerts/*`
- **Admin**: `/api/admin/*`
- **Recommendations**: `/api/recommend/*`
- **Health Check**: `/api/health`

## Features

- User authentication (JWT)
- Product management
- Shopping cart
- Order processing
- Price alerts
- Product recommendations
- Admin panel
- File uploads (products & avatars)

