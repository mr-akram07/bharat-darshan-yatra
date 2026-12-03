import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  Hotel,
  Bus,
  Sparkles,
  BadgeIndianRupee,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import { packages } from '../data/packages';
import { temples } from '../data/temples';
import { departures } from '../data/departures';
import { testimonials } from '../data/testimonials';
import Hero from '../components/Hero';
import SearchFilter from '../components/SearchFilter';
import SectionHeading from '../components/SectionHeading';
import PackageCard from '../components/PackageCard';
import DepartureTable from '../components/DepartureTable';
import TestimonialCard from '../components/TestimonialCard';
import SafeImage from '../components/SafeImage';

const whyChooseItems = [
  {
    icon: ShieldCheck,
    title: 'Trusted Travel Assistance',
    desc: 'Thoughtful planning from pre-departure documentation checklists to on-ground support at major shrines.'
  },
  {
    icon: Users,
    title: 'Experienced Tour Coordinators',
    desc: 'Warm, attentive coordinators familiar with temple customs, local routes, and senior yatri pacing.'
  },
  {
    icon: Hotel,
    title: 'Comfortable Accommodation',
    desc: 'Clean, peaceful hotels and pilgrim lodges selected for proximity to ghats, corridors, and dining convenience.'
  },
  {
    icon: Bus,
    title: 'Safe Transportation',
    desc: 'Well-maintained AC vehicles and mountain-experienced hill drivers across Himalayan and plains circuits.'
  },
  {
    icon: Sparkles,
    title: 'Guided Darshan Assistance',
    desc: 'Clear guidance on temple dress codes, RFID cards, locker rules, and official online darshan portals.'
  },
  {
    icon: BadgeIndianRupee,
    title: 'Transparent Pricing',
    desc: 'Itemized inclusions, exclusions, and clear indicative breakdowns with zero hidden surprises.'
  }
];

const heroSlides = [
  {
    image:
      'https://images.pexels.com/photos/16152405/pexels-photo-16152405/free-photo-of-crowds-of-people-by-a-mountain-temple.jpeg?auto=compress&cs=tinysrgb&w=1400',
    location: 'Kedarnath Dham • Garhwal Himalayas',
    alt: 'Kedarnath Temple framed by Himalayan peaks'
  },
  {
    image:
      'https://images.pexels.com/photos/28819288/pexels-photo-28819288.jpeg?auto=compress&cs=tinysrgb&w=1400',
    location: 'Varanasi Ghats • Sacred Ganga Aarti',
    alt: 'Evening Ganga Aarti ceremony on Varanasi ghats'
  },
  {
    image:
      'https://images.pexels.com/photos/38636300/pexels-photo-38636300/free-photo-of-scenic-view-of-badrinath-temple-in-the-himalayas.jpeg?auto=compress&cs=tinysrgb&w=1400',
    location: 'Badrinath Dham • Chamoli, Uttarakhand',
    alt: 'Shri Badrinath Temple nestled in the Himalayas'
  },
  {
    image:
      'https://images.pexels.com/photos/39356962/pexels-photo-39356962/free-photo-of-illuminated-meenakshi-amman-temple-at-night.jpeg?auto=compress&cs=tinysrgb&w=1400',
    location: 'Meenakshi Amman Temple • Madurai',
    alt: 'Illuminated Meenakshi Amman Temple gopuram at night'
  },
  {
    image:
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=80',
    location: 'Taj Mahal • Golden Triangle Heritage',
    alt: 'Taj Mahal marble monument at dawn in Agra'
  }
];

export default function Home() {
  usePageMeta(
    'Home – Discover India’s Divine Soul',
    'Bharat Darshan Yatra offers curated Indian pilgrimage journeys, Char Dham yatras, temple darshan circuits, and heritage travel experiences.'
  );

  const navigate = useNavigate();
  const [yatraType, setYatraType] = useState('');
  const [travelMonth, setTravelMonth] = useState('');

  const handleHeroSearch = ({ yatraType: cat, travelMonth: month }) => {
    const params = new URLSearchParams();
    if (cat) params.set('category', cat);
    if (month) params.set('month', month);
    const query = params.toString();
    navigate(query ? `/yatra-packages?${query}` : '/yatra-packages');
  };

  const featuredPackages = packages.filter((pkg) => pkg.featured).slice(0, 4);
  const upcomingDepartures = departures.slice(0, 4);
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <>
      <Hero
        slides={heroSlides}
        eyebrow="Bharat Darshan Yatra • Sacred Pilgrimage & Heritage"
        title="Experience the Divine. Discover Incredible India."
        subtitle="Thoughtfully curated pilgrimage yatras, sacred temple circuits, and royal heritage journeys crafted for devotees, families, and senior travelers."
        primaryCta={{ to: '/yatra-packages', label: 'Explore Yatra Packages' }}
        secondaryCta={{ to: '/contact', label: 'Plan Your Journey' }}
      >
        <SearchFilter
          variant="hero"
          yatraType={yatraType}
          onYatraTypeChange={setYatraType}
          travelMonth={travelMonth}
          onTravelMonthChange={setTravelMonth}
          onHeroSearch={handleHeroSearch}
        />
      </Hero>

      {/* Section 2: Introduction */}
      <section className="section">
        <div className="container">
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
                eyebrow="Sacred Hospitality"
                title="Your Journey, Our Sacred Promise"
                subtitle="At Bharat Darshan Yatra, we believe a pilgrimage is far more than a travel itinerary—it is a lifelong prayer fulfilled with dignity, safety, and peace of mind."
              />
              <p style={{ color: '#5C4B3B', marginBottom: '1.25rem' }}>
                From the snow-kissed Himalayan valleys of Kedarnath and Badrinath to the eternal
                ghats of Kashi and the towering gopurams of Madurai and Tirumala, every route is
                paced around authentic temple rhythms, sattvic nourishment, and restful stays.
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn-maroon">
                  Our Story &amp; Values
                </Link>
                <Link to="/yatri-guide" className="btn btn-outline-maroon">
                  Read Yatri Safety Guide
                </Link>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem'
              }}
            >
              <div
                style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  aspectRatio: '3 / 4',
                  boxShadow: '0 10px 28px rgba(43,33,24,0.12)'
                }}
              >
                <SafeImage
                  src="https://images.pexels.com/photos/28819288/pexels-photo-28819288.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Evening Ganga Aarti in Varanasi"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  aspectRatio: '3 / 4',
                  marginTop: '1.75rem',
                  boxShadow: '0 10px 28px rgba(43,33,24,0.12)'
                }}
              >
                <SafeImage
                  src="https://images.pexels.com/photos/23914402/pexels-photo-23914402/free-photo-of-meenakshi-amman-temple.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Meenakshi Amman Temple Gopuram in Madurai"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Featured Yatra Packages */}
      <section className="section section-beige">
        <div className="container">
          <SectionHeading
            eyebrow="Curated Circuits"
            title="Featured Yatra Packages"
            subtitle="Handpicked sacred journeys with transparent pricing, sattvic meals, and attentive yatra coordinators."
          />

          <div className="grid-4">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/yatra-packages" className="btn btn-primary">
              View All 6 Yatra Packages
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Popular Temples */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Sacred Destinations"
            title="Revered Temples of Bharat"
            subtitle="Explore darshan etiquette, travel connectivity, and official shrine links before your pilgrimage."
          />

          <div className="grid-3">
            {temples.slice(0, 6).map((temple) => (
              <Link
                key={temple.id}
                to="/temple-info"
                className="temple-mini-card"
              >
                <SafeImage src={temple.image} alt={temple.name} />
                <div className="temple-mini-overlay">
                  <h3>{temple.shortName}</h3>
                  <div className="temple-mini-meta">
                    <span>
                      <MapPin size={13} />
                      {temple.location}
                    </span>
                    <span className="temple-mini-cta">
                      Darshan Info <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Upcoming Group Departures */}
      <section className="section section-beige">
        <div className="container">
          <SectionHeading
            eyebrow="Scheduled Batches (Illustrative)"
            title="Upcoming Group Departures"
            subtitle="Join fellow devotees on guided seasonal departures. Schedules and pricing shown below are illustrative demo data."
          />

          <DepartureTable departures={upcomingDepartures} />

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/departures" className="btn btn-outline-maroon">
              Explore Full Departure Calendar
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Why Choose Us */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The Bharat Darshan Difference"
            title="Why Choose Us"
            subtitle="Every itinerary is designed with devotion, elder-friendly pacing, and transparent communication."
          />

          <div className="grid-3">
            {whyChooseItems.map((item) => {
              const IconComp = item.icon;
              return (
                <article key={item.title} className="feature-card">
                  <div className="feature-icon-box">
                    <IconComp size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials */}
      <section className="section section-beige">
        <div className="container">
          <SectionHeading
            eyebrow="Devotee Stories (Illustrative Demo)"
            title="Reflections from Fellow Yatris"
            subtitle="Sample pilgrim experiences illustrating our service standards across North and South India."
          />

          <div className="grid-3">
            {featuredTestimonials.map((item) => (
              <TestimonialCard key={item.id} testimonial={item} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
            <Link to="/about" className="btn btn-maroon">
              Read More About Us &amp; Testimonials
            </Link>
          </div>
        </div>
      </section>

      {/* Section 8: CTA Banner */}
      <section className="section section-maroon">
        <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <span className="section-eyebrow">Begin With Devotion</span>
          <h2 style={{ color: '#FFF8EC', fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
            Your Spiritual Journey Begins Here
          </h2>
          <p style={{ color: 'rgba(255,248,236,0.88)', marginBottom: '1.85rem' }}>
            Planning a Char Dham pilgrimage for elders, a family Kashi–Ayodhya yatra, or a cultural
            heritage tour? Share your preferred dates and receive a tailored itinerary plan.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary">
              Plan Your Yatra Now
            </Link>
            <Link to="/offers" className="btn btn-outline-light">
              View Seasonal Offers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
