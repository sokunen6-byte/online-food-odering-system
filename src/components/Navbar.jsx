import {
  ClipboardList,
  Moon,
  ShoppingCart,
  Sun,
  UtensilsCrossed,
} from 'lucide-react';
import brandLogo from '../assets/logo.jpg';

function Navbar({
  activeTab,
  onTabChange,
  cartCount,
  orderCount,
  theme,
  onToggleTheme,
}) {
  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Primary navigation">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => onTabChange('menu')}
        >
          <span className="brand-icon">
            <img src={brandLogo} alt="QuickBite EN logo" className="brand-logo" />
          </span>
          <span className="brand-text">
            <strong>QuickBite</strong>
            <small>Online Food Order</small>
          </span>
        </button>

        <div className="navbar-links" role="tablist" aria-label="App sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'menu'}
            className={`nav-link ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => onTabChange('menu')}
          >
            <UtensilsCrossed size={16} aria-hidden="true" />
            <span>Menu</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cart'}
            className={`nav-link ${activeTab === 'cart' ? 'active' : ''}`}
            onClick={() => onTabChange('cart')}
          >
            <ShoppingCart size={16} aria-hidden="true" />
            <span>Cart</span>
            <span className="nav-badge" aria-label={`${cartCount} items in cart`}>
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orders'}
            className={`nav-link ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => onTabChange('orders')}
          >
            <ClipboardList size={16} aria-hidden="true" />
            <span>Orders</span>
            {orderCount > 0 && (
              <span className="nav-badge nav-badge-muted">{orderCount}</span>
            )}
          </button>
        </div>

        <div className="navbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon size={16} aria-hidden="true" />
            ) : (
              <Sun size={16} aria-hidden="true" />
            )}
            <span className="theme-label">
              {theme === 'light' ? 'Dark' : 'Light'}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
