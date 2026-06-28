# 🍅 Food Del — Full-Stack Food Delivery App

A food-delivery platform built as a monorepo: a customer storefront, a REST API, and
an admin panel.

```
food-del-app/
├── frontend/   # Customer storefront (React 19 + Vite)
├── backend/    # REST API (Node + Express + MongoDB)
└── admin/      # Admin panel (React + Vite) — added in a later phase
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
```

See `frontend/README.md` and `backend/README.md` for details.

## Status

- ✅ Frontend storefront (browse, cart, checkout UI)
- 🚧 Backend API (auth, dynamic menu, orders)
- ⬜ Admin panel
