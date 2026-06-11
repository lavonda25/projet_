# 🛍 Boutique — MERN E-Commerce Store

A full-featured e-commerce website with Admin Panel built with MongoDB, Express, React, and Node.js.

---

## 📁 Project Structure

```
ecommerce/
├── backend/           # Express + MongoDB API
│   ├── models/        # Mongoose schemas
│   ├── routes/        # API endpoints
│   ├── middleware/    # Auth middleware
│   ├── uploads/       # Product images (auto-created)
│   ├── server.js      # Entry point
│   ├── seed.js        # Sample data seeder
│   └── .env.example   # Environment variables template
└── frontend/          # React + Vite app
    └── src/
        ├── components/ # Navbar, ProductCard, CartDrawer
        ├── context/    # Cart, Wishlist, Admin contexts
        ├── hooks/      # Axios instance
        └── pages/      # Home, Personalized, Wishlist, Checkout, Admin
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB running locally (or MongoDB Atlas URI)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env: set MONGO_URI and ADMIN_PASSWORD

npm install
npm run dev
# Server starts on http://localhost:5000
```

### 2. Seed Sample Products (optional)

```bash
cd backend
node seed.js
# Adds 11 sample products to the database
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
# App opens on http://localhost:5173
```

---

## 🌐 Pages & Features

| Route | Description |
|-------|-------------|
| `/` | Product listing with search & category filter |
| `/personalized` | Personalized products with custom form |
| `/wishlist` | Saved favorites |
| `/checkout` | Order form + summary |
| `/order/:id` | Order confirmation + live status tracker |
| `/admin` | Admin panel (password protected) |

### Customer Features
- ✅ Browse all products with search & category filter
- ✅ Add/remove products from wishlist (favorites)
- ✅ Add products to cart with quantity controls
- ✅ Sliding cart drawer with auto-updating total
- ✅ Personalized products with custom input fields
- ✅ Checkout form (name, phone, address)
- ✅ Order confirmation with 8 TND delivery fee
- ✅ Order tracking page showing current status

### Admin Features (at `/admin`)
- ✅ Password-protected login
- ✅ Dashboard with stats (orders, revenue, pending)
- ✅ View all orders with filter by status
- ✅ Click order card to see full details
- ✅ Update order status: Pending → Processing → Shipped → Delivered
- ✅ Add/edit/delete products with image upload
- ✅ Mark products as personalized with custom field names

---

## 🔧 Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
ADMIN_PASSWORD=your_secure_password
```

---

## 📦 API Endpoints

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | Public | List all (supports ?search= and ?category=) |
| GET | `/api/products/:id` | Public | Get single product |
| POST | `/api/products` | Admin | Create product (multipart/form-data) |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |

### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | Public | Place order |
| GET | `/api/orders/:id` | Public | Get order (for tracking) |
| GET | `/api/orders` | Admin | List all orders |
| PATCH | `/api/orders/:id/status` | Admin | Update status |
| DELETE | `/api/orders/:id` | Admin | Delete order |

### Admin
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/admin/login` | Public | Verify password |
| GET | `/api/admin/stats` | Admin | Dashboard stats |

**Admin auth:** Pass `x-admin-password: <password>` header.

---

## 💡 Notes

- Payment is **cash on delivery** — no online payment integration
- Delivery fee is fixed at **8 TND** on every order
- Product images are stored in `backend/uploads/` (max 5MB)
- Cart and wishlist are persisted in `localStorage`
- Admin session persists in `sessionStorage` until tab is closed
