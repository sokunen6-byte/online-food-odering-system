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

const STORAGE_KEYS = {
  CART: 'food_order_cart',
  ORDERS: 'food_order_history',
  FAVORITES: 'food_order_favorites',
  RATINGS: 'food_order_ratings',
  THEME: 'food_order_theme',
};

const INITIAL_CUSTOMER_INFO = {
  name: '',
  phone: '',
  address: '',
  paymentMethod: 'Cash on Delivery',
  note: '',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function App() {
  const [foods] = useState(initialFoods);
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

  const [activeTab, setActiveTab] = useState('menu');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [customerInfo, setCustomerInfo] = useState(INITIAL_CUSTOMER_INFO);
  const [formErrors, setFormErrors] = useState({});
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [isAdminMode, setIsAdminMode] = useState(false);

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Persist state to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(userRatings));
  }, [userRatings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(theme));
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Derived menu list via filter()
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

  // Derived cart totals via reduce()
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const isCouponEligible =
    Boolean(appliedCoupon) &&
    cartItems.length > 0 &&
    subtotal >= (appliedCoupon.minSubtotal ?? 0);
  const activeCoupon = isCouponEligible ? appliedCoupon : null;

  let discount = 0;
  if (activeCoupon) {
    if (activeCoupon.type === 'percent') {
      discount = Number(((subtotal * activeCoupon.value) / 100).toFixed(2));
    } else if (activeCoupon.type === 'fixed') {
      discount = Math.min(subtotal, activeCoupon.value);
    }
  }

  const deliveryFee =
    cartItems.length === 0
      ? 0
      : activeCoupon?.type === 'delivery'
        ? 0
        : DELIVERY_FEE;

  const grandTotal = Math.max(0, Number((subtotal - discount + deliveryFee).toFixed(2)));

  // Derived orders & selectedOrder
  const filteredOrders = orders.filter((order) =>
    orderStatusFilter === 'All' ? true : order.status === orderStatusFilter
  );

  const selectedOrder =
    orders.find((order) => order.id === selectedOrderId) ||
    filteredOrders[0] ||
    orders[0] ||
    null;

  // Cart handlers (immutable state updates)
  const handleAddToCart = (food) => {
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

    setFormErrors((prev) => {
      if (!prev.cart) return prev;
      const next = { ...prev };
      delete next.cart;
      return next;
    });

    setToastMessage(`Added "${food.name}" to cart`);
  };

  const handleIncreaseQuantity = (foodId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === foodId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecreaseQuantity = (foodId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === foodId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (foodId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== foodId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };

  // Favorites & Ratings
  const handleToggleFavorite = (foodId) => {
    setFavorites((prev) =>
      prev.includes(foodId)
        ? prev.filter((id) => id !== foodId)
        : [...prev, foodId]
    );
  };

  const handleRateFood = (foodId, rating) => {
    setUserRatings((prev) => ({ ...prev, [foodId]: rating }));
    setToastMessage(`Rated ${rating} star${rating > 1 ? 's' : ''}`);
  };

  // Coupons
  const handleApplyCoupon = () => {
    const normalized = couponCode.trim().toUpperCase();
    if (!normalized) {
      setCouponError('Please enter a coupon code.');
      return;
    }

    const found = COUPONS[normalized];
    if (!found) {
      setCouponError('Invalid coupon. Try SAVE10, FREEDEL, or FOOD2.');
      return;
    }

    if (found.minSubtotal && subtotal < found.minSubtotal) {
      setCouponError(
        `Coupon ${found.code} requires a minimum subtotal of $${found.minSubtotal.toFixed(2)}.`
      );
      return;
    }

    setAppliedCoupon(found);
    setCouponError('');
    setCouponCode('');
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  // Controlled checkout form handlers
  const handleCustomerFieldChange = (field, value) => {
    setCustomerInfo((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateCheckout = () => {
    const errors = {};

    if (cartItems.length === 0) {
      errors.cart = 'Your cart is empty. Add food items before checking out.';
    }

    const trimmedName = customerInfo.name.trim();
    if (!trimmedName) {
      errors.name = 'Customer name is required.';
    } else if (trimmedName.length < 2) {
      errors.name = 'Please enter at least 2 characters.';
    }

    const cleanPhone = customerInfo.phone.replace(/[\s()-]/g, '');
    const phoneRegex = /^(\+855|0)[1-9]\d{7,8}$|^\+?\d{8,13}$/;
    if (!cleanPhone) {
      errors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(cleanPhone)) {
      errors.phone =
        'Enter a valid phone number (e.g., 012 345 678 or +855 12 345 678).';
    }

    const trimmedAddress = customerInfo.address.trim();
    if (!trimmedAddress) {
      errors.address = 'Delivery address is required.';
    } else if (trimmedAddress.length < 5) {
      errors.address = 'Please enter a more detailed delivery address.';
    }

    return errors;
  };

  const handleCheckoutSubmit = () => {
    const errors = validateCheckout();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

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
      items: cartItems.map((item) => ({ ...item })),
      totalQuantity,
      subtotal,
      discount,
      couponCode: activeCoupon?.code ?? null,
      deliveryFee,
      grandTotal,
    };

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

  // Admin Demo status update
  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
    setToastMessage(`Order status updated to ${nextStatus}`);
  };

  // Export Order History as CSV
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
