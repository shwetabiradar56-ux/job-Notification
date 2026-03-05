import { useState, useEffect } from 'react';
import jobsData from '../data/jobsData';
import JobCard from '../components/ui/JobCard';
import FilterBar from '../components/ui/FilterBar';
import JobDetailModal from '../components/ui/JobDetailModal';
import Badge from '../components/ui/Badge';
import Toast from '../components/ui/Toast';
import { calculateMatchScore, meetsThreshold } from '../utils/matchScoreEngine';
import { getAllStatuses, updateJobStatus, filterJobsByStatus, JOB_STATUS } from '../utils/jobStatusTracker';
import './Dashboard.css';

/**
 * Dashboard Page - Job Notification Tracker
 * 
 * Features:
 * - Renders 60 realistic Indian tech jobs
 * - Filter bar with search and dropdowns
 * - Job cards with View, Save, Apply actions
 * - Modal for full job details
 * - Save to localStorage functionality
 * - Match score calculation and display
 * - Threshold filtering toggle
 */
export default function Dashboard() {
  const [selectedJob, setSelectedJob] = useState(null);
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [preferences, setPreferences] = useState(null);
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);
  const [allStatuses, setAllStatuses] = useState({});
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({
    keyword: '',
    location: 'All',
    mode: 'All',
    experience: 'All',
    source: 'All',
    sort: 'latest',
    status: 'All'
  });

  // Load saved jobs and preferences from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('savedJobs');
    if (saved) {
      setSavedJobIds(JSON.parse(saved));
    }
    
    const prefs = localStorage.getItem('jobTrackerPreferences');
    if (prefs) {
      setPreferences(JSON.parse(prefs));
    } else {
      // Explicitly set to null if no preferences exist
      setPreferences(null);
    }
    
    // Load all job statuses
    setAllStatuses(getAllStatuses());
  }, []);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      keyword: '',
      location: 'All',
      mode: 'All',
      experience: 'All',
      source: 'All',
      sort: 'latest',
      status: 'All'
    });
    setShowOnlyMatches(false);
  };

  const handleViewJob = (job) => {
    setSelectedJob(job);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
  };

  const handleSaveJob = (job) => {
    console.log('Dashboard - handleSaveJob called for job:', job.id, job.title);
    
    const isAlreadySaved = savedJobIds.includes(job.id);
    console.log('Dashboard - Is already saved?', isAlreadySaved);
    
    let newSavedIds;
    if (isAlreadySaved) {
      newSavedIds = savedJobIds.filter(id => id !== job.id);
      console.log('Dashboard - Removing job, new IDs:', newSavedIds);
    } else {
      newSavedIds = [...savedJobIds, job.id];
      console.log('Dashboard - Adding job, new IDs:', newSavedIds);
    }
    
    setSavedJobIds(newSavedIds);
    localStorage.setItem('savedJobs', JSON.stringify(newSavedIds));
    console.log('Dashboard - Updated localStorage with:', newSavedIds);
    
    // Show toast notification
    setToast(isAlreadySaved ? 'Job removed from saved' : 'Job saved successfully');
    setTimeout(() => setToast(null), 3000);
  };

  const handleApplyJob = (job) => {
    console.log('Dashboard - Applying to job:', job.id, job.title);
    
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

  // Calculate match scores for all jobs
  const jobsWithScores = jobsData.map(job => {
    const score = preferences ? calculateMatchScore(job, preferences) : 0;
    return { ...job, matchScore: score };
  });

  console.log('=== DASHBOARD DEBUG ===');
  console.log('Total jobs in data:', jobsData.length);
  console.log('Filtered jobs count:', filteredJobs.length);
  console.log('All jobs displayed?', filteredJobs.length === jobsData.length);
  console.log('Has preferences:', !!preferences);
  console.log('Show only matches:', showOnlyMatches);
  console.log('Filters:', filters);
  console.log('=====================');

  // Filter and sort jobs - ALWAYS show all 60 jobs by default
  const filteredJobs = jobsWithScores.filter(job => {
    // Always pass these basic filters when set to 'All'
    const matchesKeyword = filters.keyword === '' || 
      job.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
      job.company.toLowerCase().includes(filters.keyword.toLowerCase());
    
    const matchesLocation = filters.location === 'All' || job.location === filters.location;
    const matchesMode = filters.mode === 'All' || job.mode === filters.mode;
    const matchesExperience = filters.experience === 'All' || job.experience === filters.experience;
    const matchesSource = filters.source === 'All' || job.source === filters.source;

    // NEVER filter by threshold unless user explicitly enables the toggle
    // Even with preferences, show ALL jobs by default
    const matchesThreshold = !showOnlyMatches;

    // Status filter - only apply when user selects a specific status (not 'All')
    // When status is 'All', show all jobs regardless of their application status
    const matchesStatus = filters.status === 'All';

    return matchesKeyword && matchesLocation && matchesMode && matchesExperience && matchesSource && matchesStatus && matchesThreshold;
  }).sort((a, b) => {
    try {
      switch (filters.sort) {
        case 'salary-high':
          return b.salaryRange.localeCompare(a.salaryRange);
        case 'salary-low':
          return a.salaryRange.localeCompare(b.salaryRange);
        case 'company':
          return a.company.localeCompare(b.company);
        case 'match-score':
          return (b.matchScore || 0) - (a.matchScore || 0);
        case 'latest':
        default:
          return a.postedDaysAgo - b.postedDaysAgo;
      }
    } catch (error) {
      console.error('Sorting error:', error);
      return 0;
    }
  });

  const hasPreferences = preferences !== null;

  return (
    <div className="dashboard-page">
      <div className="dashboard-content">
        {/* Emergency Reset Button */}
        <button 
          onClick={() => {
            localStorage.clear();
            window.location.reload();
          }}
          className="emergency-reset-btn"
          title="Clear all data and reload if jobs are not showing"
        >
          🔄 Reset If Jobs Missing
        </button>
        
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Explore {jobsData.length} curated tech opportunities across India
        </p>
        
        {/* Jobs Count Display */}
        <div className="jobs-count-display">
          <strong>Showing:</strong> {filteredJobs.length} of {jobsData.length} jobs
          {filteredJobs.length === jobsData.length && ' ✅'}
        </div>

        {!hasPreferences && (
          <div className="preferences-banner">
            <p className="banner-message">
              Set your preferences to activate intelligent matching.
            </p>
          </div>
        )}

        {hasPreferences && (
          <div className="threshold-toggle-container">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={showOnlyMatches}
                onChange={(e) => setShowOnlyMatches(e.target.checked)}
                className="toggle-checkbox"
              />
              <span className="toggle-text">
                Show only jobs above my threshold ({preferences?.minMatchScore || 40}%)
              </span>
            </label>
          </div>
        )}

        <div className="filter-bar-container">
          <FilterBar filters={filters} onFilterChange={handleFilterChange} hasMatchScore={hasPreferences} />
          
          {/* Reset Filters Button */}
          {(filters.keyword !== '' || filters.location !== 'All' || filters.mode !== 'All' || 
            filters.experience !== 'All' || filters.source !== 'All' || filters.status !== 'All' || 
            showOnlyMatches) && (
            <button className="reset-filters-btn" onClick={handleResetFilters}>
              Reset All Filters
            </button>
          )}
        </div>

        {/* Jobs count indicator */}
        <div className="jobs-count">
          <p className="jobs-count-text">
            Showing {filteredJobs.length} of {jobsData.length} jobs
          </p>
        </div>

        {toast && (
          <Toast 
            message={toast} 
            onClose={() => setToast(null)} 
          />
        )}

        {filteredJobs.length === 0 ? (
          <div className="empty-state">
            <h2 className="empty-state-title">⚠️ No Jobs Displayed</h2>
            <p className="empty-state-message">
              {showOnlyMatches 
                ? 'No roles match your criteria. Adjust filters or lower threshold.'
                : 'This is unexpected - all 60 jobs should be showing. Try refreshing the page or clearing filters.'}
            </p>
            <button 
              className="reset-filters-btn" 
              onClick={handleResetFilters}
              style={{ marginTop: 'var(--spacing-3)' }}
            >
              Reset All Filters & Reload
            </button>
          </div>
        ) : (
          <div className="jobs-grid">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                matchScore={job.matchScore}
                currentStatus={allStatuses[job.id]?.status || JOB_STATUS.NOT_APPLIED}
                onStatusChange={handleStatusChange}
                onView={handleViewJob}
                onSave={handleSaveJob}
                onApply={handleApplyJob}
                isSaved={savedJobIds.includes(job.id)}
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
