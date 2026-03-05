# Quick Start Guide - Design System

## Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at: http://localhost:5173

---

## Routes & Navigation

### Available Routes
- `/` → Dashboard (Home)
- `/saved` → Saved Jobs
- `/digest` → Digest
- `/settings` → Settings
- `/proof` → Proof
- `*` → 404 Not Found (for unknown paths)

### Navigation Features
- Shared top navigation bar across all pages
- Active link highlighted with deep red underline (#8B0000)
- Responsive hamburger menu on mobile
- Client-side routing (no page reloads)
- Automatic 404 handling for unknown routes

---

## Design System Structure

### All Components Are Ready To Use

#### Layout Components
- `TopBar` - App header with progress indicator
- `ContextHeader` - Page title and subtitle
- `Workspace` - Primary content area (70%)
- `SecondaryPanel` - Side panel (30%)
- `ProofFooter` - Progress checklist footer

#### UI Components
- `Button` - Primary and secondary buttons
- `Input` - Form inputs with validation
- `Card` - Content containers
- `Badge` - Status indicators
- `ProgressIndicator` - Step counter
- `Checklist` - Checkbox list

---

## Usage Example

```jsx
import Layout from './components/layout/Layout';
import Button from './components/ui/Button';
import Card from './components/ui/Card';

function MyPage() {
  return (
    <Layout
      topBarProps={{ 
        currentStep: 1, 
        totalSteps: 5,
        status: 'In Progress'
      }}
      contextHeaderProps={{
        title: "Welcome",
        subtitle: "Get started with your first task"
      }}
      secondaryPanelContent={
        <div>
          <h4>Instructions</h4>
          <p>Follow these steps...</p>
        </div>
      }
    >
      <Card title="My Card">
        <p>Content goes here</p>
        <Button variant="primary">Action</Button>
      </Card>
    </Layout>
  );
}
```

---

## Color Palette (Maximum 4 Colors)

| Purpose | Color | Hex |
|---------|-------|-----|
| Background | Off-white | #F7F6F3 |
| Text | Black | #111111 |
| Accent | Deep Red | #8B0000 |
| Success | Muted Green | #5B7C5E |
| Warning | Muted Amber | #B8860B |

---

## Spacing Scale (Only These Values)

- `--spacing-1`: 8px
- `--spacing-2`: 16px
- `--spacing-3`: 24px
- `--spacing-4`: 40px
- `--spacing-5`: 64px

**Never use random values like 13px or 27px**

---

## Typography Rules

### Headings (Serif)
```css
h1: 48px
h2: 40px
h3: 32px
h4: 24px
```

### Body (Sans-serif)
```css
Base: 16-18px
Line-height: 1.6-1.8
Max-width: 720px
```

---

## Component Quick Reference

### Button
```jsx
<Button variant="primary" size="base">Click Me</Button>
```

### Input
```jsx
<Input 
  label="Email" 
  type="email"
  error="Invalid email"
/>
```

### Card
```jsx
<Card title="Title" subtitle="Subtitle">
  Content
</Card>
```

### Badge
```jsx
<Badge variant="success">Active</Badge>
```

---

## Design Philosophy Checklist

✅ Calm - No visual noise
✅ Intentional - Every element has purpose
✅ Coherent - Consistent throughout
✅ Confident - Not flashy or playful

❌ No gradients
❌ No glassmorphism
❌ No neon colors
❌ No animation noise
❌ No decorative fonts

---

## File Locations

```
/src/styles/
  tokens.css      - Design tokens (colors, spacing, etc.)
  global.css      - Reset and base styles
  utilities.css   - Helper classes

/src/components/
  /ui             - Reusable UI components
  /layout         - Layout components

/src/pages/
  DesignSystem.jsx - Component showcase
```

---

## Need Help?

See full documentation: [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)
