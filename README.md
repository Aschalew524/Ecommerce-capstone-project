# Ecommerce Capstone Project

<p align="center">
  <img src="https://img.shields.io/badge/Ecommerce-Store-%2300b894?style=for-the-badge&logo=shopify&logoColor=white" alt="Ecommerce Store Badge" />
  <img src="https://img.shields.io/badge/Stack-Node.js%20%7C%20React%20%7C%20Python-%233498db?style=for-the-badge&logo=react&logoColor=white" alt="Tech Stack Badge" />
</p>

Modern full?stack ecommerce application with authentication, cart & checkout flow, admin dashboard, and a separate recommendation microservice.

This README is your complete guide to:
- **What the project does**
- **How it?s structured**
- **How to run backend, frontend, and recommendation service**
- **How to work with the main features and APIs**

---

## Overview <img src="https://img.shields.io/badge/-Overview-%23fdcb6e?style=flat-square&logo=readme&logoColor=white" alt="Overview Icon" />

This project is a capstone?level ecommerce platform built with:
- **Backend**: Node.js/Express with a modular controller?route?model structure
- **Frontend**: React/TypeScript SPA (in `frontend/`)
- **Recommendation Service**: Python microservice providing product recommendations using TF?IDF (`recommendation/`)

Core capabilities:
- **User authentication & profiles**
- **Product browsing with categories and reviews**
- **Shopping cart & orders**
- **Price alerts for products**
- **Admin management for products, categories, and orders**
- **Content?based product recommendations**

---

## Tech Stack <img src="https://img.shields.io/badge/-Tech%20Stack-%23e17055?style=flat-square&logo=stackshare&logoColor=white" alt="Tech Stack Icon" />

- **Backend**
  - Node.js, Express
  - Typical stack: MongoDB/Mongoose (inferred from `models/`), JSON APIs
  - Background jobs (e.g. price alert checks)
- **Frontend**
  - React
  - TypeScript
  - Modern component structure under `src/components/`
- **Recommendation Service**
  - Python 3
  - Flask or similar web framework (see `recommendation/app.py`)
  - Scikit?learn TF?IDF (`tfidf_vectorizer.pkl`)
- **Other**
  - Email utility for notifications (`backend/src/utils/mailer.js`)

> Note: Exact versions and some infrastructure pieces (e.g. database, environment variables) may differ from your local setup. Adjust as needed.

---

## Project Structure <img src="https://img.shields.io/badge/-Architecture-%236c5ce7?style=flat-square&logo=sitemap&logoColor=white" alt="Architecture Icon" />

High?level layout:

```text
Ecommerce-capstone-project/
  backend/
    src/
      controllers/        # Request handlers for each domain
      jobs/               # Background/cron jobs
      middleware/         # Shared Express middlewares
      models/             # Data models (e.g. Product, User, Order)
      routes/             # Route definitions and API wiring
      utils/              # Utilities (e.g. mailer)

  frontend/
    src/
      components/         # React components (UI + feature components)
      Contexts/           # React Context for auth, cart, etc.

  recommendation/
    app.py                # Recommendation service entrypoint
    recommend.ipynb       # Exploratory notebook for recommendations
    Requirement.txt       # Python dependencies
    tfidf_vectorizer.pkl  # Saved TF?IDF model
    templates/            # HTML templates (e.g. demo page)
```

### Backend Modules

- **Controllers (`backend/src/controllers/`)**
  - `authController.js` ? login, register, auth flows
  - `productController.js` / `adminProductController.js` ? product listing and admin product management
  - `categoryController.js` / `adminCategoryController.js` ? category listing and admin category management
  - `cartController.js` ? cart CRUD operations
  - `orderController.js` / `adminOrderController.js` ? create and manage orders
  - `reviewController.js` ? add/list product reviews
  - `priceAlertController.js` ? create and manage price alerts
- **Routes (`backend/src/routes/`)**
  - `authRoutes.js` ? auth endpoints
  - `ProductRoutes.js` ? product endpoints
  - `categoryRoutes.js` ? category endpoints
  - `cartRoutes.js` ? cart endpoints
  - `orderRoutes.js` ? order endpoints
  - `reviewRoutes.js` ? review endpoints
  - `priceAlertRoutes.js` ? price alert endpoints
  - `recommend.js` ? endpoints that talk to the recommendation service
- **Models (`backend/src/models/`)**
  - `User.js`, `Product.js`, `Category.js`, `Cart.js`, `Order.js`, `Review.js`, `PriceAlert.js`
- **Middleware**
  - `auth.js` ? authentication/authorization middleware
- **Jobs**
  - `checkPriceAlerts.js` ? periodic job to trigger alerts when prices drop
- **Utils**
  - `mailer.js` ? email sender for alerts/notifications

### Frontend Modules

- **Components (`frontend/src/components/`)**
  - Layout/UI: `Navbar.tsx`, `Footer.tsx`, `Hero.tsx`, `ui/Card.tsx`
  - Product: `ProductCard.tsx`, `ProductPreview.tsx`, `SimilarProducts.tsx`, `SizeColor.tsx`
  - Cart & Checkout: `ViewCart.tsx`, `ShippingForm.tsx`
  - User: `UserProfile.tsx`, `Userdropdown.tsx`
  - Price Alerts: `PriceAlert.tsx`
  - Routing/Auth: `ProtectedRoute.tsx`
  - Info: `AboutUs.tsx`
- **Contexts (`frontend/src/Contexts/`)**
  - `AuthContext.tsx` ? authentication state and helpers
  - `CartContext.tsx` ? cart state and operations

### Recommendation Service

Under `recommendation/`:
- `app.py` ? serves recommendation endpoints and/or HTML template
- `test.py` ? testing/utility script
- `templates/index.html` ? simple UI for demonstration
- `tfidf_vectorizer.pkl` ? pre?trained TF?IDF model

---

## Getting Started <img src="https://img.shields.io/badge/-Getting%20Started-%2300b894?style=flat-square&logo=rocket&logoColor=white" alt="Getting Started Icon" />

### Prerequisites

- **Node.js** (LTS recommended, e.g. ? 18)
- **npm** or **yarn**
- **Python 3.10+**
- **MongoDB** (or another DB that your models are configured for)
- A `.env` (or equivalent) with:
  - Backend: DB connection string, JWT secret, email SMTP settings, etc.
  - Recommendation: any model/data paths if not hard?coded

> If your local setup uses different tools (e.g. Docker, PostgreSQL), adapt the instructions accordingly.

---

## Setup & Installation <img src="https://img.shields.io/badge/-Setup-%23ff7675?style=flat-square&logo=wrench&logoColor=white" alt="Setup Icon" />

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Ecommerce-capstone-project
```

### 2. Backend setup (`backend/`)

From the project root:

```bash
cd backend
npm install
```

Configure environment variables (example `.env`):

```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce_capstone
JWT_SECRET=supersecretjwt
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
```

Then run:

```bash
npm run dev   # or: npm start
```

> The backend will typically run at `http://localhost:5000` (or your configured port).

### 3. Frontend setup (`frontend/`)

In a separate terminal:

```bash
cd frontend
npm install
npm run dev   # or: npm start / npm run build
```

The frontend dev server often runs at `http://localhost:5173` (Vite) or `http://localhost:3000` (Create React App) depending on your setup.

Make sure the frontend is configured to call the backend base URL (e.g. via environment variables like `VITE_API_URL` or `REACT_APP_API_URL`).

### 4. Recommendation service (`recommendation/`)

In another terminal:

```bash
cd recommendation
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r Requirement.txt
python app.py
```

The service will typically start on a given port (e.g. `http://localhost:5001`); check `app.py` for the exact port.

The backend route `recommend.js` is expected to forward recommendation requests to this service.

---

## Key Features & Flows

### Authentication & Authorization

- **User registration & login** via `authRoutes.js` and `authController.js`
- **JWT or session based** authentication (depending on implementation)
- **Protected routes** on the frontend using `ProtectedRoute.tsx`
- **Auth context** (`AuthContext.tsx`) shares user state and auth helpers across components

### Products & Categories

- Public endpoints to:
  - List products and categories
  - Filter by category
  - View product details
- Admin endpoints to:
  - Create, update, delete products (`adminProductController.js`)
  - Manage categories (`adminCategoryController.js`)

### Cart & Orders

- Add/remove/update items in cart (`cartController.js`, `CartContext.tsx`, `ViewCart.tsx`)
- Checkout flow with:
  - Shipping details (`ShippingForm.tsx`)
  - Order creation (`orderController.js`)
- Admin order management via `adminOrderController.js`

### Reviews

- Users can leave reviews for products:
  - Backend: `reviewController.js`, `reviewRoutes.js`, `Review.js`
  - Frontend: review forms and display components (where implemented)

### Price Alerts

- Users can create alerts for price drops (`priceAlertController.js`, `priceAlertRoutes.js`)
- Background job (`checkPriceAlerts.js`) checks product prices and:
  - Sends email via `mailer.js`
  - Notifies users when thresholds are met
- Frontend UI with `PriceAlert.tsx`

### Recommendations

- Recommendation microservice calculates product similarity using TF?IDF
- `recommend.js` route connects the main backend with the Python service
- Frontend components like `SimilarProducts.tsx` consume recommendation endpoints

---

## Running Background Jobs

`backend/src/jobs/checkPriceAlerts.js` is expected to run on a schedule (e.g. via `node-cron`, OS cron, or a worker process).

Typical patterns:
- Run via `npm` script:
  - `node src/jobs/checkPriceAlerts.js`
- Or register from the main server file to run periodically.

Check the job file to see how it is intended to be triggered in your specific setup.

---

## API Overview (High Level)

> Exact URLs and methods depend on the route definitions; this is a conceptual overview.

- **Auth**
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `GET /api/auth/me`
- **Products**
  - `GET /api/products`
  - `GET /api/products/:id`
  - `POST /api/admin/products` (admin)
  - `PUT /api/admin/products/:id` (admin)
  - `DELETE /api/admin/products/:id` (admin)
- **Categories**
  - `GET /api/categories`
  - `POST /api/admin/categories` (admin)
  - `PUT /api/admin/categories/:id` (admin)
  - `DELETE /api/admin/categories/:id` (admin)
- **Cart**
  - `GET /api/cart`
  - `POST /api/cart` (add item)
  - `PUT /api/cart/:itemId` (update item)
  - `DELETE /api/cart/:itemId`
- **Orders**
  - `POST /api/orders`
  - `GET /api/orders` (user)
  - `GET /api/admin/orders` (admin)
- **Reviews**
  - `POST /api/products/:id/reviews`
  - `GET /api/products/:id/reviews`
- **Price Alerts**
  - `POST /api/price-alerts`
  - `GET /api/price-alerts`
- **Recommendations**
  - `GET /api/recommendations/:productId` (calls Python service)

Adjust exact paths to match your route files once you inspect them.

---

## Development Workflow

- **Start all services:**
  - Backend (Node/Express)
  - Frontend (React/TypeScript)
  - Recommendation service (Python)
- **Make changes in feature modules**:
  - Backend: controller ? service/model ? route
  - Frontend: component ? context ? API hook
- **Testing**:
  - Use tools like Postman/Insomnia or browser DevTools to verify endpoints.
  - Add unit/integration tests as needed (test folders can be added under `backend/src` and `frontend/src`).

---

## Deployment Notes

At a high level, deployment typically involves:
- **Backend**: Deploy Node.js app (e.g. on a VPS, PaaS, or container platform) with environment variables set and a managed MongoDB instance.
- **Frontend**: Build static assets (`npm run build`) and host on a static host or CDN.
- **Recommendation Service**: Deploy Python service separately (can be containerized), ensuring network access from backend.
- **Environment Configuration**:
  - Use production DB URI, secure JWT secret, properly configured SMTP, and secure CORS.

Adapt these to your preferred platform (Heroku, Render, AWS, Azure, GCP, etc.).

---

## Contributing & Extending

Ideas for extensions:
- Add **payment integration** (Stripe, PayPal, etc.)
- Add **inventory management** and stock tracking
- Add **analytics dashboard** for admins
- Improve **search** (e.g. full?text search, filtering, sorting)
- Enhance **recommendation engine** with more advanced models

Basic contribution steps:
1. Fork and clone the repo.
2. Create a feature branch.
3. Implement and test your changes.
4. Open a pull request with a clear description.

---

## License

Add your preferred license here (e.g. MIT, Apache?2.0) and include a `LICENSE` file if needed.
