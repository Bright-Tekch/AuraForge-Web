import { useState } from 'react';
import CreatorCard from '../components/CreatorCard';
import ArtworkCard from '../components/ArtworkCard';
import { mockCreators, mockArtworks } from '../data/mockData';
import './Explore.css';

const categories = ['All', '3D Characters', 'Environments', 'Illustration', 'Concept Art', '3D Props', 'Animation'];

export default function Explore() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'creators' | 'artworks'>('creators');

  return (
    <div className="page-content explore-page" id="explore-page">
      <div className="container">
        <div className="explore-header">
          <h1>Explore <span className="gradient-text">Creators & Art</span></h1>
          <p>Discover talented 3D artists and illustrators from around the world</p>
        </div>

        <div className="explore-controls">
          <div className="explore-tabs">
            <button
              className={`explore-tab ${viewMode === 'creators' ? 'active' : ''}`}
              onClick={() => setViewMode('creators')}
              id="explore-tab-creators"
            >
              Creators
            </button>
            <button
              className={`explore-tab ${viewMode === 'artworks' ? 'active' : ''}`}
              onClick={() => setViewMode('artworks')}
              id="explore-tab-artworks"
            >
              Artworks
            </button>
          </div>

          <div className="explore-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`explore-filter ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="explore-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input type="text" placeholder="Search creators or artworks..." className="input" id="explore-search-input" />
          </div>
        </div>

        {viewMode === 'creators' ? (
          <div className="grid-auto" id="creators-grid">
            {mockCreators.map((creator) => (
              <CreatorCard key={creator.id} {...creator} />
            ))}
          </div>
        ) : (
          <div className="grid-auto" id="artworks-grid">
            {mockArtworks.map((artwork) => (
              <ArtworkCard key={artwork.id} {...artwork} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
