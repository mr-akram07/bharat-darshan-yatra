import { useState, useMemo } from 'react';
import { usePageMeta } from '../utils/usePageMeta';
import { galleryImages } from '../data/gallery';
import Hero from '../components/Hero';
import SafeImage from '../components/SafeImage';
import Lightbox from '../components/Lightbox';

const categories = ['All', 'Temples', 'Heritage', 'Mountains', 'Rivers & Ghats'];

export default function Gallery() {
  usePageMeta(
    'Sacred India Gallery',
    'Explore 30+ curated photographs of Indian temples, heritage monuments, Himalayan peaks, and sacred river ghats.'
  );

  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [loadedMap, setLoadedMap] = useState({});

  const filteredImages = useMemo(() => {
    if (activeCategory === 'All') return galleryImages;
    return galleryImages.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setLightboxIndex(-1);
  };

  const handleImageLoadChange = (id, isLoaded) => {
    setLoadedMap((prev) => {
      if (prev[id] === isLoaded) return prev;
      return { ...prev, [id]: isLoaded };
    });
  };

  return (
    <>
      <Hero
        compact
        image="https://images.pexels.com/photos/21048390/pexels-photo-21048390.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Evening Ganga Aarti ritual at Triveni Ghat Rishikesh"
        eyebrow="Visual Chronicles of Bharat"
        title="Pilgrimage & Heritage Gallery"
        subtitle="Click any photograph to open the full-screen viewer with keyboard and arrow navigation."
      />

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}
          >
            <div className="pill-tabs" style={{ marginBottom: 0 }} role="tablist" aria-label="Gallery categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`pill-tab ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <span style={{ fontSize: '0.88rem', color: '#5C4B3B' }}>
              Showing <strong>{filteredImages.length}</strong> photographs
            </span>
          </div>

          <div className="gallery-grid" key={activeCategory}>
            {filteredImages.map((item, idx) => {
              const isLoaded = Boolean(loadedMap[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`gallery-tile gallery-tile-enter ${
                    isLoaded ? 'is-loaded' : 'is-loading'
                  }`}
                  style={{ animationDelay: `${Math.min(idx, 11) * 40}ms` }}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  {!isLoaded && (
                    <span className="gallery-skeleton" aria-hidden="true" />
                  )}
                  <SafeImage
                    src={item.image}
                    alt={`${item.title} – ${item.location}`}
                    showLoader
                    onLoadStatusChange={(status) =>
                      handleImageLoadChange(item.id, status)
                    }
                  />
                  <div className="gallery-tile-caption">
                    <strong>{item.title}</strong>
                    <span>{item.location}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <Lightbox
        images={filteredImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onPrev={() =>
          setLightboxIndex(
            (prev) => (prev - 1 + filteredImages.length) % filteredImages.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) => (prev + 1) % filteredImages.length)
        }
      />
    </>
  );
}
