import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import './Settings.css';

/**
 * Settings Page - Job Notification Tracker
 * 
 * Placeholder preference fields:
 * - Role keywords
 * - Preferred locations
 * - Mode (Remote / Hybrid / Onsite)
 * - Experience level
 */
export default function Settings() {
  return (
    <div className="settings-page">
      <div className="settings-content">
        <h1 className="settings-title">Job Preferences</h1>
        <p className="settings-subtitle">
          Configure your job tracking preferences
        </p>
        
        <Card className="preferences-card">
          <div className="preferences-form">
            <Input
              label="Role Keywords"
              placeholder="e.g., Senior Software Engineer, Frontend Developer"
              helperText="Comma-separated list of target roles"
            />
            
            <Input
              label="Preferred Locations"
              placeholder="e.g., San Francisco, New York, Remote"
              helperText="Cities or regions you're interested in"
            />
            
            <div className="form-group">
              <label className="input-label">Work Mode</label>
              <div className="mode-options">
                <label className="mode-option">
                  <input type="radio" name="mode" value="remote" />
                  <span>Remote</span>
                </label>
                <label className="mode-option">
                  <input type="radio" name="mode" value="hybrid" />
                  <span>Hybrid</span>
                </label>
                <label className="mode-option">
                  <input type="radio" name="mode" value="onsite" />
                  <span>Onsite</span>
                </label>
              </div>
            </div>
            
            <div className="form-group">
              <label className="input-label">Experience Level</label>
              <select className="select-input">
                <option value="">Select experience level</option>
                <option value="entry">Entry Level</option>
                <option value="mid">Mid Level</option>
                <option value="senior">Senior Level</option>
                <option value="lead">Lead / Principal</option>
                <option value="executive">Executive</option>
              </select>
            </div>
            
            <div className="form-actions">
              <Button variant="primary" size="base" disabled>
                Save Preferences (Coming Soon)
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
