import { PlantIllustration } from './PlantIllustration';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Shopping Cart">
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h3>Your Plant Basket</h3>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p className="empty-title">Your basket is empty</p>
            <p className="empty-sub">
              Explore home-grown plants from verified neighbours near you.
            </p>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-thumb" style={{ backgroundColor: item.bgTint }}>
                    <PlantIllustration type={item.illustration} className="cart-svg" />
                  </div>
                  <div className="cart-item-info">
                    <strong>{item.name}</strong>
                    <span className="cart-seller">{item.seller.store_name}</span>
                    <div className="cart-item-controls">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.stock_quantity}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="cart-line-price">
                        ₹{item.price * item.quantity}
                      </span>
                      <button
                        type="button"
                        className="remove-link"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-foot">
              <div className="summary-row">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>
              <p className="pickup-note">
                Local pickup or hyperlocal delivery arranged at checkout.
              </p>
              <button type="button" className="btn-primary full-width" onClick={onCheckout}>
                Proceed to Checkout · ₹{subtotal}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
