import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CATEGORIES,
  COUPONS,
  DELIVERY_FEE,
  initialFoods,
} from './data/foods';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import FoodMenu from './components/FoodMenu';
import ShoppingCart from './components/ShoppingCart';
import CheckoutForm from './components/CheckoutForm';
import OrderList from './components/OrderList';
import OrderDetails from './components/OrderDetails';
import Footer from './components/Footer';

// LocalStorage keys used to persist cart, orders, favorites, ratings, and theme across reloads.
const STORAGE_KEYS = {
  CART: 'food_order_cart',
  ORDERS: 'food_order_history',
  FAVORITES: 'food_order_favorites',
  RATINGS: 'food_order_ratings',
  THEME: 'food_order_theme',
};

// Default empty values for the controlled checkout form.
const INITIAL_CUSTOMER_INFO = {
  name: '',
  phone: '',
  address: '',
  paymentMethod: 'Cash on Delivery',
  note: '',
};

// Safely read and parse JSON from localStorage, returning fallback if missing or corrupted.
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// Wrap CSV cells in quotes when they contain commas, quotes, or newlines.
function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function App() {
  // Load the static menu data into state (lifted here so all child components share one source of truth).
  const [foods] = useState(initialFoods);

  // Use lazy useState initializers to restore saved data from localStorage once on startup.
  const [cartItems, setCartItems] = useState(() =>
    readStorage(STORAGE_KEYS.CART, [])
  );
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );
  const [favorites, setFavorites] = useState(() =>
    readStorage(STORAGE_KEYS.FAVORITES, [])
  );
  const [userRatings, setUserRatings] = useState(() =>
    readStorage(STORAGE_KEYS.RATINGS, {})
  );
  const [theme, setTheme] = useState(() =>
    readStorage(STORAGE_KEYS.THEME, 'light')
  );

  // Track active navigation tab, menu filters, checkout form fields, and admin/order view state.
  const [activeTab, setActiveTab] = useState('menu');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [customerInfo, setCustomerInfo] = useState(INITIAL_CUSTOMER_INFO);
  const [formErrors, setFormErrors] = useState({});
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [isAdminMode, setIsAdminMode] = useState(false);

  // Track coupon input text, the applied coupon object, and any coupon validation error.
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Store the latest confirmed order banner and temporary toast notification message.
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Save cart items to localStorage whenever cartItems changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartItems));
  }, [cartItems]);

  // Save order history to localStorage whenever orders changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  // Save favorited food IDs to localStorage whenever favorites changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  // Save user star ratings to localStorage whenever userRatings changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(userRatings));
  }, [userRatings]);

  // Save theme preference and apply data-theme="light|dark" on <html> for CSS variables.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme));
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Auto-hide toast notifications after 2.2 seconds and clean up the timer on unmount/change.
  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Filter the menu by search text and selected category (or Favorites) without mutating foods.
  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === 'All'
        ? true
        : selectedCategory === 'Favorites'
          ? favorites.includes(food.id)
          : food.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Calculate total item count and raw subtotal directly from cartItems using reduce().
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Check whether the applied coupon still meets its minimum subtotal requirement.
  const isCouponEligible =
    Boolean(appliedCoupon) &&
    cartItems.length > 0 &&
    subtotal >= (appliedCoupon.minSubtotal ?? 0);

  // Only treat the coupon as active when the cart is non-empty and meets minSubtotal.
  const activeCoupon = isCouponEligible ? appliedCoupon : null;

  // Compute the discount amount based on coupon type (percentage or fixed dollar amount).
  let discount = 0;
  if (activeCoupon) {
    if (activeCoupon.type === 'percent') {
      // Round percentage discounts to 2 decimal places (e.g., 10% of $7.50 = $0.75).
      discount = Number(((subtotal * activeCoupon.value) / 100).toFixed(2));
    } else if (activeCoupon.type === 'fixed') {
      // Cap fixed discounts so they never exceed the cart subtotal.
      discount = Math.min(subtotal, activeCoupon.value);
    }
  }

  // Charge $0 delivery when the cart is empty or FREEDEL is active; otherwise charge DELIVERY_FEE.
  const deliveryFee =
    cartItems.length === 0
      ? 0
      : activeCoupon?.type === 'delivery'
        ? 0
        : DELIVERY_FEE;

  // Calculate the final Grand Total and ensure it never drops below $0.00.
  const grandTotal = Math.max(0, Number((subtotal - discount + deliveryFee).toFixed(2)));

  // Filter order history by the selected status chip.
  const filteredOrders = orders.filter((order) =>
    orderStatusFilter === 'All' ? true : order.status === orderStatusFilter
  );

  // Derive the currently inspected order so status updates appear immediately in OrderDetails.
  const selectedOrder =
    orders.find((order) => order.id === selectedOrderId) ||
    filteredOrders[0] ||
    orders[0] ||
    null;

  // Add a dish to the cart (or increment its quantity if already present) using immutable updates.
  const handleAddToCart = (food) => {
    // Prevent adding out-of-stock dishes even if called programmatically.
    if (!food.available) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: food.id,
          name: food.name,
          price: food.price,
          image: food.image,
          quantity: 1,
        },
      ];
    });

    // Clear any "cart is empty" validation error once an item is added.
    setFormErrors((prev) => {
      if (!prev.cart) return prev;
      const next = { ...prev };
      delete next.cart;
      return next;
    });

    setToastMessage(`Added "${food.name}" to cart`);
  };

  // Increment an existing cart item's quantity by 1 without mutating state in place.
  const handleIncreaseQuantity = (foodId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === foodId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrement an item's quantity by 1 and remove it automatically if quantity reaches 0.
  const handleDecreaseQuantity = (foodId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === foodId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove a single dish from the cart by its food ID.
  const handleRemoveFromCart = (foodId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== foodId));
  };

  // Empty the cart and reset any active coupon state.
  const handleClearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  // Add or remove a dish ID from the favorites list.
  const handleToggleFavorite = (foodId) => {
    setFavorites((prev) =>
      prev.includes(foodId)
        ? prev.filter((id) => id !== foodId)
        : [...prev, foodId]
    );
  };

  // Save a user's 1-5 star rating for a dish and show brief feedback.
  const handleRateFood = (foodId, rating) => {
    setUserRatings((prev) => ({ ...prev, [foodId]: rating }));
    setToastMessage(`Rated ${rating} star${rating > 1 ? 's' : ''}`);
  };

  // Validate and apply the entered coupon code (SAVE10, FREEDEL, or FOOD2).
  const handleApplyCoupon = () => {
    // Trim extra spaces and convert to uppercase so "save10" matches "SAVE10".
    const normalized = couponCode.trim().toUpperCase();
    if (!normalized) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    // Look up the code in the COUPONS table and show an error if not found.
    const found = COUPONS[normalized];
    if (!found) {
      setCouponError('Invalid coupon. Try SAVE10, FREEDEL, or FOOD2.');
      return;
    }

    // Reject coupons like FOOD2 when the cart subtotal is below their minimum requirement.
    if (found.minSubtotal && subtotal < found.minSubtotal) {
      setCouponError(
        `Coupon ${found.code} requires a minimum subtotal of $${found.minSubtotal.toFixed(2)}.`
      );
      return;
    }

    // Save the matched coupon, clear any error message, and clear the text input.
    setAppliedCoupon(found);
    setCouponError('');
    setCouponCode('');
  };

  // Clear the currently applied coupon and any coupon error message.
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  // Update one controlled checkout field and clear its inline error as soon as the user types.
  const handleCustomerFieldChange = (field, value) => {
    setCustomerInfo((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  // Validate cart contents and required customer fields before allowing order submission.
  const validateCheckout = () => {
    const errors = {};

    // Block checkout when the shopping cart is empty.
    if (cartItems.length === 0) {
      errors.cart = 'Your cart is empty. Add food items before checking out.';
    }

    // Require at least 2 characters for the customer's name.
    const trimmedName = customerInfo.name.trim();
    if (!trimmedName) {
      errors.name = 'Customer name is required.';
    } else if (trimmedName.length < 2) {
      errors.name = 'Please enter at least 2 characters.';
    }

    // Strip spaces, dashes, and parentheses, then verify Cambodian or standard 8-13 digit phone format.
    const cleanPhone = customerInfo.phone.replace(/[\s()-]/g, '');
    const phoneRegex = /^(\+855|0)[1-9]\d{7,8}$|^\+?\d{8,13}$/;
    if (!cleanPhone) {
      errors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(cleanPhone)) {
      errors.phone =
        'Enter a valid phone number (e.g., 012 345 678 or +855 12 345 678).';
    }

    // Require a delivery address of at least 5 characters.
    const trimmedAddress = customerInfo.address.trim();
    if (!trimmedAddress) {
      errors.address = 'Delivery address is required.';
    } else if (trimmedAddress.length < 5) {
      errors.address = 'Please enter a more detailed delivery address.';
    }

    return errors;
  };

  // Create a new order snapshot from the cart, reset checkout state, and switch to the Orders tab.
  const handleCheckoutSubmit = () => {
    const errors = validateCheckout();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Generate a sequential human-readable order number (ORD-1001, ORD-1002, ...).
    const orderNumber = `ORD-${String(1001 + orders.length).padStart(4, '0')}`;
    const newOrder = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      customer: {
        name: customerInfo.name.trim(),
        phone: customerInfo.phone.trim(),
        address: customerInfo.address.trim(),
        paymentMethod: customerInfo.paymentMethod,
        note: customerInfo.note.trim(),
      },
      // Clone cart items so future edits never mutate historical order records.
      items: cartItems.map((item) => ({ ...item })),
      totalQuantity,
      subtotal,
      discount,
      couponCode: activeCoupon?.code ?? null,
      deliveryFee,
      grandTotal,
    };

    // Prepend the new order (newest first), show the confirmation banner, and clear cart/form state.
    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrderId(newOrder.id);
    setOrderConfirmation(newOrder);
    setCartItems([]);
    setCustomerInfo(INITIAL_CUSTOMER_INFO);
    setFormErrors({});
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
    setOrderStatusFilter('All');
    setActiveTab('orders');
  };

  // Update a specific order's status from Admin Demo mode using an immutable map().
  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
    setToastMessage(`Order status updated to ${nextStatus}`);
  };

  // Clear all saved orders from state (and localStorage via useEffect) and reset selection.
  const handleClearOrderHistory = () => {
    setOrders([]);
    setSelectedOrderId(null);
    setOrderStatusFilter('All');
    setOrderConfirmation(null);
    setToastMessage('Order history cleared');
  };

  // Convert the orders array into a downloadable CSV file in the browser.
  const handleExportCSV = () => {
    if (orders.length === 0) return;

    const headers = [
      'Order Number',
      'Date',
      'Customer Name',
      'Phone',
      'Address',
      'Payment Method',
      'Items',
      'Quantity',
      'Subtotal',
      'Discount',
      'Delivery Fee',
      'Grand Total',
      'Status',
      'Note',
    ];

    const rows = orders.map((order) => [
      order.orderNumber,
      new Date(order.createdAt).toLocaleString(),
      order.customer.name,
      order.customer.phone,
      order.customer.address,
      order.customer.paymentMethod,
      order.items.map((item) => `${item.name} x${item.quantity}`).join('; '),
      order.totalQuantity,
      order.subtotal.toFixed(2),
      order.discount.toFixed(2),
      order.deliveryFee.toFixed(2),
      order.grandTotal.toFixed(2),
      order.status,
      order.customer.note,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(','))
      .join('\n');

    // Create a temporary Blob download link and trigger a browser file download.
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `order-history-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setToastMessage('Order history exported as CSV');
  };

  // Compute live summary metrics displayed in the Admin Demo dashboard bar.
  const adminStats = {
    pending: orders.filter((o) => o.status === 'Pending').length,
    preparing: orders.filter((o) => o.status === 'Preparing').length,
    completed: orders.filter((o) => o.status === 'Completed').length,
    revenue: orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.grandTotal, 0),
  };

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        cartCount={totalQuantity}
        orderCount={orders.length}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
      />

      <main className="main-container">
        {orderConfirmation && (
          <div className="confirmation-banner" role="status">
            <div className="confirmation-content">
              <CheckCircle2 size={22} className="confirmation-icon" aria-hidden="true" />
              <div>
                <strong>
                  Order Confirmed! Your Order Number is{' '}
                  <span className="confirmation-code">
                    {orderConfirmation.orderNumber}
                  </span>
                </strong>
                <p>
                  Thank you, {orderConfirmation.customer.name}. Total paid:{' '}
                  <strong>${orderConfirmation.grandTotal.toFixed(2)}</strong> (
                  {orderConfirmation.customer.paymentMethod}).
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setOrderConfirmation(null)}
            >
              Dismiss
            </button>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="menu-view">
            <section className="hero-banner">
              <div>
                <span className="hero-kicker">Fresh & Fast Delivery</span>
                <h1>Order Your Favorite Meal Online</h1>
                <p>
                  Explore our curated menu of rice dishes, noodle bowls, fast
                  food, and refreshing drinks. Use code <code>SAVE10</code> for
                  10% off or <code>FREEDEL</code> for free delivery.
                </p>
              </div>
              <div className="hero-quick-cart">
                <span>In Your Cart</span>
                <strong>
                  {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} • $
                  {grandTotal.toFixed(2)}
                </strong>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setActiveTab('cart')}
                >
                  <span>Go to Cart & Checkout</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </section>

            <section className="menu-controls" aria-label="Search and filter menu">
              <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
              <CategoryFilter
                categories={CATEGORIES}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                favoriteCount={favorites.length}
              />
            </section>

            <div className="menu-results-bar">
              <span>
                Showing <strong>{filteredFoods.length}</strong> of{' '}
                {foods.length} dishes
              </span>
            </div>

            <FoodMenu
              foods={filteredFoods}
              favorites={favorites}
              cartItems={cartItems}
              userRatings={userRatings}
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
              onRateFood={handleRateFood}
              onResetFilters={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
            />
          </div>
        )}

        {activeTab === 'cart' && (
          <div className="two-column-layout">
            <ShoppingCart
              cartItems={cartItems}
              totalQuantity={totalQuantity}
              subtotal={subtotal}
              discount={discount}
              deliveryFee={deliveryFee}
              grandTotal={grandTotal}
              couponCode={couponCode}
              appliedCoupon={appliedCoupon}
              isCouponEligible={isCouponEligible}
              couponError={couponError}
              onIncrease={handleIncreaseQuantity}
              onDecrease={handleDecreaseQuantity}
              onRemove={handleRemoveFromCart}
              onClearCart={handleClearCart}
              onCouponCodeChange={(val) => {
                setCouponCode(val);
                if (couponError) setCouponError('');
              }}
              onApplyCoupon={handleApplyCoupon}
              onRemoveCoupon={handleRemoveCoupon}
              onBrowseMenu={() => setActiveTab('menu')}
            />

            <CheckoutForm
              customerInfo={customerInfo}
              formErrors={formErrors}
              isCartEmpty={cartItems.length === 0}
              grandTotal={grandTotal}
              onChange={handleCustomerFieldChange}
              onSubmit={handleCheckoutSubmit}
            />
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="orders-view">
            {isAdminMode && (
              <section className="admin-dashboard-bar" aria-label="Admin summary">
                <div className="stat-card">
                  <span>Pending</span>
                  <strong>{adminStats.pending}</strong>
                </div>
                <div className="stat-card">
                  <span>Preparing</span>
                  <strong>{adminStats.preparing}</strong>
                </div>
                <div className="stat-card">
                  <span>Completed</span>
                  <strong>{adminStats.completed}</strong>
                </div>
                <div className="stat-card">
                  <span>Active Revenue</span>
                  <strong>${adminStats.revenue.toFixed(2)}</strong>
                </div>
              </section>
            )}

            <div className="two-column-layout orders-layout">
              <OrderList
                orders={filteredOrders}
                allOrdersCount={orders.length}
                selectedOrderId={selectedOrder?.id ?? null}
                statusFilter={orderStatusFilter}
                isAdminMode={isAdminMode}
                onSelectOrder={setSelectedOrderId}
                onStatusFilterChange={setOrderStatusFilter}
                onToggleAdminMode={() => setIsAdminMode((prev) => !prev)}
                onExportCSV={handleExportCSV}
                onClearHistory={handleClearOrderHistory}
                onBrowseMenu={() => setActiveTab('menu')}
              />

              <OrderDetails
                order={selectedOrder}
                isAdminMode={isAdminMode}
                onUpdateStatus={handleUpdateOrderStatus}
              />
            </div>
          </div>
        )}
      </main>

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;
