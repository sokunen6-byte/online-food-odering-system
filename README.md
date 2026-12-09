<div align="center">
  <img src="src/assets/logo.png" alt="QuickBite EN Logo" width="110" height="110" />
  <h1>Online Food Ordering System</h1>
  <p>A responsive single-page food ordering web app built with React 19 &amp; Vite.</p>

  <p>
    <a href="https://github.com/sokunen6-byte/online-food-odering-system/actions/workflows/ci.yml">
      <img src="https://github.com/sokunen6-byte/online-food-odering-system/actions/workflows/ci.yml/badge.svg" alt="CI" />
    </a>
    <a href="https://online-food-odering-system.vercel.app">
      <img src="https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel&logoColor=white" alt="Live Demo on Vercel" />
    </a>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="MIT License" />
    </a>
  </p>

  <p>
    <strong>Live Demo:</strong>
    <a href="https://online-food-odering-system.vercel.app">online-food-odering-system.vercel.app</a>
  </p>
</div>

---

## Project Summary

This project is a frontend-only **Online Food Ordering System** built with **React.js (Vite)** following the teacher's **React.js Practice Project** requirements. It demonstrates splitting a UI into reusable Functional Components, unidirectional data flow via **Props**, lifted **State** management, immutable ES6 array operations (`map`, `filter`, `find`, `reduce`), **Controlled Form Validation**, automatic price calculation, responsive CSS design, and **`localStorage`** persistence—without requiring a backend server.

---

## Project Workflow

```mermaid
flowchart LR
    A["1. Browse Menu (Search & Filter)"] --> B["2. Add to Cart (Available Items)"]
    B --> C["3. Shopping Cart (Qty, Coupons, Totals)"]
    C --> D["4. Checkout Form (Validation)"]
    D --> E["5. Order Confirmed (ORD-1001)"]
    E --> F["6. Order History & Tracking (Admin Demo / CSV)"]
    C -.-> G[("LocalStorage Sync")]
    F -.-> G
```

1. **Browse & Filter Menu:** Users search dishes by name, filter by category (`All`, `Rice`, `Noodle`, `Fast Food`, `Drink`, `Favorites`), rate dishes (1–5 stars), and add available items to the cart.
2. **Manage Cart & Coupons:** Users adjust quantities (`+` / `−`), remove items, or apply coupons (`SAVE10`, `FREEDEL`, `FOOD2`) while **Subtotal**, **Delivery Fee**, and **Grand Total** recalculate automatically.
3. **Validate & Checkout:** Users fill in Name, Phone Number, Delivery Address, Payment Method, and optional Note. Inline validation ensures required fields and phone format are valid before placing the order.
4. **Track & Manage Orders:** Submitting creates a new order (`ORD-1001`, etc.), clears the cart, shows a confirmation banner, and opens **Order History** where users can track progress, toggle **Admin Demo** to update statuses, or export orders as CSV.
5. **Persist Across Reloads:** Cart items, order history, favorites, ratings, and Light/Dark theme are saved automatically to `localStorage` via `useEffect`.

---

## Teacher Requirements Covered

| Requirement Area | Summary of Implementation |
| :--- | :--- |
| **Food Menu** | Displays food cards (`F001`–`F012`, including all 5 required sample items) with image, name, description, price, and `Available` / `Out of Stock` badge. Includes real-time name search, category filter (`All`, `Rice`, `Noodle`, `Fast Food`, `Drink`), and blocks adding unavailable items (`Pizza`, `Spicy Ramen`). |
| **Shopping Cart** | Add items, increase/decrease quantity (`+` / `−`), remove items, clear cart, empty-cart state, and live calculation of Total Quantity, Subtotal, Delivery Fee (`$1.00`), Discount, and Grand Total. |
| **Checkout & Validation** | Controlled inputs for Customer Name, Phone Number (regex-validated), Delivery Address, Payment Method (`Cash on Delivery` / `Bank Transfer`), and optional Order Note. Shows inline field errors, prevents empty-cart checkout, and displays an Order Confirmation with generated Order Number (`ORD-1001`, ...). |
| **Order Management** | Creates orders from the cart, displays Order History & Order Details, tracks statuses (`Pending`, `Preparing`, `Completed`, `Cancelled`), and includes **Admin Demo** mode to update order statuses. |
| **LocalStorage** | Uses lazy `useState` + `useEffect` to automatically save and reload Cart, Order History, Favorites, Ratings, and Theme across browser refreshes. |
| **Components & State** | Cleanly separated into `App`, `Navbar`, `SearchBar`, `CategoryFilter`, `FoodMenu`, `FoodCard`, `ShoppingCart`, `CartItem`, `CheckoutForm`, `OrderList`, `OrderDetails`, and `Footer`, with shared state lifted to `src/App.jsx`. |
| **Bonus Features** | 1–5 Star Food Ratings, Favorite Food toggle & filter, Discount Coupons (`SAVE10`, `FREEDEL`, `FOOD2`), Dark/Light Mode, Order Tracking progress bar, Admin Dashboard stats, and CSV Export. |

---

## Tech Stack

- **React 19** (Functional Components, `useState`, `useEffect`)
- **Vite 8** (Development & Production Build)
- **CSS3** (Responsive Grid/Flexbox & Light/Dark Theme Variables)
- **Lucide React** (Icons)
- **LocalStorage API** (Client-side Persistence)

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/sokunen6-byte/online-food-odering-system.git
cd online-food-odering-system

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start local Vite dev server |
| `npm run build` | Build production bundle (`dist/`) |
| `npm run lint` | Run ESLint code check |
| `npm run preview` | Preview the production build locally |

---



