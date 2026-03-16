import SubscriptionTier from '../components/SubscriptionTier';
import { mockSubscriptionTiers, mockCreators } from '../data/mockData';
import './Subscriptions.css';

const activeSubscriptions = [
  { creator: mockCreators[0], tier: 'Blaze', nextBilling: '2026-04-16', amount: '75' },
  { creator: mockCreators[4], tier: 'Spark', nextBilling: '2026-04-01', amount: '25' },
];

export default function Subscriptions() {
  return (
    <div className="page-content subscriptions-page" id="subscriptions-page">
      <div className="container">
        <div className="section-header">
          <h1>Your <span className="gradient-text">Subscriptions</span></h1>
          <p>Manage your creator subscriptions and discover new tiers</p>
        </div>

        {/* Active Subscriptions */}
        <section className="section" id="active-subs">
          <h2>Active Subscriptions</h2>
          <div className="subs-active-grid">
            {activeSubscriptions.map((sub, i) => (
              <div key={i} className="card sub-active-card" id={`active-sub-${i}`}>
                <div className="sub-active-header">
                  <img src={sub.creator.avatar} alt={sub.creator.name} className="sub-active-avatar" />
                  <div>
                    <h3>{sub.creator.name}</h3>
                    <span className="badge">{sub.tier}</span>
                  </div>
                </div>
                <div className="sub-active-details">
                  <div>
                    <span className="sub-detail-label">Monthly</span>
                    <span className="sub-detail-value">{sub.amount} XLM</span>
                  </div>
                  <div>
                    <span className="sub-detail-label">Next billing</span>
                    <span className="sub-detail-value">{sub.nextBilling}</span>
                  </div>
                </div>
                <div className="sub-active-actions">
                  <button className="btn btn-secondary btn-sm">Manage</button>
                  <button className="btn btn-sm" style={{ color: 'var(--color-text-tertiary)' }}>Cancel</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Browse Tiers */}
        <section className="section" id="browse-tiers">
          <div className="section-header">
            <h2>Browse <span className="gradient-text">Tier Options</span></h2>
            <p>See what different subscription levels offer</p>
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
