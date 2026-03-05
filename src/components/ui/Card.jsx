import './Card.css';

/**
 * Card Component - Premium SaaS Design System
 * 
 * Features:
 * - Subtle border, no drop shadows
 * - Clean, predictable design
 */
export default function Card({
  children,
  title,
  subtitle,
  footer,
  className = '',
  ...props
}) {
  return (
    <div className={`card ${className}`} {...props}>
      {(title || subtitle) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      )}
      
      <div className="card-content">
        {children}
      </div>
      
      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}
    </div>
  );
}
