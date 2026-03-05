import './PlaceholderPage.css';

/**
 * Placeholder Page Component - Premium SaaS Design System
 * 
 * Shows:
 * - Large serif heading with page name
 * - Muted subtext: "This section will be built in the next step."
 */
export default function PlaceholderPage({ title, subtitle }) {
  return (
    <div className="placeholder-page">
      <div className="placeholder-content">
        <h1 className="placeholder-title">{title}</h1>
        <p className="placeholder-subtitle">
          {subtitle || 'This section will be built in the next step.'}
        </p>
      </div>
    </div>
  );
}
