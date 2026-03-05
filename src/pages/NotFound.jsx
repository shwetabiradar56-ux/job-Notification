import { Link } from 'react-router-dom';
import './NotFound.css';

/**
 * 404 Not Found Page - Premium SaaS Design System
 * 
 * Shows:
 * - "Page Not Found"
 * - Subtext: "The page you are looking for does not exist."
 * - Never shows blank screen
 */
export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-subtitle">
          The page you are looking for does not exist.
        </p>
        <Link to="/" className="not-found-link">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
