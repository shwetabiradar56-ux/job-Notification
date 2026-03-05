import './Button.css';

/**
 * Button Component - Premium SaaS Design System
 * 
 * Variants:
 * - primary: Solid deep red (#8B0000) for primary actions
 * - secondary: Outlined for secondary actions
 * 
 * Sizes:
 * - sm: Small button
 * - base: Default size
 * - lg: Large button
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'base',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = `btn btn-${variant} btn-${size} ${className}`.trim();
  
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && <span className="btn-loading-spinner">Loading...</span>}
      {children}
    </button>
  );
}
