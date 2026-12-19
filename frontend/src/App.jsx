import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FEATURED_SELLERS,
  PLANTS,
  PLANT_CATEGORIES,
} from './data/mockPlants';
import { Navbar } from './components/Navbar';
import { PlantIllustration } from './components/PlantIllustration';
import { PlantModal } from './components/PlantModal';
import { CartDrawer } from './components/CartDrawer';
import { SellerOnboardingModal } from './components/SellerOnboardingModal';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedSellerId, setSelectedSellerId] = useState(null);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSellerModal, setShowSellerModal] = useState(false);
  const [sellers, setSellers] = useState(FEATURED_SELLERS);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2800);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPlant(null);
        setIsCartOpen(false);
        setShowSellerModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredPlants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PLANTS.filter((plant) => {
      const matchesCategory =
        activeCategory === 'ALL' || plant.category === activeCategory;
      const matchesCity =
        selectedCity === 'All Cities' || plant.seller.city === selectedCity;
      const matchesSeller =
        !selectedSellerId || plant.seller.id === selectedSellerId;
      const matchesQuery =
        !query ||
        plant.name.toLowerCase().includes(query) ||
        plant.scientific_name.toLowerCase().includes(query) ||
        plant.seller.store_name.toLowerCase().includes(query) ||
        plant.seller.city.toLowerCase().includes(query);

      return matchesCategory && matchesCity && matchesSeller && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [searchQuery, selectedCity, activeCategory, sortBy, selectedSellerId]);

  const handleAddToCart = (plant) => {
    const existing = cart.find((item) => item.id === plant.id);
    if (existing && existing.quantity >= plant.stock_quantity) {
      showToast(`Only ${plant.stock_quantity} left in stock for ${plant.name}`);
      return;
    }

    setCart((prev) => {
      const found = prev.find((item) => item.id === plant.id);
      if (found) {
        return prev.map((item) =>
          item.id === plant.id
            ? { ...item, quantity: Math.min(item.quantity + 1, plant.stock_quantity) }
            : item
        );
      }
      return [...prev, { ...plant, quantity: 1 }];
    });
    showToast(`Added ${plant.name} to your basket`);
  };

  const handleUpdateQty = (plantId, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== plantId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === plantId
          ? { ...item, quantity: Math.min(nextQty, item.stock_quantity) }
          : item
      )
    );
  };

  const handleRemoveItem = (plantId) => {
    setCart((prev) => prev.filter((item) => item.id !== plantId));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCart([]);
    showToast('Order preview confirmed! Connect Stripe & Django Orders API to complete.');
  };

  const handleFilterBySeller = (sellerId) => {
    setSelectedSellerId(sellerId);
    setActiveCategory('ALL');
    setSelectedCity('All Cities');
    document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeSeller = sellers.find((s) => s.id === selectedSellerId);

  const handleSellerRegistered = (createdUser) => {
    setShowSellerModal(false);
    const profile = createdUser?.seller_profile;
    if (profile) {
      setSellers((prev) => [
        {
          id: profile.id,
          store_name: profile.store_name,
          city: profile.city,
          area: profile.address,
          bio: profile.bio || 'New neighbourhood plant grower on Plant Neighbour.',
          is_verified: profile.is_verified,
          rating: 5.0,
          plant_count: 0,
          accent: '#D8F3DC',
        },
        ...prev,
      ]);
      showToast(`Welcome, ${profile.store_name}! Your seller store is now registered.`);
    } else {
      showToast('Seller account registered successfully!');
    }
  };
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const spotlightPlant = PLANTS[0];

  return (
    <div id="top" className="app-shell">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSellerInfo={() => setShowSellerModal(true)}
      />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>
              Bring home plants grown by your <em>neighbours</em>.
            </h1>
            <p className="hero-subtitle">
              Discover healthy, home-acclimated indoor plants, succulents, flowering perennials,
              and kitchen herbs from verified balcony nurseries and local growers in your city.
            </p>

            <div className="hero-actions">
              <a href="#marketplace" className="btn-primary">
                Explore Local Plants
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowSellerModal(true)}
              >
                Sell Your Cuttings
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <strong>1,200+</strong>
                <span>Home-grown plants</span>
              </div>
              <div className="stat-divider" aria-hidden="true" />
              <div className="stat-item">
                <strong>340+</strong>
                <span>Verified local growers</span>
              </div>
              <div className="stat-divider" aria-hidden="true" />
              <div className="stat-item">
                <strong>4.9 ★</strong>
                <span>Neighbour rating</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="spotlight-card">
              <div className="spotlight-badge-row">
                <span className="pill-sage">Neighbour Spotlight</span>
                <span className="pill-verified">✓ {spotlightPlant.seller.city}</span>
              </div>
              <div className="spotlight-art" style={{ backgroundColor: spotlightPlant.bgTint }}>
                <PlantIllustration type={spotlightPlant.illustration} className="hero-plant-svg" />
              </div>
              <div className="spotlight-info">
                <div>
                  <h3>{spotlightPlant.name}</h3>
                  <p className="scientific-name">{spotlightPlant.scientific_name}</p>
                  <p className="spotlight-seller">
                    Grown by {spotlightPlant.seller.store_name}
                  </p>
                </div>
                <div className="spotlight-price-col">
                  <span className="price-tag">₹{spotlightPlant.price}</span>
                  <button
                    type="button"
                    className="btn-small"
                    onClick={() => setSelectedPlant(spotlightPlant)}
                  >
                    Quick View
                  </button>
                </div>
              </div>
            </div>


          </div>
        </div>
      </section>

      {/* Marketplace Section */}
      <section id="marketplace" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Fresh from nearby balconies</span>
              <h2>Browse Neighbourhood Plants</h2>
            </div>

            <div className="sort-wrap">
              <label htmlFor="sort-select" className="sort-label">
                Sort by
              </label>
              <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="category-bar" role="tablist" aria-label="Plant categories">
            {PLANT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`category-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {activeSeller && (
            <div className="active-filter-banner">
              <span>
                Showing plants from <strong>{activeSeller.store_name}</strong> ({activeSeller.city})
              </span>
              <button
                type="button"
                className="clear-filter-btn"
                onClick={() => setSelectedSellerId(null)}
              >
                Clear grower filter ✕
              </button>
            </div>
          )}

          {filteredPlants.length === 0 ? (
            <div className="empty-state">
              <h3>
                {activeSeller
                  ? `${activeSeller.store_name} hasn't listed any plants yet`
                  : 'No plants matched your filters'}
              </h3>
              <p>
                {activeSeller
                  ? 'Check back soon or explore plants from other neighbourhood growers.'
                  : 'Try clearing your search query or switching back to All Cities & All Plants.'}
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCity('All Cities');
                  setActiveCategory('ALL');
                  setSelectedSellerId(null);
                }}
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="plant-grid">
              {filteredPlants.map((plant) => (
                <article key={plant.id} className="plant-card">
                  <button
                    type="button"
                    className="plant-card-media"
                    style={{ backgroundColor: plant.bgTint }}
                    onClick={() => setSelectedPlant(plant)}
                    aria-label={`View details for ${plant.name}`}
                  >
                    <span className="card-category">{plant.category}</span>
                    <span className="card-stock">{plant.stock_quantity} left</span>
                    <PlantIllustration type={plant.illustration} className="card-svg" />
                  </button>

                  <div className="plant-card-body">
                    <div className="card-title-row">
                      <button
                        type="button"
                        className="card-title-btn"
                        onClick={() => setSelectedPlant(plant)}
                      >
                        <h3>{plant.name}</h3>
                      </button>
                      <span className="card-rating">★ {plant.rating.toFixed(1)}</span>
                    </div>
                    <p className="scientific-name">{plant.scientific_name}</p>

                    <div className="card-seller-row">
                      <span className="seller-name">
                        {plant.seller.is_verified && <span className="dot-verified" title="Verified Grower">✓</span>}
                        {plant.seller.store_name}
                      </span>
                      <span className="seller-city">{plant.seller.city}</span>
                    </div>

                    <div className="card-footer">
                      <div className="card-price">₹{plant.price}</div>
                      <div className="card-actions">
                        <button
                          type="button"
                          className="btn-outline"
                          onClick={() => setSelectedPlant(plant)}
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          className="btn-add"
                          onClick={() => handleAddToCart(plant)}
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Growers Section */}
      <section id="growers" className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-kicker">Verified neighbourhood sellers</span>
              <h2>Meet Your Local Plant Growers</h2>
            </div>
          </div>

          <div className="grower-grid">
            {sellers.map((seller) => (
              <div key={seller.id} className="grower-card">
                <div className="grower-top">
                  <div className="grower-avatar" style={{ backgroundColor: seller.accent }}>
                    {seller.store_name.charAt(0)}
                  </div>
                  <div>
                    <div className="grower-name-row">
                      <h3>{seller.store_name}</h3>
                      {seller.is_verified && <span className="verified-mini">✓</span>}
                    </div>
                    <p className="grower-area">{seller.city} · {seller.area}</p>
                  </div>
                </div>
                <p className="grower-bio">{seller.bio}</p>
                <div className="grower-foot">
                  <span>★ {seller.rating.toFixed(1)} · {seller.plant_count} plants</span>
                  <button
                    type="button"
                    className="text-link-btn"
                    onClick={() => handleFilterBySeller(seller.id)}
                  >
                    View plants →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-kicker">Simple &amp; Sustainable</span>
            <h2>How Plant Neighbour Works</h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-num">01</span>
              <h3>Discover Nearby</h3>
              <p>
                Filter by category and city to find thriving indoor, outdoor, or medicinal
                plants propagated right in your neighbourhood.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">02</span>
              <h3>Buy With Confidence</h3>
              <p>
                Every seller has a verified store profile, transparent stock counts, and
                real reviews from neighbours who bought from them.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">03</span>
              <h3>Pick Up &amp; Grow</h3>
              <p>
                Skip long-distance shipping boxes. Pick up locally or get gentle doorstep
                delivery, along with care tips from the grower.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seller CTA Banner */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="eyebrow-light">For Home Gardeners &amp; Nurseries</span>
              <h2>Got thriving cuttings or a terrace garden?</h2>
              <p>
                Open your verified Seller Profile in minutes, list your plants with stock
                tracking, and share your greenery with neighbours nearby.
              </p>
            </div>
            <button
              type="button"
              className="btn-cream"
              onClick={() => setShowSellerModal(true)}
            >
              Open Your Plant Store
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="brand footer-brand">
              <span className="brand-text">
                Plant <strong>Neighbour</strong>
              </span>
            </div>
            <p className="footer-tagline">
              Hyperlocal marketplace connecting home growers with plant lovers nearby.
            </p>
          </div>
          <div className="footer-links">
            <a href="#marketplace">Browse Plants</a>
            <a href="#growers">Local Growers</a>
            <button type="button" onClick={() => setShowSellerModal(true)}>
              Become a Seller
            </button>
          </div>
        </div>
      </footer>

      <PlantModal
        plant={selectedPlant}
        onClose={() => setSelectedPlant(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <SellerOnboardingModal
        isOpen={showSellerModal}
        onClose={() => setShowSellerModal(false)}
        onSuccess={handleSellerRegistered}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
