import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Calendar,
  Ticket,
  Landmark,
  Check,
  XCircle,
  BedDouble,
  Bus,
  AlertTriangle,
  Sparkles,
  Images
} from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { heritageTours } from '../data/heritageTours';
import Breadcrumb from '../components/Breadcrumb';
import Itinerary from '../components/Itinerary';
import EnquiryForm from '../components/EnquiryForm';
import SafeImage from '../components/SafeImage';
import Lightbox from '../components/Lightbox';

export default function HeritageTourDetail() {
  const { id } = useParams();
  const tour = heritageTours.find((item) => item.id === id);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  usePageMeta(
    tour ? tour.title : 'Heritage Tour Not Found',
    tour
      ? `${tour.title} (${tour.duration}) – ${tour.historicalBackground}`
      : 'Requested heritage tour was not found.'
  );

  if (!tour) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '620px' }}>
          <h1 style={{ fontSize: '2.2rem', color: '#641E16', marginBottom: '0.75rem' }}>
            Heritage Tour Not Found
          </h1>
          <p style={{ color: '#5C4B3B', marginBottom: '1.5rem' }}>
            We could not locate a heritage circuit matching &ldquo;{id}&rdquo;. Explore our four
            curated heritage tours below.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/heritage-tours" className="btn btn-primary">
              Browse Heritage Tours
            </Link>
            <Link to="/" className="btn btn-outline-maroon">
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const totalBreakdown = tour.priceBreakdown.reduce((sum, row) => sum + row.amount, 0);
  const otherTours = heritageTours.filter((item) => item.id !== tour.id);
  const lightboxImages = tour.gallery.map((g) => ({
    image: g.src,
    title: g.caption,
    location: tour.title
  }));

  return (
    <>
      <section className="hero-section compact">
        <SafeImage
          src={tour.image}
          alt={tour.title}
          className="hero-bg-img"
          loading="eager"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container hero-content">
          <span className="hero-eyebrow">{tour.region}</span>
          <h1 className="hero-title">{tour.title}</h1>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem',
              alignItems: 'center',
              color: '#FFF8EC',
              fontSize: '0.95rem'
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={16} color="#DFBD72" /> {tour.duration}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={16} color="#DFBD72" /> {tour.route}
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Breadcrumb
            items={[
              { label: 'Heritage Tours', to: '/heritage-tours' },
              { label: tour.title }
            ]}
          />

          <div className="detail-layout">
            <div>
              {/* Overview & Historical Background */}
              <div className="detail-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    marginBottom: '1rem',
                    paddingBottom: '0.85rem',
                    borderBottom: '1px solid #E5D6BF'
                  }}
                >
                  <div>
                    <span className="section-eyebrow" style={{ marginBottom: '0.15rem' }}>
                      Cultural Heritage Circuit
                    </span>
                    <div style={{ fontSize: '0.88rem', color: '#5C4B3B' }}>
                      <strong>Route:</strong> {tour.route}
                    </div>
                  </div>

                  <div>
                    <span className="price-label">Starting Price (Incl. 5% GST)</span>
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

                <h3 style={{ borderBottom: 'none', paddingBottom: 0, marginBottom: '0.5rem' }}>
                  Historical Background
                </h3>
                <p style={{ color: '#2B2118', marginBottom: '1rem' }}>
                  {tour.historicalBackground}
                </p>

                <div
                  style={{
                    backgroundColor: '#FFF8EC',
                    border: '1px solid #E5D6BF',
                    borderRadius: '10px',
                    padding: '0.9rem 1rem',
                    display: 'grid',
                    gap: '0.55rem',
                    fontSize: '0.86rem'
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
                      <strong>Indicative Monument Entry Fees:</strong> {tour.indicativeEntryFees}
                    </span>
                  </div>
                </div>
              </div>

              {/* Monuments & Highlights */}
              <div className="detail-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Landmark size={18} /> Famous Monuments Covered
                </h3>
                <ul className="package-highlights-list" style={{ marginBottom: '1.25rem' }}>
                  {tour.monuments.map((m) => (
                    <li key={m} className="package-highlight-chip">
                      {m}
                    </li>
                  ))}
                </ul>

                <h3 style={{ marginTop: '0.5rem' }}>Tour Highlights</h3>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.55rem' }}>
                  {tour.highlights.map((item) => (
                    <li
                      key={item}
                      style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.92rem' }}
                    >
                      <Sparkles size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '4px' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Photo Gallery */}
              <div className="detail-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Images size={18} /> Heritage Photo Gallery
                </h3>
                <div className="heritage-thumbs">
                  {tour.gallery.map((photo, idx) => (
                    <button
                      key={photo.src}
                      type="button"
                      className="heritage-thumb-btn"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Open ${photo.caption}`}
                      title={photo.caption}
                    >
                      <SafeImage src={photo.src} alt={photo.caption} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Day-Wise Itinerary */}
              <div className="detail-card">
                <h3>Day-Wise Itinerary ({tour.duration})</h3>
                <Itinerary items={tour.itinerary} />
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                <div className="detail-card" style={{ marginBottom: 0 }}>
                  <h3>Inclusions</h3>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
                    {tour.inclusions.map((inc) => (
                      <li
                        key={inc}
                        style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', fontSize: '0.88rem' }}
                      >
                        <Check size={16} color="#166534" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="detail-card" style={{ marginBottom: 0 }}>
                  <h3>Exclusions</h3>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
                    {tour.exclusions.map((exc) => (
                      <li
                        key={exc}
                        style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', fontSize: '0.88rem' }}
                      >
                        <XCircle size={16} color="#991B1B" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Hotel & Transport Details */}
              <div className="detail-card">
                <h3>Accommodation &amp; Transportation</h3>
                <div style={{ marginBottom: '1.25rem' }}>
                  <h4
                    style={{
                      fontSize: '0.98rem',
                      color: '#641E16',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      marginBottom: '0.65rem'
                    }}
                  >
                    <BedDouble size={17} /> Planned Heritage &amp; 3-Star Stays (Illustrative)
                  </h4>
                  <div style={{ display: 'grid', gap: '0.65rem' }}>
                    {tour.hotelDetails.map((h) => (
                      <div
                        key={h.city}
                        style={{
                          backgroundColor: '#FFF8EC',
                          padding: '0.85rem 1rem',
                          borderRadius: '10px',
                          border: '1px solid #E5D6BF',
                          fontSize: '0.88rem',
                          display: 'grid',
                          gap: '0.25rem'
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '0.5rem'
                          }}
                        >
                          <strong style={{ color: '#641E16' }}>{h.city}</strong>
                          <span style={{ fontWeight: 500, color: '#2B2118' }}>{h.stay}</span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.45rem 1rem',
                            fontSize: '0.8rem',
                            color: '#5C4B3B'
                          }}
                        >
                          <span>• {h.roomType}</span>
                          <span>• Meals: {h.meals}</span>
                          <span>• {h.proximity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4
                    style={{
                      fontSize: '0.98rem',
                      color: '#641E16',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      marginBottom: '0.4rem'
                    }}
                  >
                    <Bus size={17} /> Transportation Details
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: '#5C4B3B' }}>{tour.transportDetails}</p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="detail-card">
                <h3>Illustrative Price Breakdown</h3>
                <div style={{ display: 'grid', gap: '0.55rem' }}>
                  {tour.priceBreakdown.map((row) => (
                    <div
                      key={row.label}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        fontSize: '0.9rem',
                        paddingBottom: '0.45rem',
                        borderBottom: '1px dashed #E5D6BF'
                      }}
                    >
                      <span>{row.label}</span>
                      <strong>₹{row.amount.toLocaleString('en-IN')}</strong>
                    </div>
                  ))}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingTop: '0.35rem',
                      fontSize: '1.05rem',
                      color: '#641E16'
                    }}
                  >
                    <strong>Total Illustrative Estimate (Per Person)</strong>
                    <strong>₹{totalBreakdown.toLocaleString('en-IN')}</strong>
                  </div>
                </div>
              </div>

              {/* Important Travel Notes */}
              <div className="detail-card">
                <h3>Important Travel Notes</h3>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
                  {tour.importantNotes.map((note) => (
                    <li
                      key={note}
                      style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', fontSize: '0.89rem' }}
                    >
                      <AlertTriangle size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Booking Summary & Enquiry Sidebar */}
            <aside className="sticky-sidebar">
              <div
                className="detail-card"
                style={{
                  border: '1.5px solid #C69C45',
                  boxShadow: '0 14px 36px rgba(43, 33, 24, 0.1)'
                }}
              >
                <div
                  style={{
                    backgroundColor: '#641E16',
                    color: '#FFF8EC',
                    padding: '1.1rem 1.25rem',
                    borderRadius: '10px',
                    marginBottom: '1.25rem'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#DFBD72' }}>
                    {tour.duration}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.2rem' }}>
                    <strong style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.85rem' }}>
                      ₹{tour.startingPrice.toLocaleString('en-IN')}
                    </strong>
                    <span style={{ fontSize: '0.85rem', opacity: 0.85 }}>per person (indicative)</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.18rem' }}>Enquire for {tour.title}</h3>
                <EnquiryForm
                  preselectedYatra={tour.title}
                  showYatraSelect={false}
                  compact
                />
              </div>
            </aside>
          </div>

          {/* Other Heritage Circuits */}
          <div style={{ marginTop: '3.5rem' }}>
            <h2 style={{ fontSize: '1.85rem', color: '#641E16', marginBottom: '1.5rem' }}>
              Explore Other Heritage Tours
            </h2>
            <div className="grid-3">
              {otherTours.map((other) => (
                <article key={other.id} className="package-card">
                  <div className="package-card-media">
                    <SafeImage src={other.image} alt={other.title} />
                    <span className="package-badge-category">{other.region}</span>
                    <span className="package-badge-duration">
                      <Clock size={13} /> {other.duration}
                    </span>
                  </div>
                  <div className="package-card-body">
                    <h3 className="package-card-title">{other.title}</h3>
                    <p className="package-card-desc">{other.historicalBackground}</p>
                    <div className="package-card-footer">
                      <div>
                        <span className="price-label">Starting From</span>
                        <span className="price-value">
                          ₹{other.startingPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <Link to={`/heritage-tours/${other.id}`} className="btn btn-maroon btn-sm">
                        Explore Tour
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onPrev={() =>
          setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length)
        }
        onNext={() =>
          setLightboxIndex((prev) => (prev + 1) % lightboxImages.length)
        }
      />
    </>
  );
}
