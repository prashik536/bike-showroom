import React from 'react';

export default function Navbar({ activeTab, onChangeTab, onOpenAddBike, bookingsCount }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand" onClick={() => onChangeTab('showroom')}>
          <div className="brand-badge">I</div>
          <div>
            <div className="brand-title">INDIAN MOTORCYCLE</div>
            <div className="brand-sub">Flagship Showroom • Est. 1901</div>
          </div>
        </div>

        <nav className="nav-links">
          <button
            className={`nav-btn ${activeTab === 'showroom' ? 'active' : ''}`}
            onClick={() => onChangeTab('showroom')}
          >
            Showroom
          </button>
          <button
            className={`nav-btn ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => onChangeTab('bookings')}
          >
            Test Rides ({bookingsCount})
          </button>
          <button
            className={`nav-btn ${activeTab === 'inventory' ? 'active' : ''}`}
            onClick={() => onChangeTab('inventory')}
          >
            Inventory
          </button>
          <button
            className={`nav-btn ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => onChangeTab('contact')}
          >
            Contact
          </button>
          <button className="btn btn-primary btn-sm" onClick={onOpenAddBike}>
            + Add Model
          </button>
        </nav>
      </div>
    </header>
  );
}
