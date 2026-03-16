import './ArtworkCard.css';

interface ArtworkCardProps {
  id: string;
  title: string;
  image: string;
  creator: string;
  price?: string;
  category: string;
}

export default function ArtworkCard({
  id,
  title,
  image,
  creator,
  price,
  category,
}: ArtworkCardProps) {
  return (
    <div className="artwork-card card" id={`artwork-card-${id}`}>
      <div className="artwork-image-wrapper">
        <img src={image} alt={title} className="artwork-image" loading="lazy" />
        <div className="artwork-overlay">
          <span className="badge badge-cyan">{category}</span>
        </div>
      </div>

      <div className="artwork-info">
        <h3 className="artwork-title">{title}</h3>
        <p className="artwork-creator">by {creator}</p>
        {price && (
          <div className="artwork-price">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v12M6 12h12" />
            </svg>
            {price} XLM
          </div>
        )}
      </div>
    </div>
  );
}
