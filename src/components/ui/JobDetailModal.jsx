import Button from './Button';
import Badge from './Badge';
import './JobDetailModal.css';

/**
 * Job Detail Modal Component - Premium SaaS Design System
 * 
 * Shows full job description, skills, and action buttons
 */
export default function JobDetailModal({ job, onClose, onSave, onApply }) {
  if (!job) return null;

  const getPostedText = (days) => {
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ×
        </button>

        <div className="modal-header">
          <h2 className="modal-title">{job.title}</h2>
          <p className="modal-company">{job.company}</p>
        </div>

        <div className="modal-details-grid">
          <div className="detail-item">
            <span className="detail-label">Location</span>
            <span className="detail-value">{job.location}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Mode</span>
            <span className="detail-value">{job.mode}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Experience</span>
            <span className="detail-value">{job.experience}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Salary</span>
            <span className="detail-value salary">{job.salaryRange}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Source</span>
            <Badge variant={job.source === 'LinkedIn' ? 'success' : 'default'} size="sm">
              {job.source}
            </Badge>
          </div>
          <div className="detail-item">
            <span className="detail-label">Posted</span>
            <span className="detail-value">{getPostedText(job.postedDaysAgo)}</span>
          </div>
        </div>

        <div className="modal-section">
          <h3 className="section-title">Job Description</h3>
          <p className="section-content">{job.description}</p>
        </div>

        <div className="modal-section">
          <h3 className="section-title">Required Skills</h3>
          <div className="skills-list">
            {job.skills.map((skill, index) => (
              <Badge key={index} variant="default" size="base">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <Button 
            variant="secondary" 
            size="base"
            onClick={() => onSave(job)}
          >
            Save Job
          </Button>
          <Button 
            variant="primary" 
            size="base"
            onClick={() => onApply(job)}
          >
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
}
