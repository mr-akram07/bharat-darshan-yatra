import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import { usePageMeta } from '../utils/usePageMeta';

export default function NotFound() {
  usePageMeta('404 – Page Not Found', 'The requested page on Bharat Darshan Yatra could not be found.');

  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: '640px', padding: '2rem 1rem' }}>
        <span className="section-eyebrow">404 • Route Not Found</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)', color: '#641E16', marginBottom: '0.75rem' }}>
          Sacred Path Not Found
        </h1>
        <p style={{ color: '#5C4B3B', marginBottom: '2rem' }}>
          The page you are looking for may have moved or does not exist. Let us guide you back to
          our pilgrimage circuits and temple directory.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary">
            <Home size={17} />
            Back to Home
          </Link>
          <Link to="/yatra-packages" className="btn btn-outline-maroon">
            <Compass size={17} />
            Explore Yatra Packages
          </Link>
        </div>
      </div>
    </section>
  );
}
