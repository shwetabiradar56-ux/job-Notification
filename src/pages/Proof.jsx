import './EmptyState.css';

/**
 * Proof Page - Job Notification Tracker
 * 
 * Placeholder page for artifact collection.
 * Simple heading and muted subtext.
 */
export default function Proof() {
  return (
    <div className="empty-state-page">
      <div className="empty-state-content">
        <h1 className="empty-state-title">Proof & Artifacts</h1>
        <p className="empty-state-message">
          Track and collect proof of your job search activities, applications, and communications in one organized location.
        </p>
      </div>
    </div>
  );
}
