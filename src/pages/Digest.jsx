import { useState, useEffect } from 'react';
import jobsData from '../data/jobsData';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import {
  generateDigestJobs,
  saveDigest,
  loadDigest,
  hasExistingDigest,
  getFormattedDate,
  formatDigestAsText,
  formatDigestForEmail
} from '../utils/digestEngine';
import { getRecentStatusUpdates } from '../utils/jobStatusTracker';
import './Digest.css';

/**
 * Digest Page - Job Notification Tracker
 * 
 * Features:
 * - Daily 9AM digest generation (simulated)
 * - Email-style layout
 * - Top 10 jobs based on match score
 * - Copy to clipboard
 * - Email draft creation
 * - Persists per day in localStorage
 */
export default function Digest() {
  const [digest, setDigest] = useState(null);
  const [preferences, setPreferences] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [recentUpdates, setRecentUpdates] = useState([]);

  // Load preferences and existing digest on mount
  useEffect(() => {
    const prefs = localStorage.getItem('jobTrackerPreferences');
    if (prefs) {
      setPreferences(JSON.parse(prefs));
    }

    // Check if digest already exists for today
    const existingDigest = loadDigest();
    if (existingDigest) {
      setDigest(existingDigest);
    }
    
    // Load recent status updates
    const updates = getRecentStatusUpdates(5);
    setRecentUpdates(updates);
  }, []);

  const handleGenerateDigest = () => {
    if (!preferences) return;

    setIsGenerating(true);
    
    // Simulate brief processing delay for better UX
    setTimeout(() => {
      const topJobs = generateDigestJobs(jobsData, preferences);
      const savedDigest = saveDigest(topJobs);
      setDigest(savedDigest);
      setIsGenerating(false);
    }, 800);
  };

  const handleCopyToClipboard = () => {
    if (!digest || digest.jobs.length === 0) return;

    const text = formatDigestAsText(digest.jobs, getFormattedDate(digest.date));
    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const handleCreateEmailDraft = () => {
    if (!digest || digest.jobs.length === 0) return;

    const subject = 'My 9AM Job Digest';
    const body = formatDigestForEmail(digest.jobs, getFormattedDate(digest.date));
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const hasPreferences = preferences !== null;
  const displayDate = digest ? getFormattedDate(digest.date) : getFormattedDate(new Date().toISOString());

  return (
    <div className="digest-page">
      <div className="digest-container">
        {!hasPreferences ? (
          <div className="no-preferences-state">
            <h1 className="digest-title">Daily Digest</h1>
            <p className="digest-message">
              Set preferences to generate a personalized digest.
            </p>
            <p className="digest-hint">
              Visit Settings to configure your job preferences for intelligent matching.
            </p>
          </div>
        ) : !digest ? (
          <div className="generate-state">
            <h1 className="digest-title">Daily Digest</h1>
            <p className="digest-subtitle">
              Your personalized job summary delivered daily at 9AM
            </p>

            <Card className="digest-card">
              <Button
                variant="primary"
                size="base"
                onClick={handleGenerateDigest}
                disabled={isGenerating}
              >
                {isGenerating ? 'Generating...' : 'Generate Today\'s 9AM Digest (Simulated)'}
              </Button>

              <p className="simulation-note">
                Demo Mode: Daily 9AM trigger simulated manually.
              </p>
            </Card>
          </div>
        ) : digest.jobs.length === 0 ? (
          <div className="empty-digest-state">
            <h1 className="digest-title">Daily Digest</h1>
            <p className="digest-message">
              No matching roles today. Check again tomorrow.
            </p>
            <p className="digest-hint">
              Try adjusting your preferences to see more opportunities.
            </p>
          </div>
        ) : (
          <div className="digest-content">
            <header className="digest-header">
              <h1 className="digest-header-title">Top 10 Jobs For You — 9AM Digest</h1>
              <p className="digest-header-date">{displayDate}</p>
            </header>

            <div className="digest-jobs-list">
              {digest.jobs.map((job, index) => (
                <div key={job.id} className="digest-job-item">
                  <div className="digest-job-number">
                    <Badge variant={job.matchScore >= 80 ? 'success' : job.matchScore >= 60 ? 'warning' : 'default'} size="base">
                      #{index + 1}
                    </Badge>
                  </div>

                  <div className="digest-job-details">
                    <h3 className="digest-job-title">{job.title}</h3>
                    <p className="digest-job-company">{job.company}</p>

                    <div className="digest-job-meta">
                      <span className="meta-item">
                        📍 {job.location}
                      </span>
                      <span className="meta-separator">•</span>
                      <span className="meta-item">
                        💼 {job.experience}
                      </span>
                      <span className="meta-separator">•</span>
                      <span className="meta-item match-score">
                        ⭐ Match Score: {job.matchScore}%
                      </span>
                    </div>
                  </div>

                  <div className="digest-job-action">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        if (job.applyUrl && job.applyUrl.startsWith('http')) {
                          window.open(job.applyUrl, '_blank');
                        } else {
                          alert('Application URL not available for this position');
                        }
                      }}
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <footer className="digest-footer">
              <p className="footer-text">
                This digest was generated based on your preferences.
              </p>

              <div className="digest-actions">
                <Button
                  variant="secondary"
                  size="base"
                  onClick={handleCopyToClipboard}
                >
                  {copySuccess ? '✓ Copied!' : 'Copy Digest to Clipboard'}
                </Button>
                <Button
                  variant="secondary"
                  size="base"
                  onClick={handleCreateEmailDraft}
                >
                  Create Email Draft
                </Button>
              </div>

              <p className="simulation-note-footer">
                Demo Mode: Daily 9AM trigger simulated manually.
              </p>
            </footer>
          </div>
        )}

        {/* Recent Status Updates Section */}
        {recentUpdates.length > 0 && (
          <div className="status-updates-section">
            <h2 className="status-updates-title">Recent Status Updates</h2>
            
            <div className="status-updates-list">
              {recentUpdates.map((update, index) => {
                const job = jobsData.find(j => j.id === update.jobId);
                if (!job) return null;
                
                return (
                  <div key={index} className="status-update-item">
                    <div className="status-update-content">
                      <h3 className="status-update-job-title">{job.title}</h3>
                      <p className="status-update-company">{job.company}</p>
                    </div>
                    <div className="status-update-meta">
                      <Badge 
                        variant={update.status === 'Applied' ? 'success' : update.status === 'Rejected' ? 'error' : 'success'} 
                        size="sm"
                      >
                        {update.status}
                      </Badge>
                      <span className="status-update-date">{update.updatedAt}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
