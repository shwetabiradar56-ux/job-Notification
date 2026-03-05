import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import './TopNavigation.css';

/**
 * Top Navigation Bar - Premium SaaS Design System
 * 
 * Links: Dashboard | Saved | Digest | Settings | Proof
 * Active link has deep red underline (#8B0000)
 */
export default function TopNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Dashboard' },
    { path: '/saved', label: 'Saved' },
    { path: '/digest', label: 'Digest' },
    { path: '/settings', label: 'Settings' },
    { path: '/proof', label: 'Proof' },
    { path: '/jt/07-test', label: 'Test Checklist' },
    { path: '/jt/08-ship', label: 'Ship' }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="top-navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <NavLink to="/" className="nav-brand-link">
            Job Notification Tracker
          </NavLink>
        </div>
        
        <button 
          className="nav-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
        </button>
        
        <ul className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.path} className="nav-item">
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
