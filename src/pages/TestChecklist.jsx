import { useState, useEffect } from 'react';
import { 
  TEST_CHECKLIST_ITEMS, 
  getAllTestStatuses, 
  updateTestStatus,
  getPassedTestsCount,
  resetAllTestStatuses
} from '../utils/testChecklist';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import './TestChecklist.css';

/**
 * Test Checklist Page - Job Notification Tracker
 * Route: /jt/07-test
 * 
 * Built-in testing system to verify all features work correctly.
 */
export default function TestChecklist() {
  const [testStatuses, setTestStatuses] = useState({});
  const [showTooltips, setShowTooltips] = useState(false);

  // Load test statuses on mount
  useEffect(() => {
    setTestStatuses(getAllTestStatuses());
  }, []);

  const handleToggleTest = (testId) => {
    const newStatus = !testStatuses[testId];
    const updatedStatuses = updateTestStatus(testId, newStatus);
    setTestStatuses(updatedStatuses);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all test statuses?')) {
      resetAllTestStatuses();
      setTestStatuses({});
    }
  };

  const passedCount = getPassedTestsCount();
  const isAllPassed = passedCount === TEST_CHECKLIST_ITEMS.length;

  return (
    <div className="test-checklist-page">
      <div className="test-checklist-container">
        <header className="test-header">
          <h1 className="test-title">Test Checklist</h1>
          <p className="test-subtitle">
            Verify all features are working correctly before shipping
          </p>
        </header>

        {/* Test Result Summary */}
        <Card className="test-summary-card">
          <div className="test-summary-content">
            <div className="test-score">
              <span className={`score-number ${isAllPassed ? 'success' : 'warning'}`}>
                {passedCount}
              </span>
              <span className="score-total"> / 10</span>
            </div>
            <div className="test-status-text">
              <h2 className="status-heading">
                Tests Passed: {passedCount} / 10
              </h2>
              {!isAllPassed && (
                <p className="status-warning">
                  Resolve all issues before shipping.
                </p>
              )}
              {isAllPassed && (
                <p className="status-success">
                  ✓ All tests passed! Ready to ship.
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Checklist */}
        <Card className="checklist-card">
          <div className="checklist-header">
            <h3 className="checklist-title">Testing Checklist</h3>
            <div className="checklist-actions">
              <label className="tooltip-toggle">
                <input
                  type="checkbox"
                  checked={showTooltips}
                  onChange={(e) => setShowTooltips(e.target.checked)}
                />
                Show "How to test"
              </label>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleReset}
              >
                Reset Test Status
              </Button>
            </div>
          </div>

          <div className="checklist-items">
            {TEST_CHECKLIST_ITEMS.map((item) => (
              <div key={item.id} className="checklist-item">
                <label className="checklist-item-label">
                  <input
                    type="checkbox"
                    className="checklist-checkbox"
                    checked={testStatuses[item.id] || false}
                    onChange={() => handleToggleTest(item.id)}
                  />
                  <span className={`checklist-text ${testStatuses[item.id] ? 'checked' : ''}`}>
                    {item.label}
                  </span>
                </label>

                {showTooltips && (
                  <div className="how-to-test">
                    <span className="tooltip-icon">ℹ️</span>
                    <span className="tooltip-text">{item.howToTest}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Ship Link Preview */}
        <div className="ship-preview">
          <p className="ship-preview-text">
            Once all tests pass, you can proceed to{' '}
            <a href="/jt/08-ship" className={isAllPassed ? 'ship-link-active' : 'ship-link-disabled'}>
              /jt/08-ship
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
