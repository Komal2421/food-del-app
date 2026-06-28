# 🍅 Food Del — Full-Stack Food Delivery App

A food-delivery platform built as a monorepo: a customer storefront, a REST API, and
an admin panel.

```
food-del-app/
├── frontend/   # Customer storefront (React 19 + Vite)
├── backend/    # REST API (Node + Express + MongoDB)
└── admin/      # Admin panel (React + Vite, plain CSS)
```

## Tech Stack

| Layer    | Tech                                         |
| -------- | -------------------------------------------- |
| Frontend | React 19, Vite, react-router-dom, Context API |
| Backend  | Node, Express, MongoDB (Mongoose), JWT, Multer |
| Admin    | React, Vite (plain CSS)                       |

## Prerequisites

- Node.js 18+
- MongoDB running locally on `mongodb://localhost:27017`

## Getting Started

```bash
# 1. Backend API  (http://localhost:4000)
cd backend
npm install
npm run server

# 2. Frontend storefront  (http://localhost:5173)
cd frontend
npm install
npm run dev

# 3. Admin panel  (http://localhost:5174)
cd admin
npm install
npm run dev
```

On first run, seed the menu and create an admin account:

```bash
cd backend
npm run seed                            # import the 32 dishes + images
# register a user via the storefront, then promote it:
npm run make-admin -- you@example.com   # grant admin access
```

The admin panel at `:5174` only lets **admin** accounts sign in.

See `frontend/README.md` and `backend/README.md` for details.

## Status

- ✅ Frontend storefront (browse, cart, checkout UI), menu from API
- ✅ Backend API (JWT auth, dynamic menu, role-based access)
- ✅ Admin panel (login, add items, list/remove items)
- 🚧 Orders (place-order persistence + admin order management)
- ⬜ Payments, search, ratings, promo codes
