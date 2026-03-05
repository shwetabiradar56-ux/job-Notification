import { useState, useEffect } from 'react';
import jobsData from '../data/jobsData';
import JobCard from '../components/ui/JobCard';
import JobDetailModal from '../components/ui/JobDetailModal';
import './Saved.css';

/**
 * Saved Jobs Page - Job Notification Tracker
 * 
 * Features:
 * - Shows saved jobs from localStorage
 * - Premium empty state if no saved jobs
 * - Persists after page reload
 */
export default function Saved() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const savedIds = localStorage.getItem('savedJobs');
    if (savedIds) {
      const ids = JSON.parse(savedIds);
      const saved = jobsData.filter(job => ids.includes(job.id));
      setSavedJobs(saved);
    }
  }, []);

  const handleViewJob = (job) => {
    setSelectedJob(job);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
  };

  const handleSaveJob = (job) => {
    const isAlreadySaved = savedJobs.some(j => j.id === job.id);
    let newSavedJobs;
    
    if (isAlreadySaved) {
      newSavedJobs = savedJobs.filter(j => j.id !== job.id);
    } else {
      newSavedJobs = [...savedJobs, job];
    }
    
    setSavedJobs(newSavedJobs);
    localStorage.setItem('savedJobs', JSON.stringify(newSavedJobs.map(j => j.id)));
  };

  const handleApplyJob = (job) => {
    window.open(job.applyUrl, '_blank');
  };

  return (
    <div className="saved-page">
      <div className="saved-content">
        <h1 className="saved-title">Saved Jobs</h1>
        <p className="saved-subtitle">
          Your bookmarked opportunities for later review
        </p>

        {savedJobs.length === 0 ? (
          <div className="empty-state">
            <h2 className="empty-state-title">No Saved Jobs Yet</h2>
            <p className="empty-state-message">
              Save interesting job postings from the Dashboard to review them later. Your saved jobs will appear here.
            </p>
          </div>
        ) : (
          <div className="jobs-grid">
            {savedJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                onView={handleViewJob}
                onSave={handleSaveJob}
                onApply={handleApplyJob}
              />
            ))}
          </div>
        )}
      </div>

      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          onClose={handleCloseModal}
          onSave={handleSaveJob}
          onApply={handleApplyJob}
        />
      )}
    </div>
  );
}
