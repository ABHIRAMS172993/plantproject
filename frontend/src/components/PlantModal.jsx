import { PlantIllustration } from './PlantIllustration';

export function PlantModal({ plant, onClose, onAddToCart }) {
  if (!plant) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-plant-title">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close plant details"
        >
          ✕
        </button>

        <div className="modal-grid">
          <div className="modal-visual" style={{ backgroundColor: plant.bgTint }}>
            <span className="category-pill">{plant.category}</span>
            <PlantIllustration type={plant.illustration} className="modal-svg" />
          </div>

          <div className="modal-body">
            <div className="modal-header-row">
              <div>
                <h2 id="modal-plant-title">{plant.name}</h2>
                <p className="scientific-name">{plant.scientific_name}</p>
              </div>
              <div className="modal-price">₹{plant.price}</div>
            </div>

            <div className="modal-meta">
              <span className="rating-pill">
                ★ {plant.rating.toFixed(1)} ({plant.review_count} reviews)
              </span>
              <span className="stock-pill">
                {plant.stock_quantity} left in stock
              </span>
            </div>

            <p className="modal-description">{plant.description}</p>

            <div className="seller-box">
              <div className="seller-box-top">
                <strong>{plant.seller.store_name}</strong>
                {plant.seller.is_verified && (
                  <span className="verified-badge">✓ Verified Grower</span>
                )}
              </div>
              <p className="seller-location">
                {plant.seller.city} · {plant.seller.area}
              </p>
              <p className="seller-bio">{plant.seller.bio}</p>
            </div>

            <div className="modal-reviews">
              <h4>Recent Neighbour Reviews</h4>
              {plant.reviews.map((rev) => (
                <div key={rev.id} className="mini-review">
                  <div className="mini-review-head">
                    <strong>{rev.user}</strong>
                    <span>{'★'.repeat(rev.rating)} · {rev.date}</span>
                  </div>
                  <p>{rev.comment}</p>
                </div>
              ))}
            </div>

            <div className="modal-footer-actions">
              <button
                type="button"
                className="btn-primary full-width"
                onClick={() => {
                  onAddToCart(plant);
                  onClose();
                }}
              >
                Add to Cart · ₹{plant.price}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
