import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ShieldAlert } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.9rem' }}>
              <span className="brand-mark" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L14.8 7.8H9.2L12 2Z" fill="#D97706" />
                  <path d="M7 9.5H17L19.5 14.5H4.5L7 9.5Z" fill="#FFF8EC" />
                  <path d="M3.5 16H20.5V19.5C20.5 20.3 19.8 21 19 21H5C4.2 21 3.5 20.3 3.5 19.5V16Z" fill="#C69C45" />
                </svg>
              </span>
              <div>
                <h3 style={{ color: '#FFF8EC', fontSize: '1.2rem' }}>Bharat Darshan Yatra</h3>
                <p style={{ fontSize: '0.75rem', color: '#DFBD72', letterSpacing: '0.08em' }}>
                  DISCOVER INDIA&apos;S DIVINE SOUL
                </p>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'rgba(255,248,236,0.78)', marginBottom: '1rem' }}>
              Thoughtfully curated pilgrimage yatras, sacred temple circuits, and cultural heritage
              journeys across India—crafted for families, devotees, and senior travelers.
            </p>
            <p
              style={{
                fontSize: '0.76rem',
                backgroundColor: 'rgba(255,248,236,0.08)',
                border: '1px solid rgba(198,156,69,0.35)',
                padding: '0.55rem 0.75rem',
                borderRadius: '8px',
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'flex-start'
              }}
            >
              <ShieldAlert size={16} style={{ flexShrink: 0, color: '#DFBD72', marginTop: '2px' }} />
              <span>
                Static showcase for KeyCode Technology Pvt. Ltd. All prices, departures, and
                contact details are illustrative demo data.
              </span>
            </p>
          </div>

          <div>
            <h4 className="footer-title">Explore</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/yatra-packages">Yatra Packages</Link></li>
              <li><Link to="/heritage-tours">Heritage Tours</Link></li>
              <li><Link to="/departures">Group Departures</Link></li>
              <li><Link to="/temple-info">Temple &amp; Darshan Info</Link></li>
              <li><Link to="/yatri-guide">Yatri Guide &amp; FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Popular Yatras</h4>
            <ul className="footer-links">
              <li><Link to="/package/char-dham-yatra">Char Dham Yatra</Link></li>
              <li><Link to="/package/varanasi-ayodhya-yatra">Varanasi–Ayodhya Yatra</Link></li>
              <li><Link to="/package/mathura-vrindavan-yatra">Mathura–Vrindavan Yatra</Link></li>
              <li><Link to="/package/vaishno-devi-yatra">Vaishno Devi Yatra</Link></li>
              <li><Link to="/package/tirupati-balaji-darshan">Tirupati Balaji Darshan</Link></li>
              <li><Link to="/package/rameswaram-madurai-yatra">Rameswaram–Madurai Yatra</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Demo Contact Info</h4>
            <ul className="footer-links" style={{ gap: '0.75rem' }}>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ color: '#DFBD72', flexShrink: 0, marginTop: '3px' }} />
                <span>Gorakhpur, Uttar Pradesh, India (Illustrative Location)</span>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'center' }}>
                <Phone size={16} style={{ color: '#DFBD72', flexShrink: 0 }} />
                <span>+91 90000 00000 (Demo Placeholder)</span>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'center' }}>
                <Mail size={16} style={{ color: '#DFBD72', flexShrink: 0 }} />
                <span>info@bharatdarshanyatra.example</span>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'center' }}>
                <Clock size={16} style={{ color: '#DFBD72', flexShrink: 0 }} />
                <span>Mon – Sat, 9:00 AM – 6:00 PM</span>
              </li>
            </ul>
            <div className="footer-cta-row" style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <Link to="/offers" className="btn btn-primary btn-sm">View Offers</Link>
              <Link to="/contact" className="btn btn-outline-light btn-sm">Enquire Now</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Bharat Darshan Yatra • Developed by{' '}
            <strong style={{ color: '#DFBD72', fontWeight: 600 }}>Mohd Akram</strong> for KeyCode
            Technology Pvt. Ltd.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <Link to="/gallery">Photo Gallery</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Booking Enquiry</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
