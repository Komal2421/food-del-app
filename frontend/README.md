# 🍅 Food Del — Food Delivery App (Frontend)

A responsive food-delivery storefront UI built with **React 19** and **Vite**. Browse a
menu by category, add dishes to a cart, and walk through a checkout flow. This is a
**frontend-only** project — the menu data is local and there is no backend, payment, or
real authentication (the login and payment screens are UI mockups).

## Features

- Browse dishes and filter them by category (Explore Menu)
- Add / remove items with a live cart counter in the navbar
- Cart page with subtotal, delivery fee, and total
- Cart persists across page refreshes (saved to `localStorage`)
- Empty-cart state with checkout disabled until items are added
- Delivery-information / place-order form
- Login / Sign-up popup (UI only)

## Tech Stack

| Concern   | Choice                          |
| --------- | ------------------------------- |
| Framework | React 19                        |
| Build     | Vite 7                          |
| Routing   | react-router-dom 7              |
| State     | React Context API               |
| Styling   | Plain CSS (per-component files) |

## Getting Started

Requires Node.js 18+.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# create a production build
npm run build

# preview the production build locally
npm run preview

# lint
npm run lint
```

## Project Structure

```
src/
├── main.jsx                    # App entry — BrowserRouter + StoreContextProvider
├── App.jsx                     # Routes: / (Home), /cart, /order
├── context/
│   ├── StoreContext.js         # React context object
│   └── StoreContextProvider.jsx# Cart state + actions, localStorage persistence
├── components/                 # Navbar, Header, ExploreMenu, FoodDisplay, FoodItem,
│                               #   LoginPopup, AppDownload, Footer
├── pages/                      # Home, Cart, PlaceOrder
└── assets/                     # Images + assets.js (food_list / menu_list data)
```

## Notes

- The menu (`food_list`) and categories (`menu_list`) live in `src/assets/assets.js`.
- Authentication and payment are not implemented — those forms only simulate success.
