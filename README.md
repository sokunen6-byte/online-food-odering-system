# Online Food Ordering System

[![CI](https://github.com/sokunen6-byte/online-food-odering-system/actions/workflows/ci.yml/badge.svg)](https://github.com/sokunen6-byte/online-food-odering-system/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/sokunen6-byte/online-food-odering-system/actions/workflows/deploy.yml/badge.svg)](https://github.com/sokunen6-byte/online-food-odering-system/actions/workflows/deploy.yml)

A responsive single-page **Online Food Ordering System** built with **React 19** and **Vite**. Designed around clean component architecture, unidirectional data flow via props, controlled form validation, automatic price calculation, and `localStorage` persistence—requiring no backend server.

## Features

### Core Functionality
- **Food Menu**: Responsive grid of food cards showing image, name, description, price, rating, and availability badge (`Available` / `Unavailable`). Unavailable items cannot be added to the cart.
- **Search & Category Filter**: Real-time search by food name and filtering by category (`All`, `Rice`, `Noodle`, `Fast Food`, `Drink`).
- **Shopping Cart**: Add items, increment/decrement quantities, remove items, clear cart, and view live Subtotal, Delivery Fee (`$1.00`), Discount, and Grand Total with an empty-cart state.
- **Checkout Form & Validation**: Controlled inputs for Customer Name, Phone Number (format-validated), Delivery Address, Payment Method (`Cash on Delivery` / `Bank Transfer`), and optional Order Note—with inline error messages and order confirmation.
- **Order Management & Admin Demo**: View order history, inspect detailed order breakdowns, track order status (`Pending`, `Preparing`, `Completed`, `Cancelled`), and toggle **Admin Demo Mode** to update order statuses.
- **LocalStorage Persistence**: Automatically saves and restores Shopping Cart, Order History, Favorites, Ratings, and Theme preference across browser reloads.

### Bonus Features
- **Interactive 1–5 Star Food Ratings**
- **Favorite Food Toggle**
- **Discount Coupons**:
  | Code | Discount | Condition |
  | :--- | :--- | :--- |
  | `SAVE10` | 10% off subtotal | Any order |
  | `FREEDEL` | Free delivery (`$1.00` off) | Any order |
  | `FOOD2` | `$2.00` off subtotal | Orders `$10.00+` |
- **Dark Mode / Light Mode** toggle
- **Order Tracking UI** with status progression
- **Export Order History to CSV**

## Screenshots

| Food Menu | Shopping Cart |
| :---: | :---: |
| ![Food Menu](screenshots/01-food-menu.png) | ![Shopping Cart](screenshots/02-shopping-cart.png) |

| Checkout | Order History & Tracking |
| :---: | :---: |
| ![Checkout](screenshots/03-checkout.png) | ![Order History](screenshots/04-order-history.png) |

## Tech Stack

- **React 19** (Functional Components, `useState`, `useEffect`)
- **Vite 8** (Dev server & production bundler)
- **CSS3** (Custom properties, CSS Grid, Flexbox, responsive breakpoints)
- **Lucide React** (Icons)
- **LocalStorage API** (Client-side persistence)

## Project Structure

```text
online-food-ordering-system/
├── .github/
│   └── workflows/
│       ├── ci.yml               # Lint & Build CI workflow
│       └── deploy.yml           # GitHub Pages deployment workflow
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Logo, navigation tabs, cart count, theme toggle
│   │   ├── SearchBar.jsx        # Real-time food search input
│   │   ├── CategoryFilter.jsx   # Category filter pills
│   │   ├── FoodMenu.jsx         # Responsive grid of FoodCard components
│   │   ├── FoodCard.jsx         # Individual food item card with rating & favorite
│   │   ├── ShoppingCart.jsx     # Cart list, coupons, and price summary
│   │   ├── CartItem.jsx         # Single cart item with quantity controls
│   │   ├── CheckoutForm.jsx     # Controlled checkout form with validation
│   │   ├── OrderList.jsx        # Order history list, status filter, CSV export
│   │   ├── OrderDetails.jsx     # Order tracking & Admin Demo status controls
│   │   └── Footer.jsx           # Application footer
│   ├── data/
│   │   └── foods.js             # Sample food items, categories, coupons, constants
│   ├── styles/
│   │   ├── global.css           # Theme tokens, typography, layout, shared styles
│   │   ├── menu.css             # Menu grid, search bar, cards, badges
│   │   └── cart.css             # Cart, checkout form, order history & details
│   ├── App.jsx                  # Root component & centralized state management
│   └── main.jsx                 # React DOM entry point
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v20.19+ or v22+
- npm v10+

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/sokunen6-byte/online-food-odering-system.git
cd online-food-odering-system

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |

## Deployment (GitHub Pages)

This repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically builds and deploys the app to **GitHub Pages** on pushes to `main`:

1. Push your code to the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Once the workflow finishes, your live site URL will appear in the **Pages** settings and can be added to the repository's **About** section.

## License

This project is open source and available under the [MIT License](LICENSE).
