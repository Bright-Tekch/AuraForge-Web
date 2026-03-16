import Hero from '../components/Hero';
import CreatorCard from '../components/CreatorCard';
import ArtworkCard from '../components/ArtworkCard';
import { mockCreators, mockArtworks } from '../data/mockData';
import './Home.css';

export default function Home() {
  const featuredCreators = mockCreators.filter((c) => c.featured);

  return (
    <div className="page-content" id="home-page">
      <Hero />

      {/* How It Works */}
      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <h2>How <span className="gradient-text">AuraForge</span> Works</h2>
            <p style={{ margin: '0 auto' }}>Three simple steps to connect with world-class digital creators</p>
          </div>

          <div className="how-grid">
            {[
              {
                icon: '🔍',
                title: 'Discover Creators',
                desc: 'Browse 3D artists and illustrators. Filter by style, category, and rating.',
              },
              {
                icon: '✨',
                title: 'Commission or Subscribe',
                desc: 'Request custom artwork or subscribe for exclusive content and perks.',
              },
              {
                icon: '⛓️',
                title: 'Pay on Stellar',
                desc: 'Secure, instant payments via XLM. Smart contract escrow protects both parties.',
              },
            ].map((step, i) => (
              <div key={i} className="how-step card animate-fade-in-up" style={{ animationDelay: `${i * 0.15}s` }}>
                <span className="how-icon">{step.icon}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Creators */}
      <section className="section" id="featured-creators">
        <div className="container">
          <div className="section-header">
            <h2>Featured <span className="gradient-text">Creators</span></h2>
            <p>Top-rated digital artists handpicked for exceptional work</p>
          </div>
          <div className="grid-auto">
            {featuredCreators.map((creator) => (
              <CreatorCard key={creator.id} {...creator} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Artworks */}
      <section className="section" id="trending-artworks">
        <div className="container">
          <div className="section-header">
            <h2>Trending <span className="gradient-text">Artworks</span></h2>
            <p>The latest commissions turning heads in the community</p>
          </div>
          <div className="grid-auto">
            {mockArtworks.slice(0, 6).map((artwork) => (
              <ArtworkCard key={artwork.id} {...artwork} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section" id="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Create or Collect?</h2>
            <p>Join thousands of fans and creators already on AuraForge.</p>
            <div className="cta-actions">
              <a href="/explore" className="btn btn-primary btn-lg">Start Exploring</a>
              <a href="/dashboard" className="btn btn-secondary btn-lg">Become a Creator</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
