/**
 * Match Score Engine - Deterministic Job Matching
 * 
 * Scoring Rules:
 * +25 if any roleKeyword appears in job.title (case-insensitive)
 * +15 if any roleKeyword appears in job.description
 * +15 if job.location matches preferredLocations
 * +10 if job.mode matches preferredMode
 * +10 if job.experience matches experienceLevel
 * +15 if overlap between job.skills and user.skills (any match)
 * +5 if postedDaysAgo <= 2
 * +5 if source is LinkedIn
 * 
 * Cap score at 100
 */

/**
 * Calculate match score for a job based on user preferences
 * @param {Object} job - Job object from jobsData
 * @param {Object} preferences - User preferences from localStorage
 * @returns {number} - Match score (0-100)
 */
export function calculateMatchScore(job, preferences) {
  if (!preferences) return 0;

  let score = 0;

  // Parse comma-separated keywords and skills
  const roleKeywords = preferences.roleKeywords
    ? preferences.roleKeywords.split(',').map(k => k.trim().toLowerCase()).filter(k => k)
    : [];
  
  const userSkills = preferences.skills
    ? preferences.skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s)
    : [];

  // +25 if any roleKeyword appears in job.title (case-insensitive)
  if (roleKeywords.length > 0) {
    const jobTitleLower = job.title.toLowerCase();
    const hasRoleMatch = roleKeywords.some(keyword => jobTitleLower.includes(keyword));
    if (hasRoleMatch) {
      score += 25;
    }
  }

  // +15 if any roleKeyword appears in job.description
  if (roleKeywords.length > 0) {
    const jobDescLower = job.description.toLowerCase();
    const hasDescMatch = roleKeywords.some(keyword => jobDescLower.includes(keyword));
    if (hasDescMatch) {
      score += 15;
    }
  }

  // +15 if job.location matches preferredLocations
  if (preferences.preferredLocations && preferences.preferredLocations.length > 0) {
    if (preferences.preferredLocations.includes(job.location)) {
      score += 15;
    }
  }

  // +10 if job.mode matches preferredMode
  if (preferences.preferredMode && preferences.preferredMode.length > 0) {
    if (preferences.preferredMode.includes(job.mode)) {
      score += 10;
    }
  }

  // +10 if job.experience matches experienceLevel
  if (preferences.experienceLevel && preferences.experienceLevel !== '') {
    if (job.experience === preferences.experienceLevel) {
      score += 10;
    }
  }

  // +15 if overlap between job.skills and user.skills (any match)
  if (userSkills.length > 0 && job.skills && job.skills.length > 0) {
    const jobSkillsLower = job.skills.map(s => s.toLowerCase());
    const hasSkillOverlap = userSkills.some(skill => jobSkillsLower.includes(skill));
    if (hasSkillOverlap) {
      score += 15;
    }
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  // +5 if source is LinkedIn
  if (job.source === 'LinkedIn') {
    score += 5;
  }

  // Cap score at 100
  return Math.min(score, 100);
}

/**
 * Get badge variant based on match score
 * @param {number} score - Match score
 * @returns {string} - Badge variant ('success', 'warning', 'default', 'subtle')
 */
export function getBadgeVariantForScore(score) {
  if (score >= 80) return 'success';      // Green
  if (score >= 60) return 'warning';      // Amber
  if (score >= 40) return 'default';      // Neutral
  return 'subtle';                         // Grey
}

/**
 * Get label text for match score badge
 * @param {number} score - Match score
 * @returns {string} - Label text
 */
export function getScoreLabel(score) {
  if (score >= 90) return 'Excellent Match';
  if (score >= 80) return 'Great Match';
  if (score >= 70) return 'Good Match';
  if (score >= 60) return 'Decent Match';
  if (score >= 50) return 'Fair Match';
  if (score >= 40) return 'Low Match';
  return 'Poor Match';
}

/**
 * Check if job meets minimum threshold
 * @param {number} score - Match score
 * @param {number} minScore - Minimum threshold
 * @returns {boolean}
 */
export function meetsThreshold(score, minScore) {
  return score >= minScore;
}
