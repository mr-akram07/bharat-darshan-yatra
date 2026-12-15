import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Building2, AlertCircle } from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';
import Hero from '../components/Hero';
import EnquiryForm from '../components/EnquiryForm';

export default function Contact() {
  usePageMeta(
    'Booking Enquiry & Contact',
    'Submit a demo yatra booking enquiry or view placeholder contact information for Bharat Darshan Yatra.'
  );

  const [searchParams] = useSearchParams();
  const yatraParam = searchParams.get('yatra') || '';
  const dateParam = searchParams.get('date') || '';
  const couponParam = searchParams.get('coupon') || '';

  const prefilledNote = [
    dateParam ? `Enquiry for scheduled departure on ${dateParam}.` : '',
    couponParam
      ? `Applying promo code: ${couponParam}${
          couponParam === 'GROUP15' ? ' (group of 6+ travelers).' : '.'
        }`
      : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <Hero
        compact
        image="https://images.pexels.com/photos/19019326/pexels-photo-19019326/free-photo-of-people-at-shree-badrinath-temple-in-india.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Devotees gathered in front of Shri Badrinath Temple"
        eyebrow="Plan Your Sacred Journey"
        title="Booking Enquiry & Contact"
        subtitle="Share your preferred yatra, travel month, and group size below. Enquiries are sent via Web3Forms for follow-up."
      />

      <section className="section">
        <div className="container">
          <div className="notice-banner">
            <AlertCircle size={18} style={{ color: '#D97706', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Enquiry & Office Details Notice:</strong> Both the contact form and package
              booking forms submit enquiries through Web3Forms (once configured via{' '}
              <code>VITE_WEB3FORMS_ACCESS_KEY</code>) without storing data in a backend database or
              confirming automatic bookings. Sample office contact details shown below are
              placeholder content and should be updated with verified company details before
              commercial launch.
            </div>
          </div>

          <div className="detail-layout">
            <div className="detail-card">
              <h3>Send a Yatra Enquiry</h3>
              <p style={{ fontSize: '0.9rem', color: '#5C4B3B', marginBottom: '1.25rem' }}>
                Fields marked with * are required. Indian mobile numbers are validated for 10
                digits.
              </p>

              <EnquiryForm
                preselectedYatra={yatraParam}
                preselectedDateNote={prefilledNote}
                showYatraSelect
              />
            </div>

            <aside>
              <div className="detail-card" style={{ borderColor: '#C69C45' }}>
                <h3>Sample Office Details</h3>
                <p
                  style={{
                    fontSize: '0.78rem',
                    backgroundColor: '#FEF3C7',
                    color: '#92400E',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '8px',
                    marginBottom: '1.15rem',
                    fontWeight: 500
                  }}
                >
                  Placeholder contact information for demonstration purposes only—replace with
                  verified office details prior to launch.
                </p>

                <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem', fontSize: '0.92rem' }}>
                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <Building2 size={18} color="#641E16" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <strong style={{ display: 'block', color: '#641E16' }}>Company</strong>
                      <span>Bharat Darshan Yatra (KeyCode Technology Pvt. Ltd.)</span>
                    </div>
                  </li>

                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <MapPin size={18} color="#641E16" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <strong style={{ display: 'block', color: '#641E16' }}>Address</strong>
                      <span>Gorakhpur, Uttar Pradesh, India (Sample Location)</span>
                    </div>
                  </li>

                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <Phone size={18} color="#641E16" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <strong style={{ display: 'block', color: '#641E16' }}>Phone</strong>
                      <span>+91 90000 00000 (demo placeholder)</span>
                    </div>
                  </li>

                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <Mail size={18} color="#641E16" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <strong style={{ display: 'block', color: '#641E16' }}>Email</strong>
                      <a
                        href="mailto:info@bharatdarshanyatra.example"
                        style={{ color: '#B45309', textDecoration: 'underline' }}
                      >
                        info@bharatdarshanyatra.example
                      </a>
                    </div>
                  </li>

                  <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <Clock size={18} color="#641E16" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <strong style={{ display: 'block', color: '#641E16' }}>Working Hours</strong>
                      <span>Monday – Saturday, 9:00 AM – 6:00 PM</span>
                    </div>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
