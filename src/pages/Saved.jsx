import './EmptyState.css';

/**
 * Saved Jobs Page - Job Notification Tracker
 * 
 * Clean premium empty state.
 * Short explanation.
 * No data yet.
 */
export default function Saved() {
  return (
    <div className="empty-state-page">
      <div className="empty-state-content">
        <h1 className="empty-state-title">Saved Jobs</h1>
        <p className="empty-state-message">
          Save interesting job postings here to review them later. Your saved jobs will appear in this list.
        </p>
      </div>
    </div>
  );
}
