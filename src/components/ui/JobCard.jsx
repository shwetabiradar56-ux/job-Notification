import Badge from './Badge';
import Button from './Button';
import './JobCard.css';

/**
 * Job Card Component - Premium SaaS Design System
 * 
 * Displays:
 * - Title, Company, Location + Mode
 * - Experience, Salary Range
 * - Source Badge, Posted Days Ago
 * - Match Score Badge (if provided)
 * - View, Save, Apply buttons
 */
export default function JobCard({ job, onView, onSave, onApply, matchScore }) {
  const getPostedText = (days) => {
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  const getSourceVariant = (source) => {
    switch (source) {
      case 'LinkedIn': return 'success';
      case 'Naukri': return 'warning';
      case 'Indeed': return 'default';
      default: return 'default';
    }
  };

  const getScoreVariant = () => {
    if (matchScore === undefined) return null;
    if (matchScore >= 80) return 'success';      // Green
    if (matchScore >= 60) return 'warning';      // Amber
    if (matchScore >= 40) return 'default';      // Neutral
    return 'subtle';                              // Grey
  };

  return (
    <div className="job-card">
      <div className="job-card-header">
        <h3 className="job-title">{job.title}</h3>
        <p className="job-company">{job.company}</p>
      </div>

      {matchScore !== undefined && (
        <div className="match-score-container">
          <Badge variant={getScoreVariant()} size="base">
            Match: {matchScore}%
          </Badge>
        </div>
      )}

      <div className="job-card-details">
        <div className="job-detail-row">
          <span className="detail-label">Location:</span>
          <span className="detail-value">{job.location}</span>
          <span className="detail-separator">•</span>
          <span className="detail-value">{job.mode}</span>
        </div>

        <div className="job-detail-row">
          <span className="detail-label">Experience:</span>
          <span className="detail-value">{job.experience}</span>
          <span className="detail-separator">•</span>
          <span className="detail-label">Salary:</span>
          <span className="detail-value salary">{job.salaryRange}</span>
        </div>

        <div className="job-card-footer-row">
          <Badge variant={getSourceVariant(job.source)} size="sm">
            {job.source}
          </Badge>
          <span className="posted-time">{getPostedText(job.postedDaysAgo)}</span>
        </div>
      </div>

      <div className="job-card-actions">
        <Button 
          variant="secondary" 
          size="sm"
          onClick={() => onView(job)}
        >
          View
        </Button>
        <Button 
          variant="secondary" 
          size="sm"
          onClick={() => onSave(job)}
        >
          Save
        </Button>
        <Button 
          variant="primary" 
          size="sm"
          onClick={() => onApply(job)}
        >
          Apply
        </Button>
      </div>
    </div>
  );
}
