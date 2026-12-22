import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Coins, Phone } from 'lucide-react';
import { SHOWROOM } from '../data/showroom';
import RatesModal from './RatesModal';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

const Navbar = ({ rates }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ratesOpen, setRatesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="site-nav">
        <div className="nav-accent-strip" aria-hidden="true" />
        <div className="container nav-inner">
          {/* Unchanged Official Logo */}
          <Link to="/" className="nav-brand" aria-label={SHOWROOM.name}>
            <img src="/logo.png" alt={`${SHOWROOM.name} Logo`} className="nav-logo" />
            <div>
              <span className="nav-brand-name">{SHOWROOM.name}</span>
              <span className="nav-brand-tag">{SHOWROOM.tagline}</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Direct Actions */}
          <div className="nav-actions">
            <button type="button" className="nav-rate-btn" onClick={() => setRatesOpen(true)}>
              <Coins size={14} /> Gold &amp; Silver Rate
            </button>
            <a href={`tel:${SHOWROOM.owners[0].phoneRaw}`} className="btn btn-gold btn-sm">
              <Phone size={13} /> Call Owner
            </a>
          </div>

          {/* Mobile Trigger */}
          <button
            type="button"
            className="nav-mobile-btn"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {drawerOpen && (
          <div className="nav-drawer">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setDrawerOpen(false)}>
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              className="btn btn-silver"
              style={{ width: '100%', marginTop: 6 }}
              onClick={() => {
                setDrawerOpen(false);
                setRatesOpen(true);
              }}
            >
              <Coins size={14} /> Today&apos;s Gold &amp; Silver Rate
            </button>
            <a
              href={`tel:${SHOWROOM.owners[0].phoneRaw}`}
              className="btn btn-gold"
              style={{ width: '100%' }}
            >
              <Phone size={14} /> Call {SHOWROOM.owners[0].name}
            </a>
          </div>
        )}
      </header>

      <RatesModal isOpen={ratesOpen} onClose={() => setRatesOpen(false)} rates={rates} />
    </>
  );
};

export default Navbar;
