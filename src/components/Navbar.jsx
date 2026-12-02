import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Compass } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/yatra-packages', label: 'Yatra Packages' },
  { to: '/heritage-tours', label: 'Heritage Tours' },
  { to: '/departures', label: 'Group Departures' },
  { to: '/temple-info', label: 'Temple Info' },
  { to: '/yatri-guide', label: 'Yatri Guide' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/offers', label: 'Offers' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="navbar-header">
      <div className="navbar-inner">
        <Link to="/" className="brand-logo" aria-label="Bharat Darshan Yatra Home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.8 7.8H9.2L12 2Z" fill="#D97706" />
              <path d="M7 9.5H17L19.5 14.5H4.5L7 9.5Z" fill="#FFF8EC" />
              <path d="M3.5 16H20.5V19.5C20.5 20.3 19.8 21 19 21H5C4.2 21 3.5 20.3 3.5 19.5V16Z" fill="#C69C45" />
              <path d="M10 21V17.5C10 16.4 10.9 15.5 12 15.5C13.1 15.5 14 16.4 14 17.5V21H10Z" fill="#641E16" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-name">Bharat Darshan Yatra</span>
            <span className="brand-tagline">Discover India&apos;s Divine Soul</span>
          </span>
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links-desktop">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="btn btn-primary btn-sm nav-cta-desktop">
            <Compass size={16} />
            Plan Your Yatra
          </Link>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `mobile-nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            <Compass size={17} />
            Plan Your Yatra
          </Link>
        </nav>
      </div>
    </header>
  );
}
