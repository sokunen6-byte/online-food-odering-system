import {
  ShoppingCart as ShoppingCartIcon,
  Tag,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react';
import CartItem from './CartItem';

// Shopping cart panel showing selected items, discount coupon box, empty state, and live price summary.
function ShoppingCart({
  cartItems,
  totalQuantity,
  subtotal,
  discount,
  deliveryFee,
  grandTotal,
  couponCode,
  appliedCoupon,
  isCouponEligible,
  couponError,
  onIncrease,
  onDecrease,
  onRemove,
  onClearCart,
  onCouponCodeChange,
  onApplyCoupon,
  onRemoveCoupon,
  onBrowseMenu,
}) {
  // Prevent full page reload when pressing Enter or clicking Apply, then delegate validation to App.jsx.
  const handleCouponSubmit = (event) => {
    event.preventDefault();
    onApplyCoupon();
  };

  return (
    <section className="panel cart-panel" aria-label="Shopping cart">
      <div className="panel-header">
        <div>
          <h2>Shopping Cart</h2>
          <p className="panel-subtitle">
            {totalQuantity} {totalQuantity === 1 ? 'item' : 'items'} selected
          </p>
        </div>
        {cartItems.length > 0 && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClearCart}
          >
            <Trash2 size={14} aria-hidden="true" />
            <span>Clear Cart</span>
          </button>
        )}
      </div>

      {/* Show an empty-cart prompt with a shortcut back to Menu when no items are selected. */}
      {cartItems.length === 0 ? (
        <div className="empty-state empty-state-compact">
          <div className="empty-state-icon" aria-hidden="true">
            <ShoppingCartIcon size={38} strokeWidth={1.6} />
          </div>
          <h3>Your cart is empty</h3>
          <p>Add delicious dishes from the menu to start your order.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onBrowseMenu}
          >
            <UtensilsCrossed size={16} aria-hidden="true" />
            <span>Browse Menu</span>
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </div>

          {/* Controlled discount coupon form supporting SAVE10, FREEDEL, and FOOD2. */}
          <div className="coupon-box">
            <form className="coupon-form" onSubmit={handleCouponSubmit}>
              <label htmlFor="coupon-input" className="sr-only">
                Discount coupon code
              </label>
              <input
                id="coupon-input"
                type="text"
                className="form-input"
                placeholder="Coupon code (SAVE10, FREEDEL, FOOD2)"
                value={couponCode}
                onChange={(e) => onCouponCodeChange(e.target.value)}
              />
              <button type="submit" className="btn btn-secondary">
                <Tag size={15} aria-hidden="true" />
                <span>Apply</span>
              </button>
            </form>

            {/* Show inline validation error when a coupon is empty, unknown, or below minSubtotal. */}
            {couponError && (
              <p className="field-error" role="alert">
                {couponError}
              </p>
            )}

            {/* Show green applied banner, or amber paused banner if subtotal drops below minSubtotal. */}
            {appliedCoupon && (
              <div
                className={`coupon-applied ${
                  isCouponEligible ? '' : 'coupon-pending'
                }`}
              >
                <span>
                  {isCouponEligible ? (
                    <>
                      Coupon <strong>{appliedCoupon.code}</strong> applied (
                      {appliedCoupon.label})
                    </>
                  ) : (
                    <>
                      Coupon <strong>{appliedCoupon.code}</strong> paused — add{' '}
                      <strong>
                        ${((appliedCoupon.minSubtotal ?? 0) - subtotal).toFixed(2)}
                      </strong>{' '}
                      more (min ${(appliedCoupon.minSubtotal ?? 0).toFixed(2)})
                    </>
                  )}
                </span>
                <button
                  type="button"
                  className="coupon-remove-btn"
                  onClick={onRemoveCoupon}
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* Live totals derived in App.jsx from cartItems and the active coupon. */}
          <div className="price-summary">
            <div className="summary-row">
              <span>Total Quantity</span>
              <strong>{totalQuantity}</strong>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row summary-discount">
                <span>Discount ({appliedCoupon?.code})</span>
                <span>−${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>
                {deliveryFee === 0 ? 'Free ($0.00)' : `$${deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="summary-row summary-total">
              <span>Grand Total</span>
              <strong>${grandTotal.toFixed(2)}</strong>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default ShoppingCart;
