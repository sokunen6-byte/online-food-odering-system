import { Banknote, CheckCircle2, Landmark } from 'lucide-react';

// Controlled checkout form for collecting delivery details and displaying inline validation errors.
function CheckoutForm({
  customerInfo,
  formErrors,
  isCartEmpty,
  grandTotal,
  onChange,
  onSubmit,
}) {
  // Prevent default browser form submission and run custom React validation in App.jsx.
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section className="panel checkout-panel" aria-label="Checkout form">
      <div className="panel-header">
        <div>
          <h2>Checkout Details</h2>
          <p className="panel-subtitle">
            Enter your delivery details to place your order
          </p>
        </div>
      </div>

      {/* Warn the user and disable submission when the shopping cart is empty. */}
      {isCartEmpty && (
        <div className="alert alert-warning" role="status">
          Add at least one item to your cart before checking out.
        </div>
      )}

      {formErrors.cart && (
        <div className="alert alert-error" role="alert">
          {formErrors.cart}
        </div>
      )}

      {/* Use noValidate so our custom React validation renders consistent inline error messages. */}
      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="customer-name" className="form-label">
            Customer Name <span className="required-mark">*</span>
          </label>
          <input
            id="customer-name"
            name="name"
            type="text"
            className={`form-input ${formErrors.name ? 'input-error' : ''}`}
            placeholder="e.g., Sokha Dara"
            value={customerInfo.name}
            onChange={(e) => onChange('name', e.target.value)}
            aria-invalid={Boolean(formErrors.name)}
          />
          {formErrors.name && (
            <p className="field-error" role="alert">
              {formErrors.name}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="customer-phone" className="form-label">
            Phone Number <span className="required-mark">*</span>
          </label>
          <input
            id="customer-phone"
            name="phone"
            type="tel"
            className={`form-input ${formErrors.phone ? 'input-error' : ''}`}
            placeholder="e.g., 012 345 678 or +855 12 345 678"
            value={customerInfo.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            aria-invalid={Boolean(formErrors.phone)}
          />
          {formErrors.phone && (
            <p className="field-error" role="alert">
              {formErrors.phone}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="customer-address" className="form-label">
            Delivery Address <span className="required-mark">*</span>
          </label>
          <textarea
            id="customer-address"
            name="address"
            rows="3"
            className={`form-input form-textarea ${
              formErrors.address ? 'input-error' : ''
            }`}
            placeholder="House number, street, district, city..."
            value={customerInfo.address}
            onChange={(e) => onChange('address', e.target.value)}
            aria-invalid={Boolean(formErrors.address)}
          />
          {formErrors.address && (
            <p className="field-error" role="alert">
              {formErrors.address}
            </p>
          )}
        </div>

        {/* Radio group for selecting Cash on Delivery or Bank Transfer. */}
        <fieldset className="form-group payment-fieldset">
          <legend className="form-label">
            Payment Method <span className="required-mark">*</span>
          </legend>
          <div className="payment-options">
            <label
              className={`payment-option ${
                customerInfo.paymentMethod === 'Cash on Delivery' ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="Cash on Delivery"
                checked={customerInfo.paymentMethod === 'Cash on Delivery'}
                onChange={(e) => onChange('paymentMethod', e.target.value)}
              />
              <span>
                <strong className="inline-icon-label">
                  <Banknote size={15} aria-hidden="true" />
                  <span>Cash on Delivery</span>
                </strong>
                <small>Pay with cash when food arrives</small>
              </span>
            </label>

            <label
              className={`payment-option ${
                customerInfo.paymentMethod === 'Bank Transfer' ? 'selected' : ''
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="Bank Transfer"
                checked={customerInfo.paymentMethod === 'Bank Transfer'}
                onChange={(e) => onChange('paymentMethod', e.target.value)}
              />
              <span>
                <strong className="inline-icon-label">
                  <Landmark size={15} aria-hidden="true" />
                  <span>Bank Transfer</span>
                </strong>
                <small>ABA / KHQR instant transfer</small>
              </span>
            </label>
          </div>
        </fieldset>

        <div className="form-group">
          <label htmlFor="order-note" className="form-label">
            Order Note <span className="optional-mark">(Optional)</span>
          </label>
          <textarea
            id="order-note"
            name="note"
            rows="2"
            className="form-input form-textarea"
            placeholder="Less spicy, no onions, call on arrival..."
            value={customerInfo.note}
            onChange={(e) => onChange('note', e.target.value)}
          />
        </div>

        {/* Disable Place Order while the cart is empty to prevent blank orders. */}
        <button
          type="submit"
          className="btn btn-primary btn-block checkout-submit-btn"
          disabled={isCartEmpty}
        >
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>
            Place Order {isCartEmpty ? '' : `• $${grandTotal.toFixed(2)}`}
          </span>
        </button>
      </form>
    </section>
  );
}

export default CheckoutForm;
