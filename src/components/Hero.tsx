import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero-section">
      <div className="hero-bg-orbs">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="container hero-content">
        <div className="hero-badge animate-fade-in-up">
          <span className="badge">⚡ Powered by Stellar</span>
        </div>

        <h1 className="hero-title animate-fade-in-up delay-1">
          Commission &amp; Subscribe to
          <br />
          <span className="gradient-text">Digital Creators</span>
        </h1>

        <p className="hero-subtitle animate-fade-in-up delay-2">
          AuraForge connects fans with 3D artists and illustrators through
          blockchain-powered commissions and subscriptions. Transparent payments,
          instant settlements, and true ownership.
        </p>

        <div className="hero-actions animate-fade-in-up delay-3">
          <Link to="/explore" className="btn btn-primary btn-lg" id="hero-explore-btn">
            Explore Creators
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link to="/dashboard" className="btn btn-secondary btn-lg" id="hero-creator-btn">
            Start Creating
          </Link>
        </div>

        <div className="hero-stats animate-fade-in-up delay-4">
          <div className="stat">
            <div className="stat-value">2,400+</div>
            <div className="stat-label">Digital Creators</div>
          </div>
          <div className="hero-stat-divider" />
          <div className="stat">
            <div className="stat-value">18K+</div>
            <div className="stat-label">Artworks Created</div>
          </div>
          <div className="hero-stat-divider" />
          <div className="stat">
            <div className="stat-value">$1.2M</div>
            <div className="stat-label">Paid to Creators</div>
          </div>
        </div>
      </div>
    </section>
  );
}
