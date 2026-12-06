import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, Tag, Users, Award, Info, ArrowRight } from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import Hero from '../components/Hero';
import OfferCountdown from '../components/OfferCountdown';

const offersData = [
  {
    id: 'senior-special',
    badge: '10% OFF',
    title: 'Senior Citizen Special',
    coupon: 'SENIOR10',
    validity: 'Illustrative validity: Bookings made up to 30 Jun 2027',
    icon: Award,
    summary:
      'Designed for respected senior yatris aged 60 and above, honoring comfort-paced itineraries and assisted darshan guidance.',
    terms: [
      'Applicable for travelers aged 60+ years with valid government photo ID & age proof.',
      'Valid on base tariffs across all 6 pilgrimage circuits and all 4 heritage tours (excludes flights, rail, and helicopter tickets).',
      'Senior yatris joining high-altitude Himalayan circuits (Char Dham / Kedarnath) must follow Yatri Guide medical clearance & acclimatization guidelines.',
      'Cannot be combined with other promotional coupon codes; illustrative demo offer subject to company confirmation.'
    ]
  },
  {
    id: 'group-special',
    badge: '15% OFF',
    title: 'Group Booking Special',
    coupon: 'GROUP15',
    validity: 'Minimum group size: 6 persons • Illustrative validity: Up to 31 Jul 2027',
    icon: Users,
    summary:
      'Gather extended family, temple mandals, or community groups of six or more yatris to unlock dedicated savings and group coordination.',
    terms: [
      'Minimum 6 full-paying persons traveling together on the same itinerary and dates.',
      'Valid for both customized private family groups and scheduled group departure batches.',
      'Applies to standard package base tariffs (includes twin/triple stay + daily breakfast & dinner; excludes lunches and temple passes).',
      'Cannot be combined with other offers; illustrative demo offer subject to company confirmation.'
    ]
  },
  {
    id: 'early-bird',
    badge: '12% OFF',
    title: 'Early Bird Booking',
    coupon: 'EARLY12',
    validity: 'Advance bookings 60+ days prior • Target: 31 Mar 2027',
    icon: Tag,
    hasCountdown: true,
    countdownTarget: '2027-03-31T23:59:59+05:30',
    summary:
      'Plan your 2027 pilgrimage or heritage tour 60 to 120 days ahead to secure preferred hotels, timely darshan portal slots, and advance savings.',
    terms: [
      'Applicable on advance bookings confirmed at least 60 days prior to departure (ideal 60–120 days ahead per our Yatri Guide).',
      'Valid across all 6 pilgrimage packages and all 4 heritage tours.',
      'Excludes Char Dham helicopter tickets, pony/palki charges, and official temple darshan pass fees (TTD/Sugam/Shrine Board).',
      'Cannot be combined with other offers; illustrative demo offer subject to seasonal availability and office confirmation.'
    ]
  }
];

function copyTextWithFallback(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textarea);
      resolve();
    } catch (err) {
      document.body.removeChild(textarea);
      reject(err);
    }
  });
}

export default function Offers() {
  usePageMeta(
    'Seasonal Yatra Offers',
    'Explore illustrative Senior Citizen, Group Booking, and Early Bird promotional yatra offers with coupon copying.'
  );

  const [copiedId, setCopiedId] = useState('');

  const handleCopy = async (offer) => {
    try {
      await copyTextWithFallback(offer.coupon);
      setCopiedId(offer.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === offer.id ? '' : prev));
      }, 2400);
    } catch {
      setCopiedId('');
    }
  };

  return (
    <>
      <Hero
        compact
        image="https://images.pexels.com/photos/39947188/pexels-photo-39947188/free-photo-of-prem-mandir-at-night-with-illuminated-architecture.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Prem Mandir illuminated in Vrindavan"
        eyebrow="Pilgrim Privileges"
        title="Special Yatra Offers"
        subtitle="Thoughtful savings for senior citizens, spiritual travel groups, and early planners."
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} style={{ color: '#D97706', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Illustrative Demonstration Offers:</strong> All coupon codes, percentage
              discounts, validity dates, and countdown timers below are illustrative demonstration
              offers subject to direct company confirmation. Before booking high-altitude yatras,
              please review our{' '}
              <Link
                to="/yatri-guide"
                style={{ color: '#641E16', fontWeight: 600, textDecoration: 'underline' }}
              >
                Yatri Safety Guide &amp; FAQs
              </Link>
              .
            </div>
          </div>

          <div className="grid-3">
            {offersData.map((offer) => {
              const IconComp = offer.icon;
              const isCopied = copiedId === offer.id;

              return (
                <article
                  key={offer.id}
                  className="package-card"
                  style={{ padding: '1.6rem', display: 'flex', flexDirection: 'column' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem'
                    }}
                  >
                    <div className="feature-icon-box" style={{ marginBottom: 0 }}>
                      <IconComp size={24} />
                    </div>
                    <span
                      style={{
                        backgroundColor: '#641E16',
                        color: '#FFF8EC',
                        padding: '0.35rem 0.85rem',
                        borderRadius: '8px',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        border: '1px solid #C69C45'
                      }}
                    >
                      {offer.badge}
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.45rem', color: '#641E16', marginBottom: '0.35rem' }}>
                    {offer.title}
                  </h2>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#B45309', marginBottom: '0.75rem' }}>
                    {offer.validity}
                  </p>
                  <p style={{ fontSize: '0.9rem', color: '#5C4B3B', marginBottom: '1rem' }}>
                    {offer.summary}
                  </p>

                  {offer.hasCountdown && (
                    <OfferCountdown
                      targetDate={offer.countdownTarget}
                      label="Early Bird Window Closes In"
                    />
                  )}

                  {/* Coupon Copy Box */}
                  <div
                    style={{
                      backgroundColor: '#FFF8EC',
                      border: '1.5px dashed #C69C45',
                      borderRadius: '10px',
                      padding: '0.75rem 0.95rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      marginBottom: '1rem'
                    }}
                  >
                    <div>
                      <span style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', color: '#5C4B3B' }}>
                        Promo Code
                      </span>
                      <strong style={{ fontSize: '1.1rem', letterSpacing: '0.08em', color: '#641E16' }}>
                        {offer.coupon}
                      </strong>
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleCopy(offer)}
                    >
                      {isCopied ? <Check size={15} /> : <Copy size={15} />}
                      {isCopied ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>

                  <div style={{ marginBottom: '1.25rem', flex: 1 }}>
                    <h3 style={{ fontSize: '0.92rem', color: '#2B2118', marginBottom: '0.45rem' }}>
                      Terms &amp; Conditions
                    </h3>
                    <ul
                      style={{
                        paddingLeft: '1.1rem',
                        fontSize: '0.82rem',
                        color: '#5C4B3B',
                        display: 'grid',
                        gap: '0.3rem'
                      }}
                    >
                      {offer.terms.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/contact?coupon=${encodeURIComponent(offer.coupon)}`}
                    className="btn btn-outline-maroon"
                    style={{ width: '100%' }}
                  >
                    Enquire With {offer.coupon}
                    <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
