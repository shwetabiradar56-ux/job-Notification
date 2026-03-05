import Layout from '../components/layout/Layout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Checklist from '../components/ui/Checklist';
import './DesignSystem.css';

/**
 * Design System Showcase Page
 * Demonstrates all design system components
 */
export default function DesignSystem() {
  const checklistItems = [
    { label: 'UI Built', checked: true },
    { label: 'Logic Working', checked: true },
    { label: 'Test Passed', checked: false },
    { label: 'Deployed', checked: false }
  ];

  return (
    <div className="design-system-showcase">
      {/* Color Palette Section */}
      <section className="showcase-section">
        <h3>Color System</h3>
        <div className="color-grid">
          <div className="color-swatch" style={{ backgroundColor: '#F7F6F3' }}>
            <span>Background</span>
            <code>#F7F6F3</code>
          </div>
          <div className="color-swatch" style={{ backgroundColor: '#111111', color: '#FFFFFF' }}>
            <span>Primary Text</span>
            <code>#111111</code>
          </div>
          <div className="color-swatch" style={{ backgroundColor: '#8B0000', color: '#FFFFFF' }}>
            <span>Accent</span>
            <code>#8B0000</code>
          </div>
          <div className="color-swatch" style={{ backgroundColor: '#5B7C5E', color: '#FFFFFF' }}>
            <span>Success</span>
            <code>#5B7C5E</code>
          </div>
          <div className="color-swatch" style={{ backgroundColor: '#B8860B', color: '#FFFFFF' }}>
            <span>Warning</span>
            <code>#B8860B</code>
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section className="showcase-section">
        <h3>Typography</h3>
        <div className="typography-demo">
          <h1>Heading 1 - Serif Font</h1>
          <h2>Heading 2 - Serif Font</h2>
          <h3>Heading 3 - Serif Font</h3>
          <p>Body text at 16-18px with line-height of 1.6-1.8. This is clean, readable sans-serif typography for body content.</p>
        </div>
      </section>

      {/* Buttons Section */}
      <section className="showcase-section">
        <h3>Buttons</h3>
        <div className="button-grid">
          <Button variant="primary" size="sm">Small Primary</Button>
          <Button variant="primary" size="base">Base Primary</Button>
          <Button variant="primary" size="lg">Large Primary</Button>
          <Button variant="secondary" size="sm">Small Secondary</Button>
          <Button variant="secondary" size="base">Base Secondary</Button>
          <Button variant="secondary" size="lg">Large Secondary</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
      </section>

      {/* Inputs Section */}
      <section className="showcase-section">
        <h3>Form Inputs</h3>
        <div className="input-demo">
          <Input 
            label="Default Input" 
            placeholder="Enter text..."
            helperText="This is helper text"
          />
          <Input 
            label="Required Input" 
            placeholder="Required field..."
            required
            helperText="Fields marked with * are required"
          />
          <Input 
            label="Error State" 
            placeholder="Invalid input..."
            error="This field has an error"
          />
          <Input 
            label="Disabled Input" 
            placeholder="Cannot edit..."
            disabled
          />
        </div>
      </section>

      {/* Cards Section */}
      <section className="showcase-section">
        <h3>Cards</h3>
        <div className="card-grid">
          <Card title="Card Title" subtitle="Card subtitle goes here">
            <p>This is a card with subtle borders and no drop shadows. Clean and predictable design.</p>
          </Card>
          
          <Card 
            title="Card with Footer" 
            subtitle="Cards can have footers"
            footer={
              <div className="flex justify-end gap-2">
                <Button variant="secondary" size="sm">Cancel</Button>
                <Button variant="primary" size="sm">Confirm</Button>
              </div>
            }
          >
            <p>This card demonstrates the footer component with action buttons.</p>
          </Card>
        </div>
      </section>

      {/* Badges Section */}
      <section className="showcase-section">
        <h3>Badges</h3>
        <div className="badge-grid">
          <Badge variant="default">Default</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Error</Badge>
          <Badge variant="default" size="sm">Small</Badge>
          <Badge variant="success" size="lg">Large Success</Badge>
        </div>
      </section>

      {/* Checklist Section */}
      <section className="showcase-section">
        <h3>Checklist (Proof Footer)</h3>
        <div className="checklist-demo">
          <Checklist items={checklistItems} />
        </div>
      </section>

      {/* Spacing Section */}
      <section className="showcase-section">
        <h3>Spacing System</h3>
        <p>Only use this scale: 8px, 16px, 24px, 40px, 64px</p>
        <div className="spacing-demo">
          <div className="spacing-box" style={{ height: '8px' }}>8px</div>
          <div className="spacing-box" style={{ height: '16px' }}>16px</div>
          <div className="spacing-box" style={{ height: '24px' }}>24px</div>
          <div className="spacing-box" style={{ height: '40px' }}>40px</div>
          <div className="spacing-box" style={{ height: '64px' }}>64px</div>
        </div>
      </section>
    </div>
  );
}
