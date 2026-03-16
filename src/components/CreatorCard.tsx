import { Link } from 'react-router-dom';
import './CreatorCard.css';

interface CreatorCardProps {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
  rating: number;
  commissions: number;
  subscribers: number;
  tags: string[];
  featured?: boolean;
}

export default function CreatorCard({
  id,
  name,
  avatar,
  specialty,
  rating,
  commissions,
  subscribers,
  tags,
  featured = false,
}: CreatorCardProps) {
  return (
    <Link to={`/creator/${id}`} className={`creator-card card ${featured ? 'featured' : ''}`} id={`creator-card-${id}`}>
      {featured && <div className="creator-featured-badge">⭐ Featured</div>}
      
      <div className="creator-card-header">
        <div className="creator-avatar">
          <img src={avatar} alt={name} />
          <span className="creator-online-dot" />
        </div>
        <div className="creator-info">
          <h3 className="creator-name">{name}</h3>
          <p className="creator-specialty">{specialty}</p>
        </div>
      </div>

      <div className="creator-tags">
        {tags.slice(0, 3).map((tag) => (
          <span key={tag} className="badge">{tag}</span>
        ))}
      </div>

      <div className="creator-stats-row">
        <div className="creator-stat">
          <span className="creator-stat-value">⭐ {rating.toFixed(1)}</span>
        </div>
        <div className="creator-stat">
          <span className="creator-stat-value">{commissions}</span>
          <span className="creator-stat-label">works</span>
        </div>
        <div className="creator-stat">
          <span className="creator-stat-value">{subscribers}</span>
          <span className="creator-stat-label">subs</span>
        </div>
      </div>
    </Link>
  );
}
