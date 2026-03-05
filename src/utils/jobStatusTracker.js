/**
 * Job Status Tracking System - Job Notification Tracker
 * 
 * Tracks application status for each job:
 * - Not Applied (default)
 * - Applied
 * - Rejected
 * - Selected
 * 
 * Persists to localStorage with timestamps.
 */

const STORAGE_KEY = 'jobTrackerStatus';

/**
 * Status constants
 */
export const JOB_STATUS = {
  NOT_APPLIED: 'Not Applied',
  APPLIED: 'Applied',
  REJECTED: 'Rejected',
  SELECTED: 'Selected'
};

/**
 * Get status color variant for badge
 * @param {string} status - Job status
 * @returns {string} - Badge variant
 */
export function getStatusVariant(status) {
  switch (status) {
    case JOB_STATUS.APPLIED:
      return 'success';      // Blue/Green
    case JOB_STATUS.REJECTED:
      return 'error';        // Red
    case JOB_STATUS.SELECTED:
      return 'success';      // Green
    case JOB_STATUS.NOT_APPLIED:
    default:
      return 'default';      // Neutral grey
  }
}

/**
 * Get all job statuses from localStorage
 * @returns {Object} - Map of jobId to status data
 */
export function getAllStatuses() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return {};
    }
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error loading job statuses:', error);
    return {};
  }
}

/**
 * Get status for a specific job
 * @param {number} jobId - Job ID
 * @returns {Object} - Status data with status and timestamp
 */
export function getJobStatus(jobId) {
  const allStatuses = getAllStatuses();
  return allStatuses[jobId] || { 
    status: JOB_STATUS.NOT_APPLIED, 
    timestamp: null 
  };
}

/**
 * Update job status
 * @param {number} jobId - Job ID
 * @param {string} newStatus - New status value
 * @returns {Object} - Updated status data
 */
export function updateJobStatus(jobId, newStatus) {
  const allStatuses = getAllStatuses();
  
  const statusData = {
    status: newStatus,
    timestamp: new Date().toISOString(),
    updatedAt: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  };
  
  allStatuses[jobId] = statusData;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allStatuses));
  
  return statusData;
}

/**
 * Get recent status updates (for Digest page)
 * @param {number} limit - Max number of updates to return
 * @returns {Array} - Array of status updates with job details
 */
export function getRecentStatusUpdates(limit = 10) {
  const allStatuses = getAllStatuses();
  
  // Convert to array and sort by timestamp (newest first)
  const updates = Object.entries(allStatuses)
    .filter(([_, data]) => data.status !== JOB_STATUS.NOT_APPLIED && data.timestamp)
    .map(([jobId, data]) => ({
      jobId: parseInt(jobId),
      ...data
    }))
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, limit);
  
  return updates;
}

/**
 * Get jobs filtered by status
 * @param {Array} jobs - Array of jobs to filter
 * @param {string} statusFilter - Status to filter by
 * @returns {Array} - Filtered jobs
 */
export function filterJobsByStatus(jobs, statusFilter) {
  if (statusFilter === 'All') {
    return jobs;
  }
  
  const allStatuses = getAllStatuses();
  
  return jobs.filter(job => {
    const jobData = allStatuses[job.id];
    const currentStatus = jobData ? jobData.status : JOB_STATUS.NOT_APPLIED;
    return currentStatus === statusFilter;
  });
}

/**
 * Clear all job statuses (useful for testing or reset)
 */
export function clearAllStatuses() {
  localStorage.removeItem(STORAGE_KEY);
}
