import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import './Landing.css';

/**
 * Landing Page - Job Notification Tracker
 * 
 * Headline: "Stop Missing The Right Jobs."
 * Subtext: "Precision-matched job discovery delivered daily at 9AM."
 * CTA: "Start Tracking" → navigates to /settings
 */
export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="landing-headline">Stop Missing The Right Jobs.</h1>
        <p className="landing-subtext">
          Precision-matched job discovery delivered daily at 9AM.
        </p>
        <Button 
          variant="primary" 
          size="lg"
          onClick={() => navigate('/settings')}
        >
          Start Tracking
        </Button>
      </div>
    </div>
  );
}
