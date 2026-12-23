import React from 'react';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80';

export function formatPrice(amount) {
  const num = Number(amount || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export default function MotorcycleCard({ bike, onViewDetails, onBookTestRide }) {
  const inStock = (bike.stockQuantity ?? 0) > 0;

  return (
    <article className="bike-card">
      <div className="bike-image-wrap">
        <img
          src={bike.imageUrl || FALLBACK_IMAGE}
          alt={bike.name}
          className="bike-image"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <div className="badge-row">
          {bike.featured ? (
            <span className="badge badge-featured">Featured {bike.modelYear || 2026}</span>
          ) : (
            <span className="badge">{bike.modelYear || 2026}</span>
          )}
          <span className={`badge ${inStock ? 'badge-stock' : 'badge-out'}`}>
            {inStock ? `${bike.stockQuantity} In Stock` : 'Out of Stock'}
          </span>
        </div>
      </div>

      <div className="bike-body">
        <span className="bike-category">{bike.category}</span>
        <h3 className="bike-title">{bike.name}</h3>
        <p className="bike-desc">{bike.description || 'Iconic American V-Twin craftsmanship.'}</p>

        <div className="spec-row">
          <div className="spec-item">
            <div className="spec-val">{bike.engineCc} cc</div>
            <div className="spec-lbl">Displacement</div>
          </div>
          <div className="spec-item">
            <div className="spec-val">{bike.horsepower} HP</div>
            <div className="spec-lbl">Power</div>
          </div>
          <div className="spec-item">
            <div className="spec-val">{bike.torqueNm} Nm</div>
            <div className="spec-lbl">Torque</div>
          </div>
        </div>

        <div className="bike-footer">
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Ex-Showroom</div>
            <div className="bike-price">{formatPrice(bike.price)}</div>
          </div>
          <div className="bike-actions">
            <button className="btn btn-outline btn-sm" onClick={() => onViewDetails(bike)}>
              Specs
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => onBookTestRide(bike)}>
              Test Ride
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
