import './Toast.css';

/**
 * Toast Notification Component - Premium SaaS Design System
 * 
 * Non-blocking notification that auto-dismisses.
 */
export default function Toast({ message, onClose }) {
  return (
    <div className="toast-container">
      <div className="toast-notification">
        <span className="toast-message">{message}</span>
        <button className="toast-close" onClick={onClose} aria-label="Close notification">
          ×
        </button>
      </div>
    </div>
  );
}
