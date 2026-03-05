import './ContextHeader.css';

/**
 * Context Header Component - Premium SaaS Design System
 * 
 * Features:
 * - Large serif headline
 * - One-line subtext
 * - Clear purpose
 * - No hype language
 */
export default function ContextHeader({ title, subtitle }) {
  return (
    <div className="context-header">
      <h2 className="context-header-title">{title}</h2>
      {subtitle && (
        <p className="context-header-subtitle">{subtitle}</p>
      )}
    </div>
  );
}
