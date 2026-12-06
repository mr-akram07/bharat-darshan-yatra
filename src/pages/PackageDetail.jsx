import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Star,
  Check,
  XCircle,
  BedDouble,
  Bus,
  AlertTriangle,
  Sparkles
} from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { packages } from '../data/packages';
import Breadcrumb from '../components/Breadcrumb';
import Itinerary from '../components/Itinerary';
import EnquiryForm from '../components/EnquiryForm';
import PackageCard from '../components/PackageCard';
import SafeImage from '../components/SafeImage';

export default function PackageDetail() {
  const { id } = useParams();
  const pkg = packages.find((item) => item.id === id || item.slug === id);

  usePageMeta(
    pkg ? pkg.title : 'Package Not Found',
    pkg
      ? `${pkg.title} (${pkg.duration}) – ${pkg.shortDescription}`
      : 'Requested pilgrimage package was not found.'
  );

  if (!pkg) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '620px' }}>
          <h1 style={{ fontSize: '2.2rem', color: '#641E16', marginBottom: '0.75rem' }}>
            Yatra Package Not Found
          </h1>
          <p style={{ color: '#5C4B3B', marginBottom: '1.5rem' }}>
            We could not locate a pilgrimage package matching &ldquo;{id}&rdquo;. Please explore
            our six curated yatra packages below.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/yatra-packages" className="btn btn-primary">
              Browse All Yatra Packages
            </Link>
            <Link to="/" className="btn btn-outline-maroon">
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const relatedPackages = packages
    .filter((item) => item.id !== pkg.id)
    .slice(0, 3);

  const totalBreakdown = pkg.priceBreakdown.reduce((sum, row) => sum + row.amount, 0);

  return (
    <>
      <section className="hero-section compact">
        <SafeImage
          src={pkg.image}
          alt={pkg.title}
          className="hero-bg-img"
          loading="eager"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container hero-content">
          <span className="hero-eyebrow">{pkg.category}</span>
          <h1 className="hero-title">{pkg.title}</h1>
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
              <Clock size={16} color="#DFBD72" /> {pkg.duration}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={16} color="#DFBD72" /> {pkg.route}
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Breadcrumb
            items={[
              { label: 'Yatra Packages', to: '/yatra-packages' },
              { label: pkg.title }
            ]}
          />

          <div className="detail-layout">
            {/* Main Content Column */}
            <div>
              {/* Overview & Illustrative Rating */}
              <div className="detail-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    marginBottom: '1rem'
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      backgroundColor: '#FFF8EC',
                      border: '1px solid #C69C45',
                      padding: '0.35rem 0.75rem',
                      borderRadius: '8px',
                      fontSize: '0.84rem'
                    }}
                  >
                    <Star size={15} fill="#D97706" color="#D97706" />
                    <strong>{pkg.illustrativeRating} / 5</strong>
                    <span style={{ color: '#5C4B3B' }}>
                      ({pkg.illustrativeReviews} illustrative demo reviews)
                    </span>
                  </div>

                  <div>
                    <span className="price-label">Starting Price</span>
                    <span className="price-value">
                      ₹{pkg.startingPrice.toLocaleString('en-IN')}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: '#5C4B3B' }}> / person</span>
                  </div>
                </div>

                <p style={{ color: '#2B2118', marginBottom: '1rem' }}>{pkg.shortDescription}</p>
                <p style={{ fontSize: '0.9rem', color: '#5C4B3B' }}>
                  <strong>Circuit Route:</strong> {pkg.route}
                </p>
              </div>

              {/* Temples & Highlights */}
              <div className="detail-card">
                <h3>Temples &amp; Sacred Sites Covered</h3>
                <ul className="package-highlights-list" style={{ marginBottom: '1.25rem' }}>
                  {pkg.temples.map((temple) => (
                    <li key={temple} className="package-highlight-chip">
                      {temple}
                    </li>
                  ))}
                </ul>

                <h3 style={{ marginTop: '0.5rem' }}>Package Highlights</h3>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.55rem' }}>
                  {pkg.highlights.map((item) => (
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

              {/* Day-wise Itinerary */}
              <div className="detail-card">
                <h3>Day-Wise Itinerary ({pkg.duration})</h3>
                <Itinerary items={pkg.itinerary} />
              </div>

              {/* Inclusions & Exclusions */}
              <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                <div className="detail-card" style={{ marginBottom: 0 }}>
                  <h3>Inclusions</h3>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
                    {pkg.inclusions.map((inc) => (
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
                    {pkg.exclusions.map((exc) => (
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
                    <BedDouble size={17} /> Planned Hotel Categories (Illustrative)
                  </h4>
                  <div style={{ display: 'grid', gap: '0.65rem' }}>
                    {pkg.hotelDetails.map((h) => (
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
                        {(h.roomType || h.meals || h.proximity) && (
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '0.45rem 1rem',
                              fontSize: '0.8rem',
                              color: '#5C4B3B'
                            }}
                          >
                            {h.roomType && <span>• {h.roomType}</span>}
                            {h.meals && <span>• Meals: {h.meals}</span>}
                            {h.proximity && <span>• {h.proximity}</span>}
                          </div>
                        )}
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
                  <p style={{ fontSize: '0.9rem', color: '#5C4B3B' }}>{pkg.transportDetails}</p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="detail-card">
                <h3>Illustrative Price Breakdown</h3>
                <div style={{ display: 'grid', gap: '0.55rem' }}>
                  {pkg.priceBreakdown.map((row) => (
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
                  {pkg.importantNotes.map((note) => (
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
                    {pkg.duration}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.2rem' }}>
                    <strong style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.85rem' }}>
                      ₹{pkg.startingPrice.toLocaleString('en-IN')}
                    </strong>
                    <span style={{ fontSize: '0.85rem', opacity: 0.85 }}>per person (indicative)</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.2rem' }}>Enquire for {pkg.title}</h3>
                <EnquiryForm
                  preselectedYatra={pkg.title}
                  showYatraSelect={false}
                  compact
                />
              </div>
            </aside>
          </div>

          {/* Related Packages */}
          <div style={{ marginTop: '3.5rem' }}>
            <h2 style={{ fontSize: '1.85rem', color: '#641E16', marginBottom: '1.5rem' }}>
              Other Sacred Yatra Packages
            </h2>
            <div className="grid-3">
              {relatedPackages.map((rel) => (
                <PackageCard key={rel.id} pkg={rel} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
