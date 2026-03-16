import './SubscriptionTier.css';

interface SubscriptionTierProps {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
  onSubscribe?: () => void;
}

export default function SubscriptionTier({
  id,
  name,
  price,
  period,
  features,
  popular = false,
  onSubscribe,
}: SubscriptionTierProps) {
  return (
    <div className={`sub-tier card ${popular ? 'sub-tier-popular' : ''}`} id={`sub-tier-${id}`}>
      {popular && <div className="sub-tier-badge gradient-text">Most Popular</div>}

      <h3 className="sub-tier-name">{name}</h3>

      <div className="sub-tier-price">
        <span className="sub-tier-amount">{price}</span>
        <span className="sub-tier-period">XLM / {period}</span>
      </div>

      <ul className="sub-tier-features">
        {features.map((feature, i) => (
          <li key={i} className="sub-tier-feature">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <button
        className={`btn ${popular ? 'btn-primary' : 'btn-secondary'} sub-tier-btn`}
        onClick={onSubscribe}
        id={`sub-tier-btn-${id}`}
      >
        Subscribe Now
      </button>
    </div>
  );
}
