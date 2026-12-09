import { Minus, Plus, Trash2 } from 'lucide-react';

// Inline SVG fallback thumbnail used if a cart item's food image fails to load.
const FALLBACK_THUMB =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' fill='%23f3e8df'/%3E%3Ctext x='50%25' y='52%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='28'%3E🍽️%3C/text%3E%3C/svg%3E";

// Single row inside ShoppingCart with quantity +/- controls, line subtotal, and Remove action.
function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  // Replace broken thumbnails with the fallback SVG and clear onError to avoid loops.
  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = FALLBACK_THUMB;
  };

  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.name}
        className="cart-item-img"
        onError={handleImageError}
      />

      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-unit">${item.price.toFixed(2)} each</p>
      </div>

      <div className="cart-item-controls">
        {/* Decrementing from 1 removes the item automatically via App.jsx. */}
        <div className="qty-stepper" aria-label={`Quantity for ${item.name}`}>
          <button
            type="button"
            className="qty-btn"
            onClick={() => onDecrease(item.id)}
            aria-label={`Decrease quantity of ${item.name}`}
          >
            <Minus size={14} aria-hidden="true" />
          </button>
          <span className="qty-value">{item.quantity}</span>
          <button
            type="button"
            className="qty-btn"
            onClick={() => onIncrease(item.id)}
            aria-label={`Increase quantity of ${item.name}`}
          >
            <Plus size={14} aria-hidden="true" />
          </button>
        </div>

        {/* Display live line total (unit price * quantity). */}
        <div className="cart-item-subtotal">
          ${(item.price * item.quantity).toFixed(2)}
        </div>

        <button
          type="button"
          className="remove-btn"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name} from cart`}
          title="Remove item"
        >
          <Trash2 size={15} aria-hidden="true" />
          <span>Remove</span>
        </button>
      </div>
    </div>
  );
}

export default CartItem;
