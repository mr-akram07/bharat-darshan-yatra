import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Compass, ChevronDown } from 'lucide-react';
import { packages } from '../data/packages';

const navItems = [
  { to: '/', label: 'Home' },
  { type: 'dropdown', label: 'Packages' },
  { to: '/heritage-tours', label: 'Heritage Tours' },
  { to: '/departures', label: 'Departures' },
  { to: '/temple-info', label: 'Temple Info' },
  { to: '/yatri-guide', label: 'Yatri Guide' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/offers', label: 'Offers' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobilePkgOpen, setMobilePkgOpen] = useState(false);
  const { pathname } = useLocation();
  const dropdownRef = useRef(null);

  const isPackagesActive =
    pathname === '/yatra-packages' || pathname.startsWith('/package/');

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setMobilePkgOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="navbar-header">
      <div className="navbar-inner">
        <Link to="/" className="brand-logo" aria-label="Bharat Darshan Yatra Home">
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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
            {navItems.map((item) => {
              if (item.type === 'dropdown') {
                return (
                  <li
                    key="packages-dropdown"
                    ref={dropdownRef}
                    className={`nav-dropdown ${dropdownOpen ? 'open' : ''}`}
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      className={`nav-link nav-dropdown-trigger ${
                        isPackagesActive ? 'active' : ''
                      }`}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={14}
                        className={`nav-caret ${dropdownOpen ? 'rotated' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <div className="nav-dropdown-menu" role="menu">
                      <Link
                        to="/yatra-packages"
                        className="nav-dropdown-item nav-dropdown-all"
                        role="menuitem"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <span>All Yatra Packages</span>
                        <span className="nav-dropdown-meta">View All 6</span>
                      </Link>
                      <div className="nav-dropdown-divider" />
                      {packages.map((pkg) => (
                        <Link
                          key={pkg.id}
                          to={`/package/${pkg.id}`}
                          className={`nav-dropdown-item ${
                            pathname === `/package/${pkg.id}` ? 'current' : ''
                          }`}
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <span>{pkg.title}</span>
                          <span className="nav-dropdown-meta">
                            {pkg.nights}N / {pkg.days}D
                          </span>
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="btn btn-primary nav-cta-desktop">
            <Compass size={14} />
            Plan Yatra
          </Link>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `mobile-nav-link ${isActive ? 'active' : ''}`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="mobile-nav-accordion">
              <button
                type="button"
                className={`mobile-nav-link mobile-nav-trigger ${
                  isPackagesActive ? 'active' : ''
                }`}
                aria-expanded={mobilePkgOpen}
                onClick={() => setMobilePkgOpen((prev) => !prev)}
              >
                <span>Yatra Packages</span>
                <ChevronDown
                  size={16}
                  className={`nav-caret ${mobilePkgOpen ? 'rotated' : ''}`}
                />
              </button>

              {mobilePkgOpen && (
                <div className="mobile-submenu">
                  <NavLink
                    to="/yatra-packages"
                    className={({ isActive }) =>
                      `mobile-submenu-link ${isActive ? 'active' : ''}`
                    }
                  >
                    All Yatra Packages (6)
                  </NavLink>
                  {packages.map((pkg) => (
                    <NavLink
                      key={pkg.id}
                      to={`/package/${pkg.id}`}
                      className={({ isActive }) =>
                        `mobile-submenu-link ${isActive ? 'active' : ''}`
                      }
                    >
                      {pkg.title} ({pkg.nights}N/{pkg.days}D)
                    </NavLink>
                  ))}
                </div>
              )}
            </li>

            {navItems
              .filter((item) => item.to && item.to !== '/')
              .map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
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
            <Compass size={16} />
            Plan Your Yatra
          </Link>
        </nav>
      </div>
    </header>
  );
}
