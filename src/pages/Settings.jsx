import { useState, useEffect } from 'react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import './Settings.css';

/**
 * Settings Page - Job Notification Tracker
 * 
 * Features:
 * - Role keywords (comma-separated)
 * - Preferred locations (multi-select)
 * - Preferred mode (checkboxes)
 * - Experience level (dropdown)
 * - Skills (comma-separated)
 * - Min match score (slider 0-100)
 * - Saves to localStorage as jobTrackerPreferences
 */
export default function Settings() {
  const [preferences, setPreferences] = useState({
    roleKeywords: '',
    preferredLocations: [],
    preferredMode: [],
    experienceLevel: '',
    skills: '',
    minMatchScore: 40
  });

  const [isSaved, setIsSaved] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('jobTrackerPreferences');
    if (saved) {
      const prefs = JSON.parse(saved);
      setPreferences(prefs);
    }
  }, []);

  const handleRoleKeywordsChange = (e) => {
    setPreferences(prev => ({ ...prev, roleKeywords: e.target.value }));
  };

  const handleSkillsChange = (e) => {
    setPreferences(prev => ({ ...prev, skills: e.target.value }));
  };

  const handleLocationToggle = (location) => {
    setPreferences(prev => {
      const exists = prev.preferredLocations.includes(location);
      return {
        ...prev,
        preferredLocations: exists
          ? prev.preferredLocations.filter(loc => loc !== location)
          : [...prev.preferredLocations, location]
      };
    });
  };

  const handleModeToggle = (mode) => {
    setPreferences(prev => {
      const exists = prev.preferredMode.includes(mode);
      return {
        ...prev,
        preferredMode: exists
          ? prev.preferredMode.filter(m => m !== mode)
          : [...prev.preferredMode, mode]
      };
    });
  };

  const handleExperienceChange = (e) => {
    setPreferences(prev => ({ ...prev, experienceLevel: e.target.value }));
  };

  const handleMinMatchScoreChange = (e) => {
    setPreferences(prev => ({ ...prev, minMatchScore: parseInt(e.target.value) }));
  };

  const handleSave = () => {
    localStorage.setItem('jobTrackerPreferences', JSON.stringify(preferences));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const locations = ['Bangalore', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Gurgaon', 'Noida'];
  const modes = ['Remote', 'Hybrid', 'Onsite'];
  const experienceLevels = ['', 'Fresher', '0-1', '1-3', '3-5'];

  return (
    <div className="settings-page">
      <div className="settings-content">
        <h1 className="settings-title">Job Preferences</h1>
        <p className="settings-subtitle">
          Configure your job tracking preferences for intelligent matching
        </p>
        
        <Card className="preferences-card">
          <div className="preferences-form">
            <Input
              label="Role Keywords"
              placeholder="e.g., SDE Intern, Backend Developer, Data Analyst"
              helperText="Comma-separated list of target roles"
              value={preferences.roleKeywords}
              onChange={handleRoleKeywordsChange}
            />
            
            <Input
              label="Skills"
              placeholder="e.g., React, Node.js, Python, Java"
              helperText="Comma-separated list of your technical skills"
              value={preferences.skills}
              onChange={handleSkillsChange}
            />

            <div className="form-group">
              <label className="input-label">Preferred Locations</label>
              <div className="multi-select-container">
                {locations.map(loc => (
                  <Badge
                    key={loc}
                    variant={preferences.preferredLocations.includes(loc) ? 'success' : 'default'}
                    size="base"
                    onClick={() => handleLocationToggle(loc)}
                    style={{ cursor: 'pointer', margin: '4px' }}
                  >
                    {loc}
                  </Badge>
                ))}
              </div>
              <p className="helper-text">Click to select/deselect locations</p>
            </div>
            
            <div className="form-group">
              <label className="input-label">Work Mode</label>
              <div className="mode-options">
                {modes.map(mode => (
                  <label key={mode} className="mode-option checkbox-option">
                    <input 
                      type="checkbox" 
                      name="mode" 
                      value={mode}
                      checked={preferences.preferredMode.includes(mode)}
                      onChange={() => handleModeToggle(mode)}
                    />
                    <span>{mode}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="form-group">
              <label className="input-label">Experience Level</label>
              <select 
                className="select-input" 
                value={preferences.experienceLevel}
                onChange={handleExperienceChange}
              >
                {experienceLevels.map(exp => (
                  <option key={exp} value={exp}>
                    {exp === '' ? 'Select experience level' : exp}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="input-label">
                Minimum Match Score: {preferences.minMatchScore}
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={preferences.minMatchScore}
                onChange={handleMinMatchScoreChange}
                className="range-slider"
              />
              <div className="range-labels">
                <span>0</span>
                <span>40 (Default)</span>
                <span>100</span>
              </div>
              <p className="helper-text">Jobs below this score will be hidden when filtering</p>
            </div>
            
            <div className="form-actions">
              <Button 
                variant="primary" 
                size="base"
                onClick={handleSave}
              >
                {isSaved ? '✓ Saved!' : 'Save Preferences'}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
