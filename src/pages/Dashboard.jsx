import { useState, useEffect } from 'react';
import jobsData from '../data/jobsData';
import JobCard from '../components/ui/JobCard';
import FilterBar from '../components/ui/FilterBar';
import JobDetailModal from '../components/ui/JobDetailModal';
import Badge from '../components/ui/Badge';
import { calculateMatchScore, meetsThreshold } from '../utils/matchScoreEngine';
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
  const [filters, setFilters] = useState({
    keyword: '',
    location: 'All',
    mode: 'All',
    experience: 'All',
    source: 'All',
    sort: 'latest'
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
    }
  }, []);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleViewJob = (job) => {
    setSelectedJob(job);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
  };

  const handleSaveJob = (job) => {
    const isAlreadySaved = savedJobIds.includes(job.id);
    let newSavedIds;
    
    if (isAlreadySaved) {
      newSavedIds = savedJobIds.filter(id => id !== job.id);
    } else {
      newSavedIds = [...savedJobIds, job.id];
    }
    
    setSavedJobIds(newSavedIds);
    localStorage.setItem('savedJobs', JSON.stringify(newSavedIds));
  };

  const handleApplyJob = (job) => {
    window.open(job.applyUrl, '_blank');
  };

  // Calculate match scores for all jobs
  const jobsWithScores = jobsData.map(job => {
    const score = preferences ? calculateMatchScore(job, preferences) : null;
    return { ...job, matchScore: score };
  });

  // Filter and sort jobs
  const filteredJobs = jobsWithScores.filter(job => {
    const matchesKeyword = filters.keyword === '' || 
      job.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
      job.company.toLowerCase().includes(filters.keyword.toLowerCase());
    
    const matchesLocation = filters.location === 'All' || job.location === filters.location;
    const matchesMode = filters.mode === 'All' || job.mode === filters.mode;
    const matchesExperience = filters.experience === 'All' || job.experience === filters.experience;
    const matchesSource = filters.source === 'All' || job.source === filters.source;

    // Apply threshold filter if enabled
    const matchesThreshold = !showOnlyMatches || 
      (job.matchScore !== null && meetsThreshold(job.matchScore, preferences?.minMatchScore || 40));

    return matchesKeyword && matchesLocation && matchesMode && matchesExperience && matchesSource && matchesThreshold;
  }).sort((a, b) => {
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
  });

  const hasPreferences = preferences !== null;

  return (
    <div className="dashboard-page">
      <div className="dashboard-content">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Explore {jobsData.length} curated tech opportunities across India
        </p>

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

        <FilterBar filters={filters} onFilterChange={handleFilterChange} hasMatchScore={hasPreferences} />

        {filteredJobs.length === 0 ? (
          <div className="empty-state">
            <h2 className="empty-state-title">No Jobs Found</h2>
            <p className="empty-state-message">
              {showOnlyMatches 
                ? 'No roles match your criteria. Adjust filters or lower threshold.'
                : 'No jobs match your search. Try adjusting your filters.'}
            </p>
          </div>
        ) : (
          <div className="jobs-grid">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                matchScore={job.matchScore}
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
