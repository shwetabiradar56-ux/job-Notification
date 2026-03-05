/**
 * Test Checklist System - Job Notification Tracker
 * 
 * Built-in testing system to verify all features work correctly.
 * Persists test status to localStorage.
 */

const STORAGE_KEY = 'jobTrackerTestStatus';

/**
 * Test checklist items with descriptions and testing instructions
 */
export const TEST_CHECKLIST_ITEMS = [
  {
    id: 1,
    label: 'Preferences persist after refresh',
    howToTest: 'Set preferences in /settings, refresh page, verify form is prefilled'
  },
  {
    id: 2,
    label: 'Match score calculates correctly',
    howToTest: 'Check if match scores appear on job cards based on your preferences'
  },
  {
    id: 3,
    label: '"Show only matches" toggle works',
    howToTest: 'Enable toggle on /dashboard, verify only jobs above threshold show'
  },
  {
    id: 4,
    label: 'Save job persists after refresh',
    howToTest: 'Save a job, refresh page, verify it still appears in /saved'
  },
  {
    id: 5,
    label: 'Apply opens in new tab',
    howToTest: 'Click Apply button, verify job URL opens in new browser tab'
  },
  {
    id: 6,
    label: 'Status update persists after refresh',
    howToTest: 'Change job status, refresh page, verify status is retained'
  },
  {
    id: 7,
    label: 'Status filter works correctly',
    howToTest: 'Filter by status on /dashboard, verify correct jobs display'
  },
  {
    id: 8,
    label: 'Digest generates top 10 by score',
    howToTest: 'Generate digest on /digest, verify top 10 jobs sorted by match score'
  },
  {
    id: 9,
    label: 'Digest persists for the day',
    howToTest: 'Refresh /digest page, verify same digest loads from localStorage'
  },
  {
    id: 10,
    label: 'No console errors on main pages',
    howToTest: 'Open DevTools console on /, /dashboard, /settings, /digest - check for errors'
  }
];

/**
 * Get all test statuses from localStorage
 * @returns {Object} - Map of testId to checked status
 */
export function getAllTestStatuses() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return {};
    }
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error loading test statuses:', error);
    return {};
  }
}

/**
 * Update a single test status
 * @param {number} testId - Test ID (1-10)
 * @param {boolean} isChecked - Whether test is checked
 * @returns {Object} - Updated status map
 */
export function updateTestStatus(testId, isChecked) {
  const allStatuses = getAllTestStatuses();
  allStatuses[testId] = isChecked;
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allStatuses));
  return allStatuses;
}

/**
 * Get count of passed tests
 * @returns {number} - Number of checked tests
 */
export function getPassedTestsCount() {
  const allStatuses = getAllTestStatuses();
  return Object.values(allStatuses).filter(status => status === true).length;
}

/**
 * Check if all tests are passed
 * @returns {boolean} - True if all 10 tests are checked
 */
export function areAllTestsPassed() {
  const allStatuses = getAllTestStatuses();
  const passedCount = getPassedTestsCount();
  return passedCount === TEST_CHECKLIST_ITEMS.length;
}

/**
 * Reset all test statuses
 */
export function resetAllTestStatuses() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Get test status for a specific test
 * @param {number} testId - Test ID
 * @returns {boolean} - Whether test is checked
 */
export function getTestStatus(testId) {
  const allStatuses = getAllTestStatuses();
  return allStatuses[testId] || false;
}
