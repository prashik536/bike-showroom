import React, { useEffect, useState } from 'react';

export default function TestRideModal({ motorcycles, selectedBike, onClose, onSubmit }) {
  const [form, setForm] = useState({
    motorcycleId: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    preferredDate: '',
    preferredTime: '11:00 AM',
    showroomLocation: 'Mumbai Flagship Showroom',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const defaultId = selectedBike?.id || motorcycles[0]?.id || '';
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    setForm((prev) => ({
      ...prev,
      motorcycleId: defaultId,
      preferredDate: prev.preferredDate || tomorrow,
    }));
  }, [selectedBike, motorcycles]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        ...form,
        motorcycleId: Number(form.motorcycleId),
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Could not schedule test ride');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Book a Test Ride</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {error && <div className="status-banner error" style={{ marginBottom: 14 }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full">
              <label>Select Motorcycle</label>
              <select name="motorcycleId" value={form.motorcycleId} onChange={handleChange} required>
                {motorcycles.map((bike) => (
                  <option key={bike.id} value={bike.id}>
                    {bike.name} ({bike.engineCc} cc — {bike.color})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Full Name</label>
              <input name="customerName" value={form.customerName} onChange={handleChange} required placeholder="Aarav Sharma" />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" name="customerEmail" value={form.customerEmail} onChange={handleChange} required placeholder="aarav@example.com" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input name="customerPhone" value={form.customerPhone} onChange={handleChange} required placeholder="+91 98765 43210" />
            </div>

            <div className="form-group">
              <label>Showroom Location</label>
              <select name="showroomLocation" value={form.showroomLocation} onChange={handleChange}>
                <option value="Mumbai Flagship Showroom">Mumbai Flagship Showroom</option>
                <option value="Bengaluru Indiranagar Showroom">Bengaluru Indiranagar Showroom</option>
                <option value="New Delhi Connaught Showroom">New Delhi Connaught Showroom</option>
                <option value="Pune Koregaon Park Showroom">Pune Koregaon Park Showroom</option>
              </select>
            </div>

            <div className="form-group">
              <label>Preferred Date</label>
              <input type="date" name="preferredDate" value={form.preferredDate} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Time Slot</label>
              <select name="preferredTime" value={form.preferredTime} onChange={handleChange}>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:30 PM">04:30 PM</option>
              </select>
            </div>

            <div className="form-group full">
              <label>Riding Experience / Notes (Optional)</label>
              <textarea rows="2" name="notes" value={form.notes} onChange={handleChange} placeholder="Valid motorcycle license required at showroom." />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting || !form.motorcycleId}>
              {submitting ? 'Booking...' : 'Confirm Test Ride'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
