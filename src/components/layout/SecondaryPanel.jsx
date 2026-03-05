import './SecondaryPanel.css';

/**
 * Secondary Panel Component - Premium SaaS Design System
 * 
 * Secondary panel area (30% width)
 * Contains:
 * - Step explanation
 * - Copyable prompt box
 * - Buttons styled consistently
 */
export default function SecondaryPanel({ children, className = '' }) {
  return (
    <aside className={`secondary-panel ${className}`}>
      {children}
    </aside>
  );
}
