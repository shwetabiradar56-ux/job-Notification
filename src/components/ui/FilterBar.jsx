import './FilterBar.css';

/**
 * Filter Bar Component - Premium SaaS Design System
 * 
 * Filters:
 * - Keyword search (title/company)
 * - Location dropdown
 * - Mode dropdown
 * - Experience dropdown
 * - Source dropdown
 * - Sort dropdown (includes Match Score if preferences set)
 */
export default function FilterBar({ filters, onFilterChange, hasMatchScore }) {
  const locations = ['All', 'Bangalore', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Gurgaon', 'Noida'];
  const modes = ['All', 'Remote', 'Hybrid', 'Onsite'];
  const experiences = ['All', 'Fresher', '0-1', '1-3', '3-5'];
  const sources = ['All', 'LinkedIn', 'Naukri', 'Indeed'];
  const statuses = ['All', 'Not Applied', 'Applied', 'Rejected', 'Selected'];
  const sorts = [
    { value: 'latest', label: 'Latest' },
    { value: 'salary-high', label: 'Salary: High to Low' },
    { value: 'salary-low', label: 'Salary: Low to High' },
    { value: 'company', label: 'Company (A-Z)' }
  ];

  // Add match score sort if preferences are set
  if (hasMatchScore) {
    sorts.unshift({ value: 'match-score', label: 'Match Score (High to Low)' });
  }

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <input
          type="text"
          className="filter-input"
          placeholder="Search by title or company..."
          value={filters.keyword}
          onChange={(e) => onFilterChange('keyword', e.target.value)}
        />
      </div>

      <div className="filter-row">
        <div className="filter-group">
          <label className="filter-label">Location</label>
          <select
            className="filter-select"
            value={filters.location}
            onChange={(e) => onFilterChange('location', e.target.value)}
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Mode</label>
          <select
            className="filter-select"
            value={filters.mode}
            onChange={(e) => onFilterChange('mode', e.target.value)}
          >
            {modes.map((mode) => (
              <option key={mode} value={mode}>{mode}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Experience</label>
          <select
            className="filter-select"
            value={filters.experience}
            onChange={(e) => onFilterChange('experience', e.target.value)}
          >
            {experiences.map((exp) => (
              <option key={exp} value={exp}>{exp}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Source</label>
          <select
            className="filter-select"
            value={filters.source}
            onChange={(e) => onFilterChange('source', e.target.value)}
          >
            {sources.map((src) => (
              <option key={src} value={src}>{src}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Status</label>
          <select
            className="filter-select"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Sort By</label>
          <select
            className="filter-select"
            value={filters.sort}
            onChange={(e) => onFilterChange('sort', e.target.value)}
          >
            {sorts.map((sort) => (
              <option key={sort.value} value={sort.value}>{sort.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
