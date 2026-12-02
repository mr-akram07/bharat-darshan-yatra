import {
  HeartHandshake,
  Compass,
  Eye,
  ShieldCheck,
  Award,
  Sparkles,
  Info
} from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { testimonials } from '../data/testimonials';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';
import SafeImage from '../components/SafeImage';

const teamProfiles = [
  {
    name: 'Acharya Vishwanath Mishra',
    role: 'Chief Pilgrimage Advisor (Illustrative Profile)',
    bio: 'Guides temple etiquette, panchang scheduling, and regional shrine protocols across North and South India circuits.',
    photo:
      'https://images.pexels.com/photos/40070817/pexels-photo-40070817.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Nandini Kulkarni',
    role: 'Senior Yatri Operations Lead (Illustrative Profile)',
    bio: 'Oversees elder-friendly hotel selection, sattvic catering standards, and emergency support protocols.',
    photo:
      'https://images.pexels.com/photos/38281680/pexels-photo-38281680/free-photo-of-portrait-of-woman-in-traditional-indian-attire.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'Vikramaditya Joshi',
    role: 'Himalayan Route Coordinator (Illustrative Profile)',
    bio: 'Specializes in Uttarakhand Char Dham logistics, weather contingency planning, and acclimatization pacing.',
    photo:
      'https://images.pexels.com/photos/28945957/pexels-photo-28945957/free-photo-of-smiling-man-in-traditional-indian-turban.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

const values = [
  {
    icon: HeartHandshake,
    title: 'Seva & Respect',
    desc: 'Every yatri—especially our elders—is welcomed with patience, empathy, and attentive care.'
  },
  {
    icon: ShieldCheck,
    title: 'Safety Without Compromise',
    desc: 'Mountain-experienced drivers, realistic trekking buffers, and verified stay partners.'
  },
  {
    icon: Compass,
    title: 'Authentic Cultural Depth',
    desc: 'Itineraries shaped around sacred aarti hours, local heritage, and unhurried darshan.'
  },
  {
    icon: Sparkles,
    title: 'Clear Transparency',
    desc: 'Honest communication on inclusions, official temple portals, and weather contingencies.'
  }
];

export default function About() {
  usePageMeta(
    'About Us & Testimonials',
    'Learn about Bharat Darshan Yatra, our pilgrimage mission, core values, illustrative team profiles, and sample devotee testimonials.'
  );

  return (
    <>
      <Hero
        compact
        image="https://images.pexels.com/photos/33290417/pexels-photo-33290417/free-photo-of-hawa-mahal-facade-in-jaipur-india.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Hawa Mahal sandstone facade in Jaipur"
        eyebrow="Our Purpose & People"
        title="About Bharat Darshan Yatra"
        subtitle="Dedicated to meaningful pilgrimage journeys and cultural heritage travel across incredible India."
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <Info size={18} style={{ color: '#D97706', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Illustrative Demo Content Notice:</strong> Team profiles, company milestones,
              and devotee testimonials on this page are illustrative sample content created for
              website demonstration and should not be read as verified commercial records or
              actual customer endorsements.
            </div>
          </div>

          <div
            className="grid-2"
            style={{
              gap: '2.5rem',
              alignItems: 'center'
            }}
          >
            <div>
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="Bridging Sacred Tradition With Thoughtful Travel"
                subtitle="Bharat Darshan Yatra was envisioned to transform stressful pilgrimage logistics into calm, deeply fulfilling spiritual journeys."
              />
              <p style={{ color: '#5C4B3B', marginBottom: '1rem' }}>
                For generations, families across India have dreamed of taking their parents and
                grandparents to Kashi, Ayodhya, Rameswaram, Tirumala, Vaishno Devi, and the
                Himalayan Char Dham. Yet coordinating permits, clean sattvic dining, mountain
                transport, and temple timings often becomes overwhelming.
              </p>
              <p style={{ color: '#5C4B3B' }}>
                Developed as a flagship travel platform concept for KeyCode Technology Pvt. Ltd.,
                Bharat Darshan Yatra brings together route clarity, safety checklists, and heritage
                storytelling in one refined experience.
              </p>
            </div>

            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="detail-card" style={{ marginBottom: 0 }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Compass size={20} color="#D97706" /> Our Mission
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#5C4B3B' }}>
                  To deliver safe, transparent, and culturally respectful pilgrimage and heritage
                  journeys where devotees of every age can focus wholeheartedly on prayer and
                  reflection.
                </p>
              </div>

              <div className="detail-card" style={{ marginBottom: 0 }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Eye size={20} color="#D97706" /> Our Vision
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#5C4B3B' }}>
                  To be India&apos;s most trusted spiritual and cultural travel companion—celebrating
                  sacred temples, timeless architecture, and responsible tourism across every
                  region.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Why Travel With Us */}
      <section className="section section-beige">
        <div className="container">
          <SectionHeading
            eyebrow="Our Values"
            title="Why Travel With Us"
            subtitle="Guiding principles that shape every itinerary, meal halt, and coordinator briefing."
          />

          <div className="grid-4">
            {values.map((val) => {
              const IconComp = val.icon;
              return (
                <article key={val.title} className="feature-card">
                  <div className="feature-icon-box">
                    <IconComp size={24} />
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </article>
              );
            })}
          </div>

          {/* Illustrative Achievements Strip */}
          <div
            style={{
              marginTop: '3rem',
              backgroundColor: '#641E16',
              color: '#FFF8EC',
              borderRadius: '16px',
              padding: '2rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '1.5rem',
              textAlign: 'center',
              border: '1px solid #C69C45'
            }}
          >
            <div>
              <Award size={26} color="#DFBD72" style={{ margin: '0 auto 0.4rem' }} />
              <strong style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.9rem', display: 'block' }}>
                6+ Circuits
              </strong>
              <span style={{ fontSize: '0.82rem', color: '#DFBD72' }}>
                Sacred Pilgrimage Routes (Showcase)
              </span>
            </div>
            <div>
              <strong style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.9rem', display: 'block', marginTop: '1.8rem' }}>
                4 Heritage Trails
              </strong>
              <span style={{ fontSize: '0.82rem', color: '#DFBD72' }}>
                UNESCO &amp; Royal Circuits (Showcase)
              </span>
            </div>
            <div>
              <strong style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.9rem', display: 'block', marginTop: '1.8rem' }}>
                25+ Shrines
              </strong>
              <span style={{ fontSize: '0.82rem', color: '#DFBD72' }}>
                Temples &amp; Ghats Covered (Showcase)
              </span>
            </div>
            <div>
              <strong style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.9rem', display: 'block', marginTop: '1.8rem' }}>
                100% Sattvic
              </strong>
              <span style={{ fontSize: '0.82rem', color: '#DFBD72' }}>
                Vegetarian Meal Focus (Illustrative)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team (Illustrative) */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Illustrative Profiles"
            title="Meet Our Yatra Team"
            subtitle="Sample coordinator roles demonstrating the guidance available on every Bharat Darshan Yatra."
          />

          <div className="grid-3">
            {teamProfiles.map((member) => (
              <article key={member.name} className="feature-card" style={{ textAlign: 'center' }}>
                <SafeImage
                  src={member.photo}
                  alt={member.name}
                  fallback="/fallback-avatar.svg"
                  style={{
                    width: '96px',
                    height: '96px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    margin: '0 auto 1rem',
                    border: '3px solid #C69C45'
                  }}
                />
                <h3>{member.name}</h3>
                <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#D97706', marginBottom: '0.6rem' }}>
                  {member.role}
                </p>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* All 6 Testimonials */}
      <section className="section section-beige">
        <div className="container">
          <SectionHeading
            eyebrow="Illustrative Demo Testimonials"
            title="Words From Fellow Devotees"
            subtitle="Six sample reviews illustrating family, senior citizen, and solo pilgrim journeys."
          />

          <div className="grid-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
