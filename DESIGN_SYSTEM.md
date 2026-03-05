# Premium SaaS Design System
## Job Notification App

A calm, intentional, and coherent design system built for a serious B2C product company.

---

## Design Philosophy

- **Calm**: No visual noise, no anxiety-inducing elements
- **Intentional**: Every element serves a purpose
- **Coherent**: Consistent across all components
- **Confident**: Doesn't need to shout to be noticed

### What We Avoid
- ❌ Gradients
- ❌ Glassmorphism
- ❌ Neon colors
- ❌ Animation noise
- ❌ Flashy effects
- ❌ Playful elements

---

## Color System

Maximum 4 colors across entire UI:

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg-primary` | #F7F6F3 | Off-white background (not pure white) |
| `--color-text-primary` | #111111 | Primary text color |
| `--color-accent` | #8B0000 | Deep red for primary actions |
| `--color-success` | #5B7C5E | Muted green for success states |
| `--color-warning` | #B8860B | Muted amber for warnings |
| `--color-error` | #8B0000 | Deep red for errors |
| `--color-border` | #D8D4CF | Subtle borders |

---

## Typography

### Font Families
- **Headings**: Georgia, Times New Roman, serif
- **Body**: System fonts (-apple-system, BlinkMacSystemFont, Segoe UI, etc.)

### Font Sizes
- `--font-size-xs`: 12px
- `--font-size-sm`: 14px
- `--font-size-base`: 16px
- `--font-size-lg`: 18px
- `--font-size-xl`: 24px
- `--font-size-2xl`: 32px
- `--font-size-3xl`: 40px
- `--font-size-4xl`: 48px

### Line Heights
- Tight: 1.4 (for headings)
- Base: 1.6 (for body)
- Relaxed: 1.8 (for generous spacing)

### Text Block Max Width
- 720px for optimal readability

---

## Spacing System

**Only use this scale**: 8px, 16px, 24px, 40px, 64px

```css
--spacing-0: 0px;
--spacing-1: 8px;
--spacing-2: 16px;
--spacing-3: 24px;
--spacing-4: 40px;
--spacing-5: 64px;
```

Never use random spacing values like 13px or 27px. Whitespace must feel intentional.

---

## Global Layout Structure

Every page follows this structure:

```
[Top Bar]
↓
[Context Header]
↓
[Primary Workspace (70%)] + [Secondary Panel (30%)]
↓
[Proof Footer]
```

### Top Bar
- **Left**: App name (Job Notification App)
- **Center**: Progress indicator (Step X / Y)
- **Right**: Status badge (Not Started / In Progress / Shipped)

### Context Header
- Large serif headline
- One-line subtext
- Clear purpose
- No hype language

### Primary Workspace (70%)
- Clean cards
- Predictable components
- No crowding
- Subtle borders
- No heavy shadows

### Secondary Panel (30%)
- Step explanation
- Copyable prompt box
- Buttons styled consistently

### Proof Footer
Checklist style:
```
□ UI Built
□ Logic Working
□ Test Passed
□ Deployed
```

---

## Components

### Button

**Variants:**
- Primary: Solid deep red (#8B0000)
- Secondary: Outlined

**Sizes:**
- Small (32px height)
- Base (40px height)
- Large (48px height)

```jsx
<Button variant="primary" size="base">Click Me</Button>
<Button variant="secondary" size="lg">Large Action</Button>
```

### Input

**Features:**
- Clean borders
- Clear focus state
- Error states
- Label support

```jsx
<Input 
  label="Email" 
  type="email" 
  placeholder="Enter your email"
  helperText="We'll never share your email"
/>

<Input 
  label="Password" 
  type="password"
  error="Password must be at least 8 characters"
/>
```

### Card

**Features:**
- Subtle border
- No drop shadows
- Optional header with title/subtitle
- Optional footer

```jsx
<Card 
  title="Card Title" 
  subtitle="Optional subtitle"
  footer={<Button>Action</Button>}
>
  Card content goes here
</Card>
```

### Badge

**Variants:**
- Default: Gray
- Success: Muted green
- Warning: Muted amber
- Error: Deep red

```jsx
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Failed</Badge>
```

### Progress Indicator

Displays: "Step X / Y"

```jsx
<ProgressIndicator current={3} total={5} />
```

### Checklist

Used in Proof Footer component.

```jsx
<Checklist items={[
  { label: 'UI Built', checked: true },
  { label: 'Logic Working', checked: false }
]} />
```

---

## Component Rules

### Buttons
- Primary button: solid deep red (#8B0000)
- Secondary button: outlined
- Same border radius everywhere (8px)
- Transitions: 200ms ease-in-out

### Inputs
- Clean borders (1px solid #D8D4CF)
- Clear focus state (2px outline #111111)
- Height: 48px
- Border radius: 8px

### Cards
- Subtle border (1px solid #D8D4CF)
- No drop shadows
- Border radius: 12px
- Background: #FFFFFF

---

## Interaction Rules

### Transitions
- Duration: 150–200ms
- Timing: ease-in-out
- No bounce
- No parallax

### Hover States
- Subtle color changes
- Slight scale transform (0.98) on active
- No dramatic effects

### Focus States
- 2px solid outline
- Offset: 2px
- Color: #111111

---

## Error & Empty States

### Errors
- Must clearly explain what went wrong
- Must explain how to fix it
- Never blame the user
- Use clear, helpful language

### Empty States
- Guide to next action
- Never leave blank screens
- Provide clear direction
- Maintain calm, confident tone

---

## Utility Classes

### Spacing
```css
.m-1 { margin: 8px }
.m-2 { margin: 16px }
.p-3 { padding: 24px }
.gap-4 { gap: 40px }
```

### Typography
```css
.text-primary { color: #111111 }
.font-heading { font-family: Georgia, serif }
.text-xl { font-size: 24px }
.font-bold { font-weight: 700 }
```

### Layout
```css
.flex { display: flex }
.items-center { align-items: center }
.justify-between { justify-content: space-between }
```

---

## File Structure

```
/src
  /components
    /layout
      - TopBar.jsx
      - ContextHeader.jsx
      - Workspace.jsx
      - SecondaryPanel.jsx
      - ProofFooter.jsx
      - Layout.jsx
    /ui
      - Button.jsx
      - Input.jsx
      - Card.jsx
      - Badge.jsx
      - ProgressIndicator.jsx
      - Checklist.jsx
  /styles
    - tokens.css (design tokens)
    - global.css (reset & base styles)
    - utilities.css (helper classes)
  /pages
    - DesignSystem.jsx (showcase)
  - App.jsx
  - main.jsx
```

---

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview
```bash
npm run preview
```

---

## Design Principles in Practice

### 1. Calm
The off-white background (#F7F6F3) reduces eye strain compared to pure white. Colors are muted and professional.

### 2. Intentional
Every spacing value comes from the same scale. Every color serves a purpose. Nothing is arbitrary.

### 3. Coherent
The same border radius (8px) appears everywhere. The same transition timing (200ms) is used throughout.

### 4. Confident
Large, serif headings make statements. Generous whitespace shows we're not afraid of empty space.

---

## Accessibility

- All interactive elements have visible focus states
- Color is never the only way to convey information
- Text meets WCAG AA contrast requirements
- Semantic HTML is used throughout

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## License

This design system is proprietary and intended for use within the Job Notification App only.
