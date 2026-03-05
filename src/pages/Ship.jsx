import { useState, useEffect } from 'react';
import { areAllTestsPassed } from '../utils/testChecklist';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import './Ship.css';

/**
 * Ship Page - Job Notification Tracker
 * Route: /jt/08-ship
 * 
 * Locked until all 10 tests pass.
 */
export default function Ship() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Check if all tests are passed on mount and whenever storage changes
  useEffect(() => {
    const checkTests = () => {
      const allPassed = areAllTestsPassed();
      setIsUnlocked(allPassed);
    };

    checkTests();

    // Listen for localStorage changes (in case tests completed in another tab)
    window.addEventListener('storage', checkTests);
    
    // Also check periodically in case user completes tests in same session
    const interval = setInterval(checkTests, 1000);

    return () => {
      window.removeEventListener('storage', checkTests);
      clearInterval(interval);
    };
  }, []);

  const handleGoToTests = () => {
    window.location.href = '/jt/07-test';
  };

  return (
    <div className="ship-page">
      <div className="ship-container">
        {!isUnlocked ? (
          /* LOCKED STATE */
          <Card className="ship-locked-card">
            <div className="lock-icon">🔒</div>
            <h1 className="ship-title">Shipping Locked</h1>
            <p className="ship-message">
              Complete all tests before shipping.
            </p>
            <p className="ship-submessage">
              You must pass all 10 tests in the checklist to unlock this page.
            </p>
            <Button
              variant="primary"
              size="base"
              onClick={handleGoToTests}
            >
              Go to Test Checklist
            </Button>
          </Card>
        ) : (
          /* UNLOCKED STATE */
          <Card className="ship-unlocked-card">
            <div className="unlock-icon">🎉</div>
            <h1 className="ship-title">Ready to Ship!</h1>
            <p className="ship-message-success">
              ✓ All 10 tests have been completed successfully.
            </p>
            <p className="ship-submessage-success">
              Your Job Notification Tracker is ready for production deployment.
            </p>
            
            <div className="ship-actions">
              <Button
                variant="primary"
                size="base"
                onClick={() => alert('Congratulations! Your app is production-ready.')}
              >
                Confirm Shipment
              </Button>
              <Button
                variant="secondary"
                size="base"
                onClick={handleGoToTests}
              >
                Review Tests
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
