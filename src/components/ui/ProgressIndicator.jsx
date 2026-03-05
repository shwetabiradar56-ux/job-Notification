import './ProgressIndicator.css';

/**
 * Progress Indicator Component - Premium SaaS Design System
 * 
 * Displays: Step X / Y
 */
export default function ProgressIndicator({ current, total }) {
  return (
    <div className="progress-indicator">
      <span className="progress-label">Step</span>
      <span className="progress-current">{current}</span>
      <span className="progress-separator">/</span>
      <span className="progress-total">{total}</span>
    </div>
  );
}
