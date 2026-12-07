import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar, Landmark, Ticket, ArrowRight, Info, Check } from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { heritageTours } from '../data/heritageTours';
import Hero from '../components/Hero';
import SafeImage from '../components/SafeImage';
import Lightbox from '../components/Lightbox';

export default function HeritageTours() {
  usePageMeta(
    'Heritage Tours',
    'Discover India’s royal forts, UNESCO temples, and architectural wonders across the Golden Triangle, Rajasthan, Khajuraho-Varanasi, and Hampi-Badami.'
  );

  const [activeImages, setActiveImages] = useState(() =>
    heritageTours.reduce((acc, tour) => ({ ...acc, [tour.id]: 0 }), {})
  );
  const [lightboxState, setLightboxState] = useState({ images: [], index: -1 });

  const selectGalleryImage = (tourId, index) => {
    setActiveImages((prev) => ({ ...prev, [tourId]: index }));
  };

  const openLightbox = (tour, index) => {
    setLightboxState({
      images: tour.gallery.map((g) => ({
        image: g.src,
        title: g.caption,
        location: tour.title
      })),
      index
    });
  };

  return (
    <>
      <Hero
        compact
        image="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Taj Mahal at sunrise in Agra"
        eyebrow="Architecture & Living History"
        title="Incredible India Heritage Tours"
        subtitle="Editorial cultural circuits celebrating royal palaces, Chola and Chandela temple carvings, and UNESCO World Heritage landmarks."
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} style={{ color: '#D97706', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Indicative Entry Fee Notice:</strong> Monument entry fees listed below are
              indicative estimates for reference only. Archaeological Survey of India (ASI) and
              palace trust tariffs may change seasonally—visitors should verify current official
              rates prior to travel.
            </div>
          </div>

          {heritageTours.map((tour, idx) => {
            const activeIndex = activeImages[tour.id] || 0;
            const currentPhoto = tour.gallery[activeIndex] || {
              src: tour.image,
              caption: tour.title
            };

            return (
              <article
                key={tour.id}
                className={`heritage-row ${idx % 2 === 1 ? 'reverse' : ''}`}
              >
                <div className="heritage-media">
                  <div
                    className="heritage-media-main"
                    style={{ cursor: 'pointer' }}
                    onClick={() => openLightbox(tour, activeIndex)}
                    title="Click to enlarge"
                  >
                    <SafeImage
                      src={currentPhoto.src}
                      alt={currentPhoto.caption || tour.title}
                    />
                  </div>

                  <div className="heritage-thumbs">
                    {tour.gallery.map((item, gIdx) => (
                      <button
                        key={item.src}
                        type="button"
                        className={`heritage-thumb-btn ${
                          activeIndex === gIdx ? 'active' : ''
                        }`}
                        onClick={() => selectGalleryImage(tour.id, gIdx)}
                        aria-label={`View ${item.caption}`}
                      >
                        <SafeImage src={item.src} alt={item.caption} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="section-eyebrow">{tour.region}</span>
                  <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.05rem)', color: '#641E16', marginBottom: '0.5rem' }}>
                    {tour.title}
                  </h2>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      marginBottom: '1rem',
                      paddingBottom: '0.75rem',
                      borderBottom: '1px solid #E5D6BF'
                    }}
                  >
                    <p
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        color: '#B45309'
                      }}
                    >
                      <Clock size={15} /> {tour.duration}
                    </p>

                    <div>
                      <span className="price-label">Starting Price (Per Person, Incl. 5% GST)</span>
                      <span className="price-value">
                        ₹{tour.startingPrice.toLocaleString('en-IN')}
                      </span>
                      {tour.originalPrice > tour.startingPrice && (
                        <span className="price-original">
                          ₹{tour.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  <p style={{ color: '#2B2118', fontSize: '0.95rem', marginBottom: '1rem' }}>
                    {tour.historicalBackground}
                  </p>

                  {tour.inclusions?.length > 0 && (
                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'grid',
                        gap: '0.35rem',
                        marginBottom: '1rem',
                        fontSize: '0.85rem',
                        color: '#2B2118'
                      }}
                    >
                      {tour.inclusions.map((inc) => (
                        <li
                          key={inc}
                          style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}
                        >
                          <Check size={15} color="#166534" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div style={{ marginBottom: '1rem' }}>
                    <h3
                      style={{
                        fontSize: '0.95rem',
                        color: '#641E16',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        marginBottom: '0.45rem'
                      }}
                    >
                      <Landmark size={15} /> Famous Monuments Covered
                    </h3>
                    <ul
                      style={{
                        paddingLeft: '1.2rem',
                        color: '#5C4B3B',
                        fontSize: '0.88rem',
                        display: 'grid',
                        gap: '0.25rem'
                      }}
                    >
                      {tour.monuments.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      backgroundColor: '#FFF8EC',
                      border: '1px solid #E5D6BF',
                      borderRadius: '10px',
                      padding: '0.9rem 1rem',
                      marginBottom: '1.25rem',
                      display: 'grid',
                      gap: '0.55rem',
                      fontSize: '0.85rem'
                    }}
                  >
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <Calendar size={15} style={{ color: '#D97706', flexShrink: 0, marginTop: '3px' }} />
                      <span>
                        <strong>Best Time to Visit:</strong> {tour.bestTimeToVisit}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <Ticket size={15} style={{ color: '#D97706', flexShrink: 0, marginTop: '3px' }} />
                      <span>
                        <strong>Indicative Entry Fees:</strong> {tour.indicativeEntryFees}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                    <Link
                      to={`/heritage-tours/${tour.id}`}
                      className="btn btn-primary"
                    >
                      Explore Tour
                      <ArrowRight size={16} />
                    </Link>
                    <button
                      type="button"
                      className="btn btn-outline-maroon"
                      onClick={() => openLightbox(tour, activeIndex)}
                    >
                      View Gallery ({tour.gallery.length})
                    </button>
                    <Link
                      to={`/contact?yatra=${encodeURIComponent(tour.title)}`}
                      className="btn btn-outline-maroon"
                    >
                      Quick Enquire
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Lightbox
        images={lightboxState.images}
        currentIndex={lightboxState.index}
        onClose={() => setLightboxState({ images: [], index: -1 })}
        onPrev={() =>
          setLightboxState((prev) => ({
            ...prev,
            index: (prev.index - 1 + prev.images.length) % prev.images.length
          }))
        }
        onNext={() =>
          setLightboxState((prev) => ({
            ...prev,
            index: (prev.index + 1) % prev.images.length
          }))
        }
      />
    </>
  );
}
