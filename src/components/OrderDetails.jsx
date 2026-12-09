import {
  Check,
  ReceiptText,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ORDER_STATUSES } from '../data/foods';

// Ordered progression steps shown in the visual Order Tracking progress bar.
const TRACKING_STEPS = ['Pending', 'Preparing', 'Completed'];

// Detailed view for the selected order including tracking stepper, Admin status controls, and receipt breakdown.
function OrderDetails({ order, isAdminMode, onUpdateStatus }) {
  // Show a placeholder card when no order is selected yet.
  if (!order) {
    return (
      <section className="panel order-details-panel" aria-label="Order details">
        <div className="empty-state empty-state-compact">
          <div className="empty-state-icon" aria-hidden="true">
            <ReceiptText size={38} strokeWidth={1.6} />
          </div>
          <h3>Select an order</h3>
          <p>Choose an order from Order History to inspect items and tracking.</p>
        </div>
      </section>
    );
  }

  // Determine how many steps in the 3-step tracking bar should be marked completed.
  const currentStepIndex = TRACKING_STEPS.indexOf(order.status);

  return (
    <section className="panel order-details-panel" aria-label="Order details">
      <div className="panel-header">
        <div>
          <h2>Order {order.orderNumber}</h2>
          <p className="panel-subtitle">
            Placed on {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <span className={`badge badge-status-${order.status.toLowerCase()}`}>
          {order.status}
        </span>
      </div>

      {/* Order Tracking UI */}
      <div className="tracking-card">
        <h3 className="section-mini-title">Order Tracking</h3>
        {order.status === 'Cancelled' ? (
          <div className="alert alert-error inline-icon-label">
            <XCircle size={17} aria-hidden="true" />
            <span>This order has been cancelled.</span>
          </div>
        ) : (
          <ol className="tracking-steps">
            {TRACKING_STEPS.map((step, index) => {
              const isDone = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              return (
                <li
                  key={step}
                  className={`tracking-step ${isDone ? 'done' : ''} ${
                    isCurrent ? 'current' : ''
                  }`}
                >
                  <span className="step-dot">
                    {isDone ? <Check size={15} aria-hidden="true" /> : index + 1}
                  </span>
                  <span className="step-label">{step}</span>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* Admin Demo Controls */}
      {isAdminMode && (
        <div className="admin-panel">
          <div className="admin-panel-header">
            <strong className="inline-icon-label">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Admin Demo — Update Order Status</span>
            </strong>
            <small>Click a status to update immediately</small>
          </div>
          <div className="admin-status-actions">
            {ORDER_STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                className={`btn btn-sm ${
                  order.status === status ? 'btn-primary' : 'btn-secondary'
                }`}
                onClick={() => onUpdateStatus(order.id, status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Customer Info */}
      <div className="details-section">
        <h3 className="section-mini-title">Customer & Delivery Info</h3>
        <dl className="details-grid">
          <div>
            <dt>Name</dt>
            <dd>{order.customer.name}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{order.customer.phone}</dd>
          </div>
          <div>
            <dt>Payment Method</dt>
            <dd>{order.customer.paymentMethod}</dd>
          </div>
          <div>
            <dt>Delivery Address</dt>
            <dd>{order.customer.address}</dd>
          </div>
          {order.customer.note && (
            <div className="details-span-full">
              <dt>Order Note</dt>
              <dd>{order.customer.note}</dd>
            </div>
          )}
        </dl>
      </div>

      {/* Ordered Items */}
      <div className="details-section">
        <h3 className="section-mini-title">Ordered Items</h3>
        <ul className="order-items-list">
          {order.items.map((item) => (
            <li key={item.id} className="order-item-row">
              <div>
                <strong>{item.name}</strong>
                <span className="order-item-qty">
                  ${item.price.toFixed(2)} × {item.quantity}
                </span>
              </div>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Summary */}
      <div className="price-summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${order.subtotal.toFixed(2)}</span>
        </div>
        {order.discount > 0 && (
          <div className="summary-row summary-discount">
            <span>Discount ({order.couponCode})</span>
            <span>−${order.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="summary-row">
          <span>Delivery Fee</span>
          <span>
            {order.deliveryFee === 0
              ? 'Free ($0.00)'
              : `$${order.deliveryFee.toFixed(2)}`}
          </span>
        </div>
        <div className="summary-row summary-total">
          <span>Grand Total</span>
          <strong>${order.grandTotal.toFixed(2)}</strong>
        </div>
      </div>
    </section>
  );
}

export default OrderDetails;
