import {
  Download,
  Package,
  ShieldCheck,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react';
import { ORDER_STATUSES } from '../data/foods';

// Order history sidebar with status filter chips, Admin Demo toggle, CSV export, and Clear History action.
function OrderList({
  orders,
  allOrdersCount,
  selectedOrderId,
  statusFilter,
  isAdminMode,
  onSelectOrder,
  onStatusFilterChange,
  onToggleAdminMode,
  onExportCSV,
  onClearHistory,
  onBrowseMenu,
}) {
  return (
    <section className="panel order-list-panel" aria-label="Order history">
      <div className="panel-header order-list-header">
        <div>
          <h2>Order History</h2>
          <p className="panel-subtitle">
            {allOrdersCount} total {allOrdersCount === 1 ? 'order' : 'orders'}
          </p>
        </div>

        {/* Controls for enabling Admin Demo status updates and exporting order history to CSV. */}
        <div className="order-header-actions">
          <label className="admin-toggle">
            <input
              type="checkbox"
              checked={isAdminMode}
              onChange={onToggleAdminMode}
            />
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Admin Demo</span>
          </label>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onExportCSV}
            disabled={allOrdersCount === 0}
          >
            <Download size={14} aria-hidden="true" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onClearHistory}
            disabled={allOrdersCount === 0}
          >
            <Trash2 size={14} aria-hidden="true" />
            <span>Clear History</span>
          </button>
        </div>
      </div>

      {/* Render status filter chips once at least one order exists. */}
      {allOrdersCount > 0 && (
        <div className="order-filter-bar" role="group" aria-label="Filter orders by status">
          {['All', ...ORDER_STATUSES].map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-chip ${statusFilter === status ? 'active' : ''}`}
              onClick={() => onStatusFilterChange(status)}
            >
              {status}
            </button>
          ))}
        </div>
      )}

      {/* Handle three states: no orders yet, no matches for current filter, or selectable order cards. */}
      {allOrdersCount === 0 ? (
        <div className="empty-state empty-state-compact">
          <div className="empty-state-icon" aria-hidden="true">
            <Package size={38} strokeWidth={1.6} />
          </div>
          <h3>No orders placed yet</h3>
          <p>Your completed orders and live tracking status will appear here.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onBrowseMenu}
          >
            <UtensilsCrossed size={16} aria-hidden="true" />
            <span>Order Food Now</span>
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state empty-state-compact">
          <h3>No {statusFilter} orders</h3>
          <p>Switch the status filter to view other orders.</p>
        </div>
      ) : (
        <div className="order-cards-list">
          {orders.map((order) => (
            <button
              key={order.id}
              type="button"
              className={`order-summary-card ${
                selectedOrderId === order.id ? 'selected' : ''
              }`}
              onClick={() => onSelectOrder(order.id)}
            >
              <div className="order-card-top">
                <strong className="order-number">{order.orderNumber}</strong>
                <span
                  className={`badge badge-status-${order.status.toLowerCase()}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="order-card-meta">
                <span>{order.customer.name}</span>
                <span>•</span>
                <span>
                  {order.totalQuantity}{' '}
                  {order.totalQuantity === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="order-card-bottom">
                <span className="order-date">
                  {new Date(order.createdAt).toLocaleString()}
                </span>
                <strong className="order-total">
                  ${order.grandTotal.toFixed(2)}
                </strong>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default OrderList;
