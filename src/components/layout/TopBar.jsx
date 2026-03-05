import ProgressIndicator from '../ui/ProgressIndicator';
import Badge from '../ui/Badge';
import './TopBar.css';

/**
 * Top Bar Component - Premium SaaS Design System
 * 
 * Structure:
 * - Left: App name (Job Notification App)
 * - Center: Progress indicator (Step X / Y)
 * - Right: Status badge (Not Started / In Progress / Shipped)
 */
export default function TopBar({ 
  appName = 'Job Notification App',
  currentStep,
  totalSteps,
  status = 'Not Started' // 'Not Started' | 'In Progress' | 'Shipped'
}) {
  const getStatusVariant = () => {
    switch (status) {
      case 'Shipped':
        return 'success';
      case 'In Progress':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <h1 className="top-bar-title">{appName}</h1>
      </div>
      
      <div className="top-bar-center">
        {currentStep && totalSteps && (
          <ProgressIndicator current={currentStep} total={totalSteps} />
        )}
      </div>
      
      <div className="top-bar-right">
        <Badge variant={getStatusVariant()} size="base">
          {status}
        </Badge>
      </div>
    </header>
  );
}
