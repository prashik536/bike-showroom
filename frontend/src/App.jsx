import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from './api';
import Navbar from './components/Navbar';
import MotorcycleCard, { formatPrice } from './components/MotorcycleCard';
import MotorcycleModal from './components/MotorcycleModal';
import InventoryFormModal from './components/InventoryFormModal';
import TestRideModal from './components/TestRideModal';

const CATEGORIES = ['All', 'Cruiser', 'Bagger', 'Touring', 'Sport'];

export default function App() {
  const [activeTab, setActiveTab] = useState('showroom');
  const [motorcycles, setMotorcycles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [health, setHealth] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState(null);

  const [detailBike, setDetailBike] = useState(null);
  const [testRideBike, setTestRideBike] = useState(null);
  const [showTestRideModal, setShowTestRideModal] = useState(false);
  const [editingBike, setEditingBike] = useState(null);
  const [showInventoryModal, setShowInventoryModal] = useState(false);

  const [inquiryForm, setInquiryForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    subject: '',
    message: '',
  });
  const [inquirySubmitting, setInquirySubmitting] = useState(false);

  const showToast = (type, text) => {
    setBanner({ type, text });
    setTimeout(() => setBanner(null), 5000);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [bikesData, bookingsData, inquiriesData, healthData] = await Promise.all([
        api.getMotorcycles(),
        api.getTestRides(),
        api.getInquiries(),
        api.getHealth().catch(() => null),
      ]);
      setMotorcycles(bikesData || []);
      setBookings(bookingsData || []);
      setInquiries(inquiriesData || []);
      setHealth(healthData);
    } catch (err) {
      showToast('error', `Backend connection error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const filteredMotorcycles = useMemo(() => {
    return motorcycles.filter((bike) => {
      const matchesCat =
        selectedCategory === 'All' ||
        (bike.category || '').toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (bike.name || '').toLowerCase().includes(q) ||
        (bike.category || '').toLowerCase().includes(q) ||
        (bike.color || '').toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [motorcycles, selectedCategory, searchQuery]);

  const totalStock = useMemo(
    () => motorcycles.reduce((sum, b) => sum + (b.stockQuantity || 0), 0),
    [motorcycles]
  );

  const handleSaveBike = async (payload) => {
    if (editingBike) {
      const updated = await api.updateMotorcycle(editingBike.id, payload);
      setMotorcycles((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
      showToast('success', `${updated.name} updated in showroom.`);
    } else {
      const created = await api.createMotorcycle(payload);
      setMotorcycles((prev) => [...prev, created]);
      showToast('success', `${created.name} added to showroom.`);
    }
  };

  const handleDeleteBike = async (bike) => {
    if (!window.confirm(`Remove ${bike.name} from showroom inventory?`)) return;
    try {
      await api.deleteMotorcycle(bike.id);
      setMotorcycles((prev) => prev.filter((b) => b.id !== bike.id));
      showToast('success', `${bike.name} removed from inventory.`);
    } catch (err) {
      showToast('error', err.message);
    }
  };

  const handleBookTestRide = async (payload) => {
    const created = await api.createTestRide(payload);
    setBookings((prev) => [created, ...prev]);
    showToast('success', `Test ride booked for ${created.motorcycleName} on ${created.preferredDate}.`);
  };

  const handleBookingStatus = async (id, status) => {
    try {
      const updated = await api.updateTestRideStatus(id, status);
      setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
      showToast('success', `Booking #${id} marked ${status}.`);
    } catch (err) {
      showToast('error', err.message);
    }
  };

  const handleDeleteBooking = async (id) => {
    try {
      await api.deleteTestRide(id);
      setBookings((prev) => prev.filter((b) => b.id !== id));
      showToast('success', `Booking #${id} deleted.`);
    } catch (err) {
      showToast('error', err.message);
    }
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setInquirySubmitting(true);
    try {
      const created = await api.createInquiry(inquiryForm);
      setInquiries((prev) => [created, ...prev]);
      setInquiryForm({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        subject: '',
        message: '',
      });
      showToast('success', 'Inquiry submitted. Our showroom specialist will reach out shortly.');
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setInquirySubmitting(false);
    }
  };

  return (
    <div>
      <Navbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        bookingsCount={bookings.length}
        onOpenAddBike={() => {
          setEditingBike(null);
          setShowInventoryModal(true);
        }}
      />

      {activeTab === 'showroom' && (
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="hero-eyebrow">America&apos;s First Motorcycle Company • 1901</span>
              <h1>Built for the Open Road. Crafted to Endure.</h1>
              <p>
                Explore the 2026 Indian Motorcycle lineup — from agile Scout Bobbers to
                Thunderstroke Baggers and PowerPlus Touring machines. Reserve your test ride today.
              </p>
              <div className="hero-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setTestRideBike(motorcycles[0] || null);
                    setShowTestRideModal(true);
                  }}
                >
                  Book a Test Ride
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => setActiveTab('inventory')}
                >
                  Manage Inventory
                </button>
              </div>
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <div className="stat-value">{motorcycles.length}</div>
                <div className="stat-label">Showroom Models</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{totalStock}</div>
                <div className="stat-label">Units Ready for Delivery</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{bookings.length}</div>
                <div className="stat-label">Scheduled Test Rides</div>
              </div>
              <div className="stat-card">
                <div className="stat-value" style={{ fontSize: '18px' }}>
                  {health?.database === 'CONNECTED' ? 'PostgreSQL Live' : 'Checking DB'}
                </div>
                <div className="stat-label">Backend &amp; JDBC Status</div>
              </div>
            </div>
          </div>
        </section>
      )}

      <main className="container">
        {banner && (
          <div className={`status-banner ${banner.type}`}>
            <span>{banner.text}</span>
            <button className="close-btn" onClick={() => setBanner(null)}>✕</button>
          </div>
        )}

        {activeTab === 'showroom' && (
          <section className="section">
            <div className="section-header">
              <div>
                <h2 className="section-title">2026 Showroom Lineup</h2>
                <p className="section-subtitle">
                  Filter by riding style or search by model name and finish.
                </p>
              </div>
            </div>

            <div className="controls-bar">
              <div className="filter-pills">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    className={`pill ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="search-input"
                placeholder="Search model, color, category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {loading ? (
              <p style={{ color: 'var(--text-muted)' }}>Loading showroom models...</p>
            ) : filteredMotorcycles.length === 0 ? (
              <div className="stat-card" style={{ textAlign: 'center', padding: 40 }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: 14 }}>
                  No motorcycles match your current filter.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="bike-grid">
                {filteredMotorcycles.map((bike) => (
                  <MotorcycleCard
                    key={bike.id}
                    bike={bike}
                    onViewDetails={setDetailBike}
                    onBookTestRide={(selected) => {
                      setTestRideBike(selected);
                      setShowTestRideModal(true);
                    }}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {activeTab === 'bookings' && (
          <section className="section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Test Ride Bookings</h2>
                <p className="section-subtitle">
                  Track customer test ride appointments across all showroom locations.
                </p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setTestRideBike(motorcycles[0] || null);
                  setShowTestRideModal(true);
                }}
              >
                + New Test Ride
              </button>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Rider</th>
                    <th>Motorcycle</th>
                    <th>Showroom</th>
                    <th>Date &amp; Slot</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                        No test rides scheduled yet.
                      </td>
                    </tr>
                  ) : (
                    bookings.map((b) => (
                      <tr key={b.id}>
                        <td>
                          <div style={{ fontWeight: 600 }}>{b.customerName}</div>
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            {b.customerEmail} • {b.customerPhone}
                          </div>
                        </td>
                        <td>{b.motorcycleName}</td>
                        <td>{b.showroomLocation}</td>
                        <td>
                          {b.preferredDate}
                          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{b.preferredTime}</div>
                        </td>
                        <td>
                          <span className={`status-pill status-${b.status}`}>{b.status}</span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <select
                              value={b.status}
                              onChange={(e) => handleBookingStatus(b.id, e.target.value)}
                              style={{ padding: '4px 8px', fontSize: 12 }}
                            >
                              <option value="PENDING">PENDING</option>
                              <option value="CONFIRMED">CONFIRMED</option>
                              <option value="COMPLETED">COMPLETED</option>
                              <option value="CANCELLED">CANCELLED</option>
                            </select>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleDeleteBooking(b.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'inventory' && (
          <section className="section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Showroom Inventory</h2>
                <p className="section-subtitle">
                  Add new models, update pricing or stock counts, and manage featured bikes.
                </p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setEditingBike(null);
                  setShowInventoryModal(true);
                }}
              >
                + Add Motorcycle
              </button>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Category</th>
                    <th>Engine / Power</th>
                    <th>Color</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {motorcycles.map((bike) => (
                    <tr key={bike.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{bike.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          MY {bike.modelYear || 2026} {bike.featured ? '• Featured' : ''}
                        </div>
                      </td>
                      <td>{bike.category}</td>
                      <td>{bike.engineCc} cc • {bike.horsepower} HP</td>
                      <td>{bike.color}</td>
                      <td style={{ color: 'var(--gold)', fontWeight: 600 }}>{formatPrice(bike.price)}</td>
                      <td>{bike.stockQuantity}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              setEditingBike(bike);
                              setShowInventoryModal(true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteBike(bike)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'contact' && (
          <section className="section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Showroom Concierge &amp; Inquiries</h2>
                <p className="section-subtitle">
                  Ask about financing, custom accessories, or private showroom viewings.
                </p>
              </div>
            </div>

            <div className="hero-grid" style={{ alignItems: 'start' }}>
              <form className="stat-card" onSubmit={handleInquirySubmit}>
                <h3 style={{ marginBottom: 16 }}>Send an Inquiry</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      required
                      value={inquiryForm.customerName}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, customerName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      required
                      value={inquiryForm.customerEmail}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, customerEmail: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      value={inquiryForm.customerPhone}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, customerPhone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input
                      required
                      value={inquiryForm.subject}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, subject: e.target.value })}
                      placeholder="Financing / Custom Exhaust"
                    />
                  </div>
                  <div className="form-group full">
                    <label>Message</label>
                    <textarea
                      rows="4"
                      required
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={inquirySubmitting}>
                    {inquirySubmitting ? 'Sending...' : 'Submit Inquiry'}
                  </button>
                </div>
              </form>

              <div className="stat-card">
                <h3 style={{ marginBottom: 16 }}>Recent Inquiries ({inquiries.length})</h3>
                {inquiries.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>No inquiries submitted yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {inquiries.slice(0, 6).map((inq) => (
                      <div
                        key={inq.id}
                        style={{
                          padding: 12,
                          borderRadius: 8,
                          border: '1px solid var(--border)',
                          background: 'var(--bg-elevated)',
                        }}
                      >
                        <div style={{ fontWeight: 600 }}>{inq.subject}</div>
                        <div style={{ fontSize: 12, color: 'var(--gold)', marginBottom: 4 }}>
                          {inq.customerName} • {inq.customerEmail}
                        </div>
                        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{inq.message}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="container">
          Indian Motorcycle Showroom • React + Spring Boot + PostgreSQL
        </div>
      </footer>

      <MotorcycleModal
        bike={detailBike}
        onClose={() => setDetailBike(null)}
        onBookTestRide={(bike) => {
          setTestRideBike(bike);
          setShowTestRideModal(true);
        }}
      />

      {showTestRideModal && (
        <TestRideModal
          motorcycles={motorcycles}
          selectedBike={testRideBike}
          onClose={() => setShowTestRideModal(false)}
          onSubmit={handleBookTestRide}
        />
      )}

      {showInventoryModal && (
        <InventoryFormModal
          initialBike={editingBike}
          onClose={() => {
            setShowInventoryModal(false);
            setEditingBike(null);
          }}
          onSave={handleSaveBike}
        />
      )}
    </div>
  );
}
