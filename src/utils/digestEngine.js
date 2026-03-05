/**
 * Daily Digest Engine - Job Notification Tracker
 * 
 * Generates personalized daily job digests based on user preferences.
 * Stores digests per day in localStorage.
 */

import { calculateMatchScore } from './matchScoreEngine';

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Get formatted date for display (e.g., "Thursday, March 5, 2026")
 */
export function getFormattedDate(dateString) {
  const date = new Date(dateString);
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Generate top 10 jobs for digest based on preferences
 * @param {Array} allJobs - All jobs from jobsData
 * @param {Object} preferences - User preferences
 * @returns {Array} Top 10 jobs sorted by match score and recency
 */
export function generateDigestJobs(allJobs, preferences) {
  if (!preferences) {
    return [];
  }

  // Calculate match scores for all jobs
  const jobsWithScores = allJobs.map(job => ({
    ...job,
    matchScore: calculateMatchScore(job, preferences)
  }));

  // Filter out jobs with very low scores (optional, keeps digest quality high)
  const relevantJobs = jobsWithScores.filter(job => job.matchScore >= 30);

  // Sort by:
  // 1) matchScore descending (higher scores first)
  // 2) postedDaysAgo ascending (more recent first)
  const sortedJobs = relevantJobs.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return a.postedDaysAgo - b.postedDaysAgo;
  });

  // Return top 10
  return sortedJobs.slice(0, 10);
}

/**
 * Get localStorage key for today's digest
 */
export function getDigestStorageKey() {
  const today = getTodayDateString();
  return `jobTrackerDigest_${today}`;
}

/**
 * Save digest to localStorage
 * @param {Array} digestJobs - Array of top 10 jobs
 */
export function saveDigest(digestJobs) {
  const key = getDigestStorageKey();
  const timestamp = new Date().toISOString();
  
  const digestData = {
    generatedAt: timestamp,
    date: getTodayDateString(),
    jobs: digestJobs
  };
  
  localStorage.setItem(key, JSON.stringify(digestData));
  return digestData;
}

/**
 * Load today's digest from localStorage
 * @returns {Object|null} Digest data or null if not found
 */
export function loadDigest() {
  const key = getDigestStorageKey();
  const stored = localStorage.getItem(key);
  
  if (stored) {
    return JSON.parse(stored);
  }
  
  return null;
}

/**
 * Check if digest already exists for today
 * @returns {boolean}
 */
export function hasExistingDigest() {
  return loadDigest() !== null;
}

/**
 * Format digest as plain text for clipboard/email
 * @param {Array} digestJobs - Array of jobs
 * @param {string} date - Display date
 * @returns {string} Plain text formatted digest
 */
export function formatDigestAsText(digestJobs, date) {
  let text = `📧 Top 10 Jobs For You — 9AM Digest\n`;
  text += `📅 ${date}\n\n`;
  text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  
  digestJobs.forEach((job, index) => {
    text += `${index + 1}. ${job.title} at ${job.company}\n`;
    text += `   📍 ${job.location} • 💼 ${job.experience}\n`;
    text += `   ⭐ Match Score: ${job.matchScore}%\n`;
    text += `   🔗 Apply: ${job.applyUrl}\n\n`;
  });
  
  text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  text += `This digest was generated based on your preferences.\n`;
  text += `Job Notification Tracker\n`;
  
  return text;
}

/**
 * Format digest for email body
 * @param {Array} digestJobs - Array of jobs
 * @param {string} date - Display date
 * @returns {string} HTML-formatted email body
 */
export function formatDigestForEmail(digestJobs, date) {
  let html = `Top 10 Jobs For You — 9AM Digest%0D%0A`;
  html += `${date}%0D%0A%0D%0A`;
  html += `──────────────────────────────────────%0D%0A%0D%0A`;
  
  digestJobs.forEach((job, index) => {
    html += `${index + 1}. ${job.title} at ${job.company}%0D%0A`;
    html += `   Location: ${job.location} | Experience: ${job.experience}%0D%0A`;
    html += `   Match Score: ${job.matchScore}%25%0D%0A`;
    html += `   Apply: ${job.applyUrl}%0D%0A%0D%0A`;
  });
  
  html += `──────────────────────────────────────%0D%0A%0D%0A`;
  html += `This digest was generated based on your preferences.%0D%0A`;
  html += `Job Notification Tracker`;
  
  return html;
}
