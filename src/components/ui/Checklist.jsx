import './Checklist.css';

/**
 * Checklist Component - Premium SaaS Design System
 * 
 * Displays checklist items with checkbox style:
 * □ UI Built
 * □ Logic Working
 * □ Test Passed
 * □ Deployed
 */
export default function Checklist({ items }) {
  return (
    <div className="checklist">
      {items.map((item, index) => (
        <div key={index} className="checklist-item">
          <span className={`checklist-checkbox ${item.checked ? 'checked' : ''}`}>
            {item.checked ? '✓' : '□'}
          </span>
          <span className={`checklist-label ${item.checked ? 'checked' : ''}`}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
