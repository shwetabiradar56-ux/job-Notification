import Checklist from '../ui/Checklist';
import './ProofFooter.css';

/**
 * Proof Footer Component - Premium SaaS Design System
 * 
 * Checklist style:
 * □ UI Built
 * □ Logic Working
 * □ Test Passed
 * □ Deployed
 */
export default function ProofFooter({ items }) {
  const defaultItems = [
    { label: 'UI Built', checked: false },
    { label: 'Logic Working', checked: false },
    { label: 'Test Passed', checked: false },
    { label: 'Deployed', checked: false }
  ];

  const checklistItems = items || defaultItems;

  return (
    <footer className="proof-footer">
      <div className="proof-footer-content">
        <span className="proof-footer-label">Progress:</span>
        <Checklist items={checklistItems} />
      </div>
    </footer>
  );
}
