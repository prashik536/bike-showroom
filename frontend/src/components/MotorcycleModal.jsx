import React from 'react';
import { formatPrice } from './MotorcycleCard';

export default function MotorcycleModal({ bike, onClose, onBookTestRide }) {
  if (!bike) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="bike-category">{bike.category} • {bike.modelYear || 2026}</span>
            <h2 className="modal-title">{bike.name}</h2>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {bike.imageUrl && (
          <img
            src={bike.imageUrl}
            alt={bike.name}
            style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '10px', marginBottom: '16px' }}
          />
        )}

        <p style={{ color: 'var(--text-muted)', marginBottom: '18px', fontSize: '14px' }}>
          {bike.description}
        </p>

        <div className="spec-row" style={{ marginBottom: '18px' }}>
          <div className="spec-item">
            <div className="spec-val">{bike.engineCc} cc</div>
            <div className="spec-lbl">Engine</div>
          </div>
          <div className="spec-item">
            <div className="spec-val">{bike.horsepower} HP</div>
            <div className="spec-lbl">Horsepower</div>
          </div>
          <div className="spec-item">
            <div className="spec-val">{bike.torqueNm} Nm</div>
            <div className="spec-lbl">Peak Torque</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Color Finish</div>
            <div style={{ fontWeight: 600 }}>{bike.color}</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Showroom Stock</div>
            <div style={{ fontWeight: 600 }}>{bike.stockQuantity} units available</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Ex-Showroom Price</div>
            <div className="bike-price">{formatPrice(bike.price)}</div>
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-outline" onClick={onClose}>Close</button>
          <button
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onBookTestRide(bike);
            }}
          >
            Book Test Ride
          </button>
        </div>
      </div>
    </div>
  );
}
