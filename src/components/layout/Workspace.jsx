import './Workspace.css';

/**
 * Workspace Component - Premium SaaS Design System
 * 
 * Primary workspace area (70% width)
 * Clean cards, predictable components, no crowding
 */
export default function Workspace({ children, className = '' }) {
  return (
    <main className={`workspace ${className}`}>
      {children}
    </main>
  );
}
