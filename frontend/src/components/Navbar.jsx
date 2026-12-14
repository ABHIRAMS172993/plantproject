import { CITIES } from '../data/mockPlants';

export function Navbar({
  searchQuery,
  onSearchChange,
  selectedCity,
  onCityChange,
  cartCount,
  onOpenCart,
  onOpenSellerInfo,
}) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="22" height="22">
              <path
                d="M16 28V14M16 14C16 8 22 4 27 5C27 11 22 16 16 14ZM16 18C16 12 10 8 5 9C5 15 10 20 16 18Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-text">
            Plant <strong>Neighbour</strong>
          </span>
        </a>

        <div className="nav-search-wrap">
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            className="nav-search"
            placeholder="Search Monstera, Tulsi, succulents..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search plants"
          />
          <select
            className="nav-city-select"
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            aria-label="Filter by city"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <nav className="nav-actions">
          <a href="#marketplace" className="nav-link">
            Browse
          </a>
          <a href="#growers" className="nav-link">
            Growers
          </a>
          <button
            type="button"
            className="btn-ghost"
            onClick={onOpenSellerInfo}
          >
            Become a Seller
          </button>
          <button
            type="button"
            className="cart-btn"
            onClick={onOpenCart}
            aria-label={`Open cart with ${cartCount} items`}
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M6 7h12l-1 13H7L6 7z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            <span>Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </nav>
      </div>
    </header>
  );
}
