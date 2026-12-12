# How This Project Works — Online Food Ordering System

This guide explains the complete architecture, data flow, React hooks, and features of the **Online Food Ordering System** built with **React.js + Vite**.

---

## 1. High-Level Overview

The app is a frontend-only Single Page Application (SPA) with **no backend**.
- **Sample Menu Data** is stored in `src/data/foods.js`.
- **All Shared State** (menu, cart, filters, checkout form, orders, theme, favorites, ratings) lives in the root component `src/App.jsx` and is passed down to child components via **Props**.
- **Data Persistence** is handled automatically with browser `localStorage` so your Shopping Cart, Order History, Favorites, Ratings, and Light/Dark theme survive page refreshes.
- **Navigation** switches between three views (`Menu`, `Cart & Checkout`, `Orders`) using React state (`activeTab`) without reloading the page.

---

## 2. Folder & File Structure

```text
Online-Food-Ordering-System/
├── index.html                   # HTML entry point, Google Font, and circular favicons
├── public/
│   ├── favicon.ico              # Circular browser favicon
│   ├── favicon-16x16.png        # 16×16 circular favicon
│   ├── favicon-32x32.png        # 32×32 circular favicon
│   ├── apple-touch-icon.png     # 180×180 Apple touch icon
│   ├── android-chrome-*.png     # 192×192 & 512×512 web manifest icons
│   └── site.webmanifest         # PWA manifest
├── src/
│   ├── main.jsx                 # React root mount + imports global/menu/cart CSS
│   ├── App.jsx                  # Root component: lifted state, handlers, validation, localStorage
│   ├── assets/
│   │   └── logo.png             # Circular brand logo displayed in the Navbar
│   ├── data/
│   │   └── foods.js             # Sample food items (F001–F012), categories, coupons, delivery fee
│   ├── components/
│   │   ├── Navbar.jsx           # Logo, tab navigation (Menu/Cart/Orders), cart count, theme toggle
│   │   ├── SearchBar.jsx        # Controlled search input with clear button
│   │   ├── CategoryFilter.jsx   # Category & Favorites filter pills
│   │   ├── FoodMenu.jsx         # Grid container that maps filtered foods to FoodCard
│   │   ├── FoodCard.jsx         # Single dish card (image, badge, favorite, rating, Add to Cart)
│   │   ├── ShoppingCart.jsx     # Cart list, coupon box, empty state, and price summary
│   │   ├── CartItem.jsx         # Single cart row (+ / − quantity, line subtotal, Remove)
│   │   ├── CheckoutForm.jsx     # Controlled checkout inputs + inline validation errors
│   │   ├── OrderList.jsx        # Order History list, status filter, Admin Demo toggle, CSV export
│   │   ├── OrderDetails.jsx     # Selected order details, tracking bar, Admin status switcher
│   │   └── Footer.jsx           # Copyright footer
│   └── styles/
│       ├── global.css           # Theme CSS variables (Light/Dark), navbar, buttons, badges, layout
│       ├── menu.css             # Hero banner, search/filter controls, food menu grid & cards
│       └── cart.css             # Cart items, coupons, checkout form, orders & tracking UI
└── package.json                 # Dependencies (react, react-dom, lucide-react, vite)
```

---

## 3. Component Tree & Props Flow

React follows **one-way data flow**:
- **Data flows down** from `App.jsx` to children via **Props**.
- **User actions flow up** by calling **callback functions** passed as props (e.g., `onAddToCart`, `onIncrease`, `onSearch`).

```text
App.jsx (State + localStorage + Business Logic)
├── Navbar           <-- activeTab, onTabChange, cartCount, orderCount, theme, onToggleTheme
├── [Menu View]
│   ├── SearchBar        <-- searchTerm, onSearch
│   ├── CategoryFilter   <-- categories, selectedCategory, onSelectCategory, favoriteCount
│   └── FoodMenu         <-- foods (filtered), favorites, cartItems, onAddToCart, onToggleFavorite, onRateFood
│       └── FoodCard     <-- food, isFavorite, cartQuantity, userRating, onAddToCart, ...
├── [Cart & Checkout View]
│   ├── ShoppingCart     <-- cartItems, subtotal, discount, deliveryFee, grandTotal, coupon props, cart handlers
│   │   └── CartItem     <-- item, onIncrease, onDecrease, onRemove
│   └── CheckoutForm     <-- customerInfo, formErrors, isCartEmpty, grandTotal, onChange, onSubmit
├── [Orders View]
│   ├── OrderList        <-- orders (filtered), selectedOrderId, isAdminMode, onSelectOrder, onExportCSV
│   └── OrderDetails     <-- order (selectedOrder), isAdminMode, onUpdateStatus
└── Footer
```

---

## 4. State Management & Immutable Array Operations

All shared state is lifted to `src/App.jsx` so multiple components stay in sync immediately (for example, adding a dish in `FoodCard` immediately updates the badge in `Navbar`, the quick summary in the hero banner, and the list in `ShoppingCart`).

| State Variable | Purpose |
| :--- | :--- |
| `foods` | Full list of menu items loaded from `src/data/foods.js` |
| `cartItems` | Items currently in the user's cart (`{ id, name, price, image, quantity }`) |
| `searchTerm` | Text typed in `SearchBar` |
| `selectedCategory` | Active category pill (`All`, `Rice`, `Noodle`, `Fast Food`, `Drink`, `Favorites`) |
| `customerInfo` | Controlled form object (`name`, `phone`, `address`, `paymentMethod`, `note`) |
| `formErrors` | Validation error messages keyed by field name |
| `orders` | Array of submitted orders (newest first) |
| `selectedOrder` | Derived from `orders.find(...)` so status updates reflect immediately |

### How ES6 Array Operations Are Used (Without Mutating State)
- **`filter()`**:
  - Filters `foods` by `searchTerm` and `selectedCategory`.
  - Removes an item from `cartItems` when clicking Remove or when quantity drops to `0`.
  - Filters `orders` by status (`Pending`, `Preparing`, `Completed`, `Cancelled`).
- **`find()`**:
  - Checks if a dish already exists in `cartItems` before adding it.
  - Finds the `selectedOrder` inside `orders`.
- **`map()`**:
  - Renders `FoodCard`, `CartItem`, `OrderList` cards, and `OrderDetails` rows.
  - Immutably updates item quantity (`{ ...item, quantity: item.quantity + 1 }`) and order status (`{ ...order, status: nextStatus }`).
- **`reduce()`**:
  - Computes `totalQuantity`: `cartItems.reduce((sum, item) => sum + item.quantity, 0)`
  - Computes `subtotal`: `cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)`

---

## 5. Price & Coupon Calculation

Calculations are derived directly from `cartItems` and `appliedCoupon` on every render, so totals update instantly whenever quantity, items, or coupons change:

1. **Subtotal**: Sum of `item.price * item.quantity` across all cart items.
2. **Discount** (optional bonus coupons):
   - `SAVE10` → 10% off subtotal
   - `FOOD2` → `$2.00` off when subtotal is `$10.00` or more
   - `FREEDEL` → sets Delivery Fee to `$0.00`
3. **Delivery Fee**: `$0.00` when cart is empty (or `FREEDEL` is applied), otherwise `$1.00`.
4. **Grand Total**: `Math.max(0, subtotal - discount + deliveryFee)`.

---

## 6. Checkout Form & Validation Flow

`CheckoutForm.jsx` uses **Controlled Components**: every `<input>`, `<textarea>`, and radio button gets its `value` / `checked` from `customerInfo` in `App.jsx`, and reports changes via `onChange(field, value)`.

When the user submits:
1. `validateCheckout()` checks:
   - **Cart not empty** (submit button is also disabled when cart is empty).
   - **Customer Name**: required, at least 2 characters.
   - **Phone Number**: required, stripped of spaces/dashes and matched against `/^(\+855|0)[1-9]\d{7,8}$|^\+?\d{8,13}$/` (validates Cambodian formats like `012 345 678`, `+855 12 345 678`, and standard 8–13 digit numbers).
   - **Delivery Address**: required, at least 5 characters.
   - **Order Note**: optional.
2. If any error exists, `formErrors` is populated and inline error messages render directly below each invalid field. Editing a field clears that field's error immediately.
3. If valid:
   - A new order is created with a generated Order Number (`ORD-1001`, `ORD-1002`, ...), timestamp, `Pending` status, customer info, and a snapshot of cart items and totals.
   - The order is added to `orders`, the cart and form reset, an **Order Confirmation banner** appears with the Order Number, and the app switches to the **Orders** tab.

---

## 7. Order Management, Admin Demo & CSV Export

- **Order History (`OrderList.jsx`)**: Lists all placed orders with status badges (`Pending`, `Preparing`, `Completed`, `Cancelled`) and status filter chips.
- **Order Details (`OrderDetails.jsx`)**: Shows a visual 3-step **Order Tracking** bar (`Pending → Preparing → Completed`, or a `Cancelled` alert), customer/delivery info, ordered items, and full price breakdown.
- **Admin Demo Mode**: Toggling **Admin Demo** unlocks:
  1. A top **Admin Summary Dashboard** showing Pending / Preparing / Completed counts and Active Revenue.
  2. Status switcher buttons inside `OrderDetails` to update any order's status in real time.
- **Export CSV**: Converts the `orders` array into an RFC-safe CSV file and downloads `order-history-YYYY-MM-DD.csv` directly in the browser.

---

## 8. LocalStorage Persistence

To avoid overwriting saved data on initial load, `App.jsx` uses **lazy `useState` initializers** paired with **`useEffect`**:

```js
// 1. Load saved data once on startup
const [cartItems, setCartItems] = useState(() =>
  readStorage('food_order_cart', [])
);

// 2. Save automatically whenever cartItems changes
useEffect(() => {
  localStorage.setItem('food_order_cart', JSON.stringify(cartItems));
}, [cartItems]);
```

The same pattern persists `food_order_history`, `food_order_favorites`, `food_order_ratings`, and `food_order_theme`.

---

## 9. Styling, Dark Mode & Icons

- **CSS Custom Properties** in `src/styles/global.css` define all colors for Light Mode (`:root`) and Dark Mode (`[data-theme='dark']`). Clicking the Navbar theme button updates `document.documentElement.dataset.theme`.
- **Responsive Design**:
  - `FoodMenu` uses CSS Grid (`repeat(auto-fill, minmax(265px, 1fr))`) so cards automatically adapt across Desktop, Tablet, and Mobile.
  - Cart/Checkout and OrderList/OrderDetails use a 2-column CSS Grid on desktop that stacks into 1 column below `960px`.
- **Icons**: Powered by `lucide-react` (`Navbar`, `SearchBar`, `FoodCard`, `ShoppingCart`, `CartItem`, `CheckoutForm`, `OrderList`, `OrderDetails`).

---

## 10. Quick Answers for Project Defense (PDF Section 13)

1. **What is the difference between Props and State?**
   - **Props** are read-only data and callbacks passed from a parent component to a child component. **State** is mutable data owned and managed inside a component via `useState` that triggers a re-render when updated.
2. **How do you pass `onAddToCart` from Parent to `FoodCard`?**
   - `App.jsx` defines `handleAddToCart` and passes it to `FoodMenu` as `onAddToCart={handleAddToCart}`. `FoodMenu` forwards `onAddToCart={onAddToCart}` to each `FoodCard`, which calls `onAddToCart(food)` on button click.
3. **How do you calculate `Subtotal` and `Grand Total`?**
   - `subtotal` is computed using `cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)`. `grandTotal` is `Math.max(0, subtotal - discount + deliveryFee)` where `deliveryFee` is `$1.00` (or `$0.00` if cart is empty / `FREEDEL` coupon is active).
4. **Why use Controlled Components in `CheckoutForm`?**
   - React state is the single source of truth for every input, making real-time validation, inline error clearing, and resetting the form after submission predictable and clean.
5. **How do you validate the Phone Number?**
   - Spaces, parentheses, and dashes are stripped, then tested with a regular expression (`/^(\+855|0)[1-9]\d{7,8}$|^\+?\d{8,13}$/`) to ensure a valid phone format before allowing submission.
6. **How is `useEffect` used for `localStorage`?**
   - Each `useEffect` watches a piece of state (e.g., `[cartItems]`, `[orders]`) and writes `JSON.stringify(...)` to `localStorage` whenever that state changes, while lazy `useState` reads it back on app startup.
7. **How do Cart and Navbar display updated item counts immediately?**
   - Both `Navbar` (`cartCount={totalQuantity}`) and `ShoppingCart` (`cartItems`) receive data from the same lifted `cartItems` state in `App.jsx`. When `setCartItems` runs, React re-renders both components immediately with the new count.
