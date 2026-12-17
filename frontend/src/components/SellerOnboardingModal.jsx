import { useState } from 'react';

const CITY_COORDS = {
  Bengaluru: { latitude: '12.971599', longitude: '77.594566' },
  Mumbai: { latitude: '19.075984', longitude: '72.877656' },
  Pune: { latitude: '18.520430', longitude: '73.856744' },
  'Delhi NCR': { latitude: '28.613939', longitude: '77.209021' },
  Hyderabad: { latitude: '17.385044', longitude: '78.486671' },
};

const INITIAL_FORM = {
  store_name: '',
  city: 'Bengaluru',
  address: '',
  phone_number: '',
  email: '',
  username: '',
  password: '',
};

export function SellerOnboardingModal({ isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    const coords = CITY_COORDS[form.city] || CITY_COORDS.Bengaluru;

    try {
      const response = await fetch('/api/accounts/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          role: 'SELLER',
          latitude: coords.latitude,
          longitude: coords.longitude,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const firstError = Object.entries(data)
          .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(', ') : msgs}`)
          .join(' | ');
        throw new Error(firstError || 'Could not register seller store.');
      }

      setForm(INITIAL_FORM);
      onSuccess(data);
    } catch (err) {
      setErrorMsg(
        err.message === 'Failed to fetch'
          ? 'Unable to reach backend. Make sure Django is running on port 8000.'
          : err.message
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Become a Seller"
    >
      <div className="seller-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>
        <span className="section-kicker">Seller Onboarding</span>
        <h2>Start Your Neighbourhood Nursery</h2>
        <p className="seller-modal-copy">
          Create your verified <strong>Seller Profile</strong> to list plants, manage stock,
          and connect with buyers nearby.
        </p>

        <form className="seller-form" onSubmit={handleSubmit}>
          <div className="form-row-2">
            <label className="form-field">
              <span>Store Name</span>
              <input
                type="text"
                name="store_name"
                placeholder="e.g. Maya's Balcony Greens"
                value={form.store_name}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-field">
              <span>City</span>
              <select name="city" value={form.city} onChange={handleChange}>
                {Object.keys(CITY_COORDS).map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="form-field">
            <span>Pickup Address</span>
            <input
              type="text"
              name="address"
              placeholder="Street, neighbourhood, landmark"
              value={form.address}
              onChange={handleChange}
              required
            />
          </label>

          <div className="form-row-2">
            <label className="form-field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>
            <label className="form-field">
              <span>Username</span>
              <input
                type="text"
                name="username"
                placeholder="mayagreens"
                value={form.username}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <div className="form-row-2">
            <label className="form-field">
              <span>Phone Number</span>
              <input
                type="tel"
                name="phone_number"
                placeholder="+91 98765 43210"
                value={form.phone_number}
                onChange={handleChange}
              />
            </label>
            <label className="form-field">
              <span>Password (min 8 chars)</span>
              <input
                type="password"
                name="password"
                minLength={8}
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          {errorMsg && <p className="form-error">{errorMsg}</p>}

          <button type="submit" className="btn-primary full-width" disabled={submitting}>
            {submitting ? 'Creating Seller Store...' : 'Got it — Register My Store'}
          </button>
        </form>
      </div>
    </div>
  );
}
