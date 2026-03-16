import { useParams } from 'react-router-dom';
import ArtworkCard from '../components/ArtworkCard';
import SubscriptionTier from '../components/SubscriptionTier';
import { mockCreators, mockArtworks, mockSubscriptionTiers } from '../data/mockData';
import './CreatorProfile.css';

export default function CreatorProfile() {
  const { id } = useParams<{ id: string }>();
  const creator = mockCreators.find((c) => c.id === id) || mockCreators[0];
  const creatorArtworks = mockArtworks.filter((a) => a.creator === creator.name);

  return (
    <div className="page-content creator-profile" id="creator-profile-page">
      <div className="container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-banner">
            <div className="profile-banner-gradient" />
          </div>

          <div className="profile-info">
            <div className="profile-avatar-wrapper">
              <img src={creator.avatar} alt={creator.name} className="profile-avatar" />
            </div>

            <div className="profile-details">
              <h1 className="profile-name">{creator.name}</h1>
              <p className="profile-specialty">{creator.specialty}</p>
              <div className="profile-tags">
                {creator.tags.map((tag) => (
                  <span key={tag} className="badge">{tag}</span>
                ))}
              </div>
            </div>

            <div className="profile-actions">
              <a href="/commissions" className="btn btn-primary" id="profile-commission-btn">
                Commission
              </a>
              <button className="btn btn-secondary" id="profile-follow-btn">
                Follow
              </button>
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat">
              <div className="stat-value">⭐ {creator.rating}</div>
              <div className="stat-label">Rating</div>
            </div>
            <div className="stat">
              <div className="stat-value">{creator.commissions}</div>
              <div className="stat-label">Commissions</div>
            </div>
            <div className="stat">
              <div className="stat-value">{creator.subscribers.toLocaleString()}</div>
              <div className="stat-label">Subscribers</div>
            </div>
          </div>
        </div>

        {/* Portfolio */}
        <section className="section" id="creator-portfolio">
          <div className="section-header">
            <h2>Portfolio</h2>
            <p>Browse {creator.name}'s latest works</p>
          </div>
          {creatorArtworks.length > 0 ? (
            <div className="grid-auto">
              {creatorArtworks.map((artwork) => (
                <ArtworkCard key={artwork.id} {...artwork} />
              ))}
            </div>
          ) : (
            <div className="profile-empty">
              <p>No public artworks yet. Check back soon!</p>
            </div>
          )}
        </section>

        {/* Subscription Tiers */}
        <section className="section" id="creator-subscriptions">
          <div className="section-header">
            <h2>Subscribe to <span className="gradient-text">{creator.name}</span></h2>
            <p>Get exclusive content and perks</p>
          </div>
          <div className="sub-tiers-grid">
            {mockSubscriptionTiers.map((tier) => (
              <SubscriptionTier key={tier.id} {...tier} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
