// Responsive photo gallery with category filtering (All, Boston, Syracuse)
import { useState } from 'react';
import galleryData from '../models/gallery.json';

function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Boston', 'Syracuse'];

  const visiblePhotos =
    filter === 'All'
      ? galleryData
      : galleryData.filter((photo) => photo.category === filter);

  return (
    <div className="gallery-page">
      <header className="page-header">
        <h1 className="page-title">Gallery</h1>
        <p className="page-subtitle">
          My academic journey from Syracuse University to Boston University.
        </p>
      </header>

      <div className="filter-bar" role="group" aria-label="Filter gallery by location">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={filter === category ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {visiblePhotos.map((photo) => (
          <figure key={photo.id} className="card gallery-card">
            <div className="gallery-image-wrap">
              <img
                src={photo.image}
                alt={photo.alt}
                width="400"
                height="260"
                className={
                  photo.type === 'logo'
                    ? 'gallery-image gallery-image-logo'
                    : 'gallery-image'
                }
              />
            </div>
            <figcaption className="gallery-caption">
              <h3>{photo.title}</h3>
              <p>{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export default GalleryPage;