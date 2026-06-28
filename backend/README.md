# Food Del — Backend API

Node + Express + MongoDB REST API for the Food Del app.

## Setup

```bash
npm install
cp .env.example .env      # adjust if needed
```

Requires MongoDB running locally (`mongodb://localhost:27017`).

## Run

```bash
npm run server     # dev (nodemon, auto-reload)  → http://localhost:4000
npm start          # production

npm run seed                       # import the menu + images into MongoDB
npm run make-admin -- you@mail.com # promote an existing user to admin
```

## API

| Method | Route                | Auth     | Description              |
| ------ | -------------------- | -------- | ------------------------ |
| POST   | `/api/user/register` | —        | Register, returns a JWT  |
| POST   | `/api/user/login`    | —        | Login, returns a JWT     |
| GET    | `/api/food/list`     | —        | List all food items      |
| POST   | `/api/food/add`      | admin    | Add a food item (image)  |
| POST   | `/api/food/remove`   | admin    | Remove a food item       |
| GET    | `/images/:file`      | —        | Serve an uploaded image  |

Protected routes expect the JWT in a `token` header (or `Authorization: Bearer <token>`).

## Structure

```
backend/
├── server.js            # app entry
├── config/db.js         # Mongo connection
├── models/              # userModel, foodModel
├── controllers/         # userController, foodController
├── routes/              # userRoute, foodRoute
├── middleware/auth.js   # JWT verify + adminOnly
├── scripts/             # seed.js, makeAdmin.js
└── uploads/             # uploaded food images
```
