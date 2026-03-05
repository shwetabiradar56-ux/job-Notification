import './Badge.css';

/**
 * Badge Component - Premium SaaS Design System
 * 
 * Variants:
 * - default: Gray badge
 * - success: Muted green
 * - warning: Muted amber
 * - error: Deep red
 */
export default function Badge({
  children,
  variant = 'default',
  size = 'base',
  className = '',
  ...props
}) {
  return (
    <span
      className={`badge badge-${variant} badge-${size} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
