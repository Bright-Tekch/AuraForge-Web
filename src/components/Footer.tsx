import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="28">
                <defs>
                  <linearGradient id="footer-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#a855f7"/>
                    <stop offset="50%" stopColor="#6366f1"/>
                    <stop offset="100%" stopColor="#06b6d4"/>
                  </linearGradient>
                </defs>
                <path d="M16 4L4 28h5l3-6h8l3 6h5L16 4zm0 8l4 8h-8l4-8z" fill="url(#footer-grad)"/>
              </svg>
              <span>Aura<span className="gradient-text">Forge</span></span>
            </Link>
            <p className="footer-desc">
              The premier platform for commissioning and subscribing to digital creators.
              Powered by the Stellar blockchain.
            </p>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <Link to="/explore">Explore Creators</Link>
            <Link to="/commissions">Commissions</Link>
            <Link to="/subscriptions">Subscriptions</Link>
            <Link to="/dashboard">Creator Dashboard</Link>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <a href="https://stellar.org" target="_blank" rel="noopener noreferrer">Stellar Network</a>
            <a href="https://scaffoldstellar.org" target="_blank" rel="noopener noreferrer">Scaffold Stellar</a>
            <a href="#" id="footer-docs-link">Documentation</a>
            <a href="#" id="footer-api-link">API Reference</a>
          </div>

          <div className="footer-col">
            <h4>Community</h4>
            <a href="#" id="footer-discord">Discord</a>
            <a href="#" id="footer-twitter">Twitter</a>
            <a href="#" id="footer-github">GitHub</a>
            <a href="#" id="footer-blog">Blog</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AuraForge. Built on Stellar. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
