<div align="center">

# 🍅 Food Del

### A full-stack food-delivery platform — storefront, REST API, and admin panel.

Browse a menu, build a cart, place orders, and track them — with a separate
admin panel for managing dishes and fulfilling orders.

**React 19 · Vite · Node · Express · MongoDB · JWT**

</div>

---

## Overview

Food Del is a monorepo with three independent apps that share one backend:

```
food-del-app/
├── frontend/   # Customer storefront      (React 19 + Vite)  → :5173
├── admin/      # Admin panel              (React 19 + Vite)  → :5174
└── backend/    # REST API + MongoDB       (Node + Express)   → :4000
```

The **storefront** is public (anyone can browse), but the cart and checkout require a
customer account. The **admin panel** is a separate app that only **admin-role** accounts
can sign into. Both talk to the same **Express API**, which stores users, dishes, and
orders in **MongoDB** and serves uploaded food images.

## Features

**Customer storefront**
- Browse a database-driven menu, filtered by category, with pagination
- Add to cart with a live cart badge (cart persists across refreshes)
- Sign up / log in (JWT); cart & checkout are gated behind sign-in
- Checkout with delivery details → order is saved to your account
- **My Orders** — order history with live status (Food Processing → Out for delivery → Delivered)

**Admin panel**
- Admin-only login (customers are rejected)
- **Dashboard** — total items, orders, revenue, **best-selling products**, status breakdown, recent orders
- **Add / Edit / Remove** dishes, with image upload
- Search items by name + filter by category
- **Orders** — view every order and update its status; filter by status

**Under the hood**
- JWT auth with bcrypt-hashed passwords and role-based access control (`customer` / `admin`)
- Multer image uploads served from the API
- Auto-logout on expired/invalid tokens; cart cleared on logout

## Tech Stack

| Layer    | Technology                                          |
| -------- | --------------------------------------------------- |
| Frontend | React 19, Vite, React Router, Context API, plain CSS |
| Admin    | React 19, Vite, React Router, plain CSS              |
| Backend  | Node, Express, Mongoose                              |
| Database | MongoDB                                              |
| Auth     | JSON Web Tokens, bcryptjs                            |
| Uploads  | Multer (local disk)                                  |

## Getting Started

### Prerequisites
- **Node.js** 18+
- **MongoDB** running locally at `mongodb://localhost:27017`

### 1. Backend API → http://localhost:4000
```bash
cd backend
npm install
cp .env.example .env          # adjust if needed
npm run seed                  # import the 32 sample dishes + images into MongoDB
npm run server                # start with auto-reload
```

### 2. Customer storefront → http://localhost:5173
```bash
cd frontend
npm install
npm run dev
```

### 3. Admin panel → http://localhost:5174
```bash
cd admin
npm install
npm run dev
```

### Create an admin account
Anyone who registers is a `customer`. To grant admin access, register a user on the
storefront, then promote them:
```bash
cd backend
npm run make-admin -- you@example.com
```

## API Reference

Base URL: `http://localhost:4000`. Protected routes expect the JWT in a `token` header
(or `Authorization: Bearer <token>`).

| Method | Route                  | Access   | Description                     |
| ------ | ---------------------- | -------- | ------------------------------- |
| POST   | `/api/user/register`   | Public   | Register, returns a JWT         |
| POST   | `/api/user/login`      | Public   | Log in, returns a JWT           |
| GET    | `/api/food/list`       | Public   | List all dishes                 |
| POST   | `/api/food/add`        | Admin    | Add a dish (image upload)       |
| POST   | `/api/food/update`     | Admin    | Update a dish (optional image)  |
| POST   | `/api/food/remove`     | Admin    | Remove a dish                   |
| POST   | `/api/order/place`     | Customer | Place an order                  |
| POST   | `/api/order/userorders`| Customer | Current user's orders           |
| GET    | `/api/order/list`      | Admin    | All orders                      |
| POST   | `/api/order/status`    | Admin    | Update an order's status        |
| GET    | `/api/admin/stats`     | Admin    | Dashboard stats + best sellers  |
| GET    | `/images/:file`        | Public   | Serve an uploaded food image    |

## Storefront vs. Admin

The two front-ends are deliberately **separate apps** with **no link between them** — you
don't want customers discovering the admin panel.

- **Development:** the storefront runs on `:5173`, the admin on `:5174`.
- **Production:** deploy them to separate addresses, e.g.
  - `yourfood.com` → storefront
  - `admin.yourfood.com` → admin panel
  - `api.yourfood.com` → backend API

Access is controlled by login: only `admin`-role accounts can sign into the admin panel.

## Project Structure

```
backend/
├── server.js              # app entry, route mounting, static images
├── config/db.js           # Mongo connection
├── models/                # userModel, foodModel, orderModel
├── controllers/           # user, food, order, stats
├── routes/                # user, food, order, admin
├── middleware/auth.js     # JWT verify + adminOnly
├── scripts/               # seed.js, makeAdmin.js
└── uploads/               # uploaded food images

frontend/src/
├── pages/                 # Home, Cart, PlaceOrder, MyOrders
├── components/            # Navbar, Header, ExploreMenu, FoodDisplay, FoodItem, LoginPopup, Footer
└── context/               # StoreContext (cart, auth, menu)

admin/src/
├── pages/                 # Login, Dashboard, Add, List, Edit, Orders
├── components/            # Navbar, Sidebar
└── context/               # AuthContext
```

## Roadmap

- [x] Customer storefront (browse, cart, checkout)
- [x] Backend API with JWT auth & role-based access
- [x] Database-driven menu with category filter + pagination
- [x] Orders: placement, history, admin management
- [x] Admin panel: dashboard, best sellers, food CRUD, order status
- [ ] Online payments (Stripe)
- [ ] Search, ratings & reviews, promo codes
- [ ] Saved addresses & reorder
