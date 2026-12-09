# Online Food Ordering System (React.js)

A responsive single-page **Online Food Ordering System** built with **React.js + Vite** using Functional Components, Hooks (`useState`, `useEffect`), Controlled Forms, Array Operations (`map`, `filter`, `find`, `reduce`), CSS3, and `localStorage` persistence.

## Features

### Core Requirements
- **Food Menu**: Responsive CSS Grid of food cards with image, name, description, price, and availability badge (`Available` / `Out of Stock`). Unavailable dishes cannot be added to the cart.
- **Search & Category Filter**: Live search by food name and instant filtering by category (`All`, `Rice`, `Noodle`, `Fast Food`, `Drink`).
- **Shopping Cart**: Add items, increment/decrement quantity, remove items, clear cart, view total quantity, Subtotal, Delivery Fee (`$1.00`), and Grand Total with live recalculation and Empty Cart state.
- **Checkout Form & Validation**: Controlled inputs for Customer Name, Phone Number (format validation), Delivery Address, Payment Method (`Cash on Delivery` / `Bank Transfer`), and optional Order Note. Displays inline error messages, blocks empty-cart checkout, and displays an Order Confirmation banner with a generated Order Number (`ORD-1001`).
- **Order Management**: Create orders from cart, browse Order History, inspect full Order Details, and update order statuses (`Pending`, `Preparing`, `Completed`, `Cancelled`) via **Admin Demo** mode.
- **LocalStorage Persistence**: Automatically saves and reloads Shopping Cart, Order History, Favorites, Ratings, and Theme across browser refreshes.

### Bonus Features
- **1–5 Star Food Rating** (interactive per dish)
- **Favorite Food** toggle + Favorites filter tab
- **Discount Coupons**:
  - `SAVE10` — 10% off subtotal
  - `FREEDEL` — Free delivery (`$0.00`)
  - `FOOD2` — `$2.00` off orders `$10.00+`
- **Dark Mode / Light Mode** toggle
- **Order Tracking UI** (step progress indicator)
- **Admin Dashboard Summary** (status counts & active revenue when Admin Demo is enabled)
- **Export Order History as CSV**

---

## Folder Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── FoodMenu.jsx
│   ├── FoodCard.jsx
│   ├── CategoryFilter.jsx
│   ├── SearchBar.jsx
│   ├── ShoppingCart.jsx
│   ├── CartItem.jsx
│   ├── CheckoutForm.jsx
│   ├── OrderList.jsx
│   ├── OrderDetails.jsx
│   └── Footer.jsx
├── data/
│   └── foods.js
├── styles/
│   ├── global.css
│   ├── menu.css
│   └── cart.css
├── App.jsx
└── main.jsx
```

---

## How to Install & Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Run ESLint**
   ```bash
   npm run lint
   ```

---

## Architecture Notes (For Presentation / Defense)

- **Lifted State (`App.jsx`)**: Shared state (`foods`, `cartItems`, `searchTerm`, `selectedCategory`, `customerInfo`, `formErrors`, `orders`, `selectedOrder`) lives in `App.jsx` so `Navbar`, `FoodMenu`, `ShoppingCart`, `CheckoutForm`, `OrderList`, and `OrderDetails` stay in sync automatically.
- **Immutable State Updates**: Cart and order updates never mutate arrays/objects directly—every update uses `map()`, `filter()`, `find()`, or spread syntax (`...`).
- **Real-time Price Calculation**: `totalQuantity` and `subtotal` are derived using `reduce()`, and `grandTotal` is calculated automatically from `subtotal - discount + deliveryFee`.
- **Controlled Components**: Every input in `CheckoutForm` binds `value` to React state and updates via `onChange`, enabling immediate inline validation and error clearing.
- **LocalStorage with `useEffect`**: Initial state is lazily read from `localStorage` inside `useState(() => ...)` and synchronized whenever state changes via `useEffect`.
