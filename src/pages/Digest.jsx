import './EmptyState.css';

/**
 * Digest Page - Job Notification Tracker
 * 
 * Premium empty state.
 * Indicate future daily summary feature.
 * No logic yet.
 */
export default function Digest() {
  return (
    <div className="empty-state-page">
      <div className="empty-state-content">
        <h1 className="empty-state-title">Daily Digest</h1>
        <p className="empty-state-message">
          Receive a curated summary of new job matches every morning at 9AM. Your personalized digest will arrive here once configured.
        </p>
      </div>
    </div>
  );
}
