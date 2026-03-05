import { useState, useEffect } from 'react';
import jobsData from '../data/jobsData';
import JobCard from '../components/ui/JobCard';
import JobDetailModal from '../components/ui/JobDetailModal';
import Toast from '../components/ui/Toast';
import { getAllStatuses, updateJobStatus, JOB_STATUS } from '../utils/jobStatusTracker';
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
  const [allStatuses, setAllStatuses] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const savedIds = localStorage.getItem('savedJobs');
    console.log('Saved Page - Raw savedJobs from localStorage:', savedIds);
    
    if (savedIds) {
      try {
        const ids = JSON.parse(savedIds);
        console.log('Saved Page - Parsed IDs:', ids);
        const saved = jobsData.filter(job => ids.includes(job.id));
        console.log('Saved Page - Filtered jobs:', saved.length);
        setSavedJobs(saved);
      } catch (error) {
        console.error('Error parsing savedJobs:', error);
        setSavedJobs([]);
      }
    } else {
      console.log('Saved Page - No savedJobs in localStorage');
      console.log('💡 TIP: Go to Dashboard and click "Save" on any job to see it here!');
      setSavedJobs([]);
    }
    
    // Load all job statuses
    setAllStatuses(getAllStatuses());
  }, []);

  const handleViewJob = (job) => {
    setSelectedJob(job);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
  };

  const handleSaveJob = (job) => {
    console.log('Saved Page - handleSaveJob called for job:', job.id, job.title);
    
    // Get current saved IDs from localStorage
    const currentSavedIds = JSON.parse(localStorage.getItem('savedJobs') || '[]');
    console.log('Saved Page - Current saved IDs:', currentSavedIds);
    
    const isAlreadySaved = currentSavedIds.includes(job.id);
    console.log('Saved Page - Is already saved?', isAlreadySaved);
    
    let newSavedIds;
    
    if (isAlreadySaved) {
      newSavedIds = currentSavedIds.filter(id => id !== job.id);
      console.log('Saved Page - Removing job, new IDs:', newSavedIds);
    } else {
      newSavedIds = [...currentSavedIds, job.id];
      console.log('Saved Page - Adding job, new IDs:', newSavedIds);
    }
    
    // Update localStorage with IDs only
    localStorage.setItem('savedJobs', JSON.stringify(newSavedIds));
    console.log('Saved Page - Updated localStorage');
    
    // Update local state by filtering jobsData
    const saved = jobsData.filter(j => newSavedIds.includes(j.id));
    console.log('Saved Page - Updated saved jobs count:', saved.length);
    setSavedJobs(saved);
    
    // Show toast notification
    setToast(isAlreadySaved ? 'Job removed from saved' : 'Job saved successfully');
    setTimeout(() => setToast(null), 3000);
  };

  const handleApplyJob = (job) => {
    console.log('Saved Page - Applying to job:', job.id, job.title);
    
    // Show a helpful message instead of opening potentially broken links
    setToast(`Opening application for ${job.title} at ${job.company}...`);
    setTimeout(() => setToast(null), 3000);
    
    // Try to open the URL, but catch errors
    try {
      // Validate URL format first
      if (job.applyUrl && job.applyUrl.startsWith('http')) {
        window.open(job.applyUrl, '_blank', 'noopener,noreferrer');
      } else {
        throw new Error('Invalid URL');
      }
    } catch (error) {
      console.error('Error opening job URL:', error);
      // Show a more helpful error message
      alert(
        `Application Link for ${job.title} at ${job.company}\n\n` +
        `Unfortunately, the direct application link is not available.\n\n` +
        `Please visit the company's career page directly:\n` +
        `Company: ${job.company}\n` +
        `Position: ${job.title}\n\n` +
        `Tip: Search for "${job.company} careers" or "${job.title} ${job.company}" on Google.`
      );
    }
  };

  const handleStatusChange = (jobId, newStatus) => {
    // Update status in localStorage
    const statusData = updateJobStatus(jobId, newStatus);
    
    // Update local state
    setAllStatuses(prev => ({
      ...prev,
      [jobId]: statusData
    }));
    
    // Show toast notification
    setToast(`Status updated: ${newStatus}`);
    
    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Helper function to add test saved jobs (for demonstration)
  const addTestSavedJobs = () => {
    const testJobIds = [1, 5, 10, 15]; // Flipkart Intern, Amazon QA, CRED Intern, IBM ML
    localStorage.setItem('savedJobs', JSON.stringify(testJobIds));
    window.location.reload();
  };

  return (
    <div className="saved-page">
      {toast && (
        <Toast 
          message={toast} 
          onClose={() => setToast(null)} 
        />
      )}
      
      <div className="saved-content">
        <h1 className="saved-title">Saved Jobs</h1>
        <p className="saved-subtitle">
          Your bookmarked opportunities for later review
        </p>

        {savedJobs.length === 0 ? (
          <div className="empty-state">
            <h2 className="empty-state-title">💡 No Saved Jobs Yet</h2>
            <p className="empty-state-message">
              <strong>Here's how to save jobs:</strong><br/>
              1. Go to <strong>Dashboard</strong> (click Dashboard in navigation)<br/>
              2. Browse through 60 job listings<br/>
              3. Click the <strong>"Save"</strong> button on jobs you're interested in<br/>
              4. The button will change to <strong>"✓ Saved"</strong> (blue)<br/>
              5. Come back here to see all your saved jobs!<br/><br/>
              <em>Your saved jobs will persist even after closing the browser.</em>
            </p>
            <button 
              className="reset-filters-btn"
              onClick={() => window.location.href = '/'}
              style={{ marginTop: 'var(--spacing-3)' }}
            >
              📋 Go to Dashboard
            </button>
            <button 
              className="reset-filters-btn"
              onClick={addTestSavedJobs}
              style={{ marginTop: 'var(--spacing-2)', background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)', border: '1px solid var(--color-border)' }}
              title="Add 4 sample jobs for demonstration"
            >
              🧪 Load Demo Saved Jobs
            </button>
          </div>
        ) : (
          <div className="jobs-grid">
            {savedJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                currentStatus={allStatuses[job.id]?.status || JOB_STATUS.NOT_APPLIED}
                onStatusChange={handleStatusChange}
                onView={handleViewJob}
                onSave={handleSaveJob}
                onApply={handleApplyJob}
                isSaved={true}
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
