import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import WalletConnect from './WalletConnect';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/commissions', label: 'Commissions' },
  { to: '/subscriptions', label: 'Subscriptions' },
  { to: '/dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar" id="main-nav">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" id="nav-logo">
          <div className="navbar-logo">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#a855f7"/>
                  <stop offset="50%" stopColor="#6366f1"/>
                  <stop offset="100%" stopColor="#06b6d4"/>
                </linearGradient>
              </defs>
              <path d="M16 4L4 28h5l3-6h8l3 6h5L16 4zm0 8l4 8h-8l4-8z" fill="url(#logo-grad)"/>
            </svg>
          </div>
          <span className="navbar-brand-text">
            Aura<span className="gradient-text">Forge</span>
          </span>
        </Link>

        <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`} id="nav-links">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
              id={`nav-link-${label.toLowerCase()}`}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="navbar-actions">
          <WalletConnect />
          <button
            className={`navbar-hamburger ${isMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            id="nav-hamburger"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
