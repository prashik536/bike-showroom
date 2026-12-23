import React, { useEffect, useState } from 'react';

const EMPTY_FORM = {
  name: '',
  category: 'Cruiser',
  engineCc: 1250,
  horsepower: 100,
  torqueNm: 110,
  price: 1850000,
  color: 'Black Smoke',
  stockQuantity: 2,
  modelYear: 2026,
  featured: false,
  imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80',
  description: '',
};

export default function InventoryFormModal({ initialBike, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialBike) {
      setForm({
        name: initialBike.name || '',
        category: initialBike.category || 'Cruiser',
        engineCc: initialBike.engineCc ?? 1250,
        horsepower: initialBike.horsepower ?? 100,
        torqueNm: initialBike.torqueNm ?? 110,
        price: initialBike.price ?? 1850000,
        color: initialBike.color || '',
        stockQuantity: initialBike.stockQuantity ?? 1,
        modelYear: initialBike.modelYear ?? 2026,
        featured: Boolean(initialBike.featured),
        imageUrl: initialBike.imageUrl || '',
        description: initialBike.description || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initialBike]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await onSave({
        ...form,
        engineCc: Number(form.engineCc),
        horsepower: Number(form.horsepower),
        torqueNm: Number(form.torqueNm),
        price: Number(form.price),
        stockQuantity: Number(form.stockQuantity),
        modelYear: Number(form.modelYear),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save motorcycle');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{initialBike ? 'Edit Motorcycle' : 'Add Showroom Model'}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {error && <div className="status-banner error" style={{ marginBottom: 14 }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Model Name</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Indian Scout Rogue" />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="Cruiser">Cruiser</option>
                <option value="Bagger">Bagger</option>
                <option value="Touring">Touring</option>
                <option value="Sport">Sport</option>
              </select>
            </div>

            <div className="form-group">
              <label>Engine (cc)</label>
              <input type="number" name="engineCc" min="100" value={form.engineCc} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Horsepower (HP)</label>
              <input type="number" name="horsepower" min="1" value={form.horsepower} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Torque (Nm)</label>
              <input type="number" name="torqueNm" min="1" value={form.torqueNm} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Ex-Showroom Price (INR)</label>
              <input type="number" name="price" min="1" step="1000" value={form.price} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Color Finish</label>
              <input name="color" value={form.color} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Stock Quantity</label>
              <input type="number" name="stockQuantity" min="0" value={form.stockQuantity} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Model Year</label>
              <input type="number" name="modelYear" min="2000" max="2030" value={form.modelYear} onChange={handleChange} required />
            </div>

            <div className="form-group" style={{ justifyContent: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginTop: 18 }}>
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  style={{ width: 'auto' }}
                />
                Featured Flagship Model
              </label>
            </div>

            <div className="form-group full">
              <label>Image URL</label>
              <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="https://..." />
            </div>

            <div className="form-group full">
              <label>Description</label>
              <textarea rows="3" name="description" value={form.description} onChange={handleChange} />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : initialBike ? 'Update Model' : 'Add to Showroom'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
