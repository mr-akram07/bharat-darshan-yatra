import { useState } from 'react';
import {
  MapPin,
  Clock,
  Shirt,
  Gift,
  Train,
  Plane,
  Compass,
  ExternalLink,
  AlertCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { temples } from '../data/temples';
import Hero from '../components/Hero';
import SafeImage from '../components/SafeImage';

export default function TempleInfo() {
  usePageMeta(
    'Temple & Darshan Information',
    'Essential pilgrim reference for Kashi Vishwanath, Ram Mandir Ayodhya, Vaishno Devi, Tirupati Balaji, Kedarnath, and Badrinath with official portal links.'
  );

  const [expandedRules, setExpandedRules] = useState({});

  const toggleRules = (id) => {
    setExpandedRules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <Hero
        compact
        image="https://images.pexels.com/photos/38636300/pexels-photo-38636300/free-photo-of-scenic-view-of-badrinath-temple-in-the-himalayas.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Shri Badrinath Temple in the Himalayas"
        eyebrow="Pilgrim Reference Directory"
        title="Temple & Darshan Information"
        subtitle="Connectivity, dress code advisories, prasad guidelines, and official shrine links across India’s major pilgrimage temples."
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <AlertCircle size={18} style={{ color: '#D97706', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Official Policy Advisory:</strong> Temple darshan schedules, Aarti pass
              quotas, seasonal opening dates, and security rules change frequently. Always verify
              live guidelines with the official temple authority before travel using the official
              portal links provided on each card.
            </div>
          </div>

          <div style={{ display: 'grid', gap: '2rem' }}>
            {temples.map((temple) => {
              const isExpanded = Boolean(expandedRules[temple.id]);
              return (
                <article
                  key={temple.id}
                  id={temple.id}
                  className="temple-info-card"
                >
                  <div style={{ minHeight: '260px', backgroundColor: '#F4EBDD' }}>
                    <SafeImage
                      src={temple.image}
                      alt={temple.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>

                  <div style={{ padding: '1.65rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        marginBottom: '1rem'
                      }}
                    >
                      <div>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            color: '#B45309'
                          }}
                        >
                          <MapPin size={14} /> {temple.location}
                        </span>
                        <h2 style={{ fontSize: '1.55rem', color: '#641E16', marginTop: '0.2rem' }}>
                          {temple.name}
                        </h2>
                      </div>

                      <a
                        href={temple.officialWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-maroon btn-sm"
                      >
                        Official Portal <ExternalLink size={14} />
                      </a>
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
                        gap: '0.9rem',
                        marginBottom: '1rem',
                        fontSize: '0.88rem'
                      }}
                    >
                      <div style={{ backgroundColor: '#FFF8EC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E5D6BF' }}>
                        <strong style={{ color: '#641E16', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                          <Clock size={15} /> Darshan Timings (Indicative)
                        </strong>
                        <p style={{ color: '#5C4B3B' }}>{temple.darshanTimings}</p>
                      </div>

                      <div style={{ backgroundColor: '#FFF8EC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E5D6BF' }}>
                        <strong style={{ color: '#641E16', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                          <Clock size={15} /> Aarti Schedule (Indicative)
                        </strong>
                        <p style={{ color: '#5C4B3B' }}>{temple.aartiTimings}</p>
                      </div>

                      <div style={{ backgroundColor: '#FFF8EC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E5D6BF' }}>
                        <strong style={{ color: '#641E16', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                          <Shirt size={15} /> Dress Code
                        </strong>
                        <p style={{ color: '#5C4B3B' }}>{temple.dressCode}</p>
                      </div>

                      <div style={{ backgroundColor: '#FFF8EC', padding: '0.85rem', borderRadius: '10px', border: '1px solid #E5D6BF' }}>
                        <strong style={{ color: '#641E16', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                          <Gift size={15} /> Prasad Information
                        </strong>
                        <p style={{ color: '#5C4B3B' }}>{temple.prasadInfo}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn btn-maroon btn-sm"
                      aria-expanded={isExpanded}
                      onClick={() => toggleRules(temple.id)}
                    >
                      {isExpanded
                        ? 'Hide Connectivity & Temple Rules'
                        : 'Show How to Reach, Rules & Instructions'}
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>

                    {isExpanded && (
                      <div
                        style={{
                          marginTop: '1rem',
                          paddingTop: '1rem',
                          borderTop: '1px solid #E5D6BF',
                          display: 'grid',
                          gap: '0.65rem',
                          fontSize: '0.88rem',
                          color: '#2B2118'
                        }}
                      >
                        <p style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                          <Compass size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>
                            <strong>How to Reach:</strong> {temple.howToReach}
                          </span>
                        </p>
                        <p style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                          <Train size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>
                            <strong>Nearest Railway Station:</strong> {temple.nearestRailway}
                          </span>
                        </p>
                        <p style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                          <Plane size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>
                            <strong>Nearest Airport:</strong> {temple.nearestAirport}
                          </span>
                        </p>
                        <div>
                          <strong style={{ color: '#641E16' }}>Important Rules:</strong>
                          <ul style={{ paddingLeft: '1.25rem', marginTop: '0.3rem', color: '#5C4B3B' }}>
                            {temple.importantRules.map((rule) => (
                              <li key={rule}>{rule}</li>
                            ))}
                          </ul>
                        </div>
                        <p style={{ color: '#641E16', fontWeight: 500 }}>
                          <strong>Special Instructions:</strong> {temple.specialInstructions}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
