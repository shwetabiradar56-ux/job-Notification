import './EmptyState.css';

/**
 * Dashboard Page - Job Notification Tracker
 * 
 * Clean empty state:
 * "No jobs yet. In the next step, you will load a realistic dataset."
 */
export default function Dashboard() {
  return (
    <div className="empty-state-page">
      <div className="empty-state-content">
        <h1 className="empty-state-title">Dashboard</h1>
        <p className="empty-state-message">
          No jobs yet. In the next step, you will load a realistic dataset.
        </p>
      </div>
    </div>
  );
}
