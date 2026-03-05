# Route Skeleton & Navigation Documentation

## Overview

A complete route skeleton and shared navigation shell has been implemented following the Premium SaaS Design System strictly.

---

## Routes Created

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Dashboard | Home page (default) |
| `/saved` | Saved | Saved jobs section |
| `/digest` | Digest | Digest/briefing section |
| `/settings` | Settings | User settings |
| `/proof` | Proof | Proof/verification section |
| `*` | NotFound | 404 page for unknown paths |

---

## Components Built

### 1. TopNavigation Bar
**Location:** `src/components/layout/TopNavigation.jsx`

**Features:**
- Clean, minimal styling
- Links: Dashboard | Saved | Digest | Settings | Proof
- Active link has deep red underline (#8B0000)
- No flashy hover effects
- Responsive hamburger menu on mobile

**Design Details:**
- Background: #FFFFFF (white)
- Border: 1px solid #D8D4CF
- Height: 64px
- Sticky positioning (stays at top)
- Active state: 2px solid border-bottom in #8B0000

### 2. AppLayout
**Location:** `src/components/layout/AppLayout.jsx`

**Purpose:**
- Provides shared navigation across all routes
- Maintains off-white background (#F7F6F3)
- Uses React Router's `<Outlet>` for nested routing

### 3. PlaceholderPage
**Location:** `src/pages/PlaceholderPage.jsx`

**Shows:**
- Large serif heading with page name
- Muted subtext: "This section will be built in the next step."
- Centered layout
- Maximum text width: 720px

### 4. NotFound (404 Page)
**Location:** `src/pages/NotFound.jsx`

**Shows:**
- "Page Not Found" heading
- Subtext: "The page you are looking for does not exist."
- "Return to Dashboard" link
- Never shows blank screen

---

## Navigation Behavior

### Desktop (>768px)
- Horizontal navigation menu
- All links visible
- Active link highlighted with deep red underline
- Smooth transitions (200ms ease-in-out)

### Mobile (≤768px)
- Hamburger menu icon (3 bars)
- Dropdown panel on toggle
- Clean, minimal animation
- Same design rules maintained
- No gradients, neon colors, or animation noise

### Active Link Styling
```css
.nav-link.active {
  color: #111111;
  border-bottom-color: #8B0000;
}
```

### Click Behavior
- ✅ No page reload
- ✅ No flicker
- ✅ Instant client-side navigation
- ✅ Menu closes automatically on mobile after selection

---

## Responsive Breakpoints

### Desktop: >768px
- Full horizontal menu
- Hamburger hidden

### Mobile: ≤768px
- Hamburger menu visible
- Dropdown navigation panel
- Full-width menu items
- Different active state styling (left border instead of bottom)

---

## Color Usage

All colors follow the design system tokens:

| Element | Color Token | Value |
|---------|-------------|-------|
| Nav Background | --color-bg-secondary | #FFFFFF |
| Nav Border | --color-border | #D8D4CF |
| Brand Text | --color-text-primary | #111111 |
| Nav Links (inactive) | --color-text-secondary | #555555 |
| Nav Links (active) | --color-text-primary | #111111 |
| Active Underline | --color-accent | #8B0000 |
| Hover State | --color-accent-hover | #A00000 |

---

## Typography

### Brand Name
- Font: Serif (Georgia/Times New Roman)
- Size: 24px
- Weight: Bold (700)

### Navigation Links
- Font: Sans-serif (system fonts)
- Size: 16px
- Weight: Medium (500)

### Page Headings (Placeholder)
- Font: Serif
- Size: 48px
- Weight: Bold

### Page Subtext
- Font: Sans-serif
- Size: 18px
- Weight: Normal
- Color: #555555

---

## File Structure

```
/src
  /components
    /layout
      - TopNavigation.jsx       ← Main navigation component
      - TopNavigation.css
      - AppLayout.jsx           ← Layout wrapper with Outlet
      - AppLayout.css
  /pages
      - Dashboard.jsx           ← Home route (/)
      - Saved.jsx               ← Saved route (/saved)
      - Digest.jsx              ← Digest route (/digest)
      - Settings.jsx            ← Settings route (/settings)
      - Proof.jsx               ← Proof route (/proof)
      - NotFound.jsx            ← 404 route (*)
      - PlaceholderPage.jsx     ← Reusable placeholder
      - PlaceholderPage.css
      - NotFound.css
  - App.jsx                     ← Route configuration
```

---

## Routing Implementation

### React Router v6 Configuration

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<AppLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="saved" element={<Saved />} />
      <Route path="digest" element={<Digest />} />
      <Route path="settings" element={<Settings />} />
      <Route path="proof" element={<Proof />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
</BrowserRouter>
```

### Key Features
- Nested routes with `<Outlet>`
- Index route for home page
- Catch-all route for 404
- Client-side navigation (no page reloads)

---

## Testing the Navigation

### 1. Start Development Server
```bash
npm run dev
```

### 2. Test Each Route
- Navigate to http://localhost:5173
- Click each nav link: Dashboard, Saved, Digest, Settings, Proof
- Verify active link has red underline
- Verify no page reload on navigation

### 3. Test Mobile View
- Resize browser to ≤768px
- Click hamburger menu
- Verify dropdown opens smoothly
- Click a nav item
- Verify menu closes automatically

### 4. Test 404 Page
- Navigate to any unknown path (e.g., /random-page)
- Verify 404 page displays
- Verify "Return to Dashboard" link works

---

## Design Principles Applied

✅ **Calm**: No visual noise, clean navigation
✅ **Intentional**: Every element serves a purpose
✅ **Coherent**: Consistent styling throughout
✅ **Confident**: Minimal, professional appearance

❌ No gradients
❌ No glassmorphism
❌ No neon colors
❌ No animation noise
❌ No heavy shadows
❌ No flashy hover effects

---

## Accessibility

- Semantic HTML (`<nav>`, `<main>`)
- ARIA label on hamburger button
- Keyboard navigation support
- Visible focus states
- Screen reader friendly

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Next Steps

This route skeleton is ready for feature implementation:

1. Replace placeholder pages with actual content
2. Add data fetching as needed
3. Implement state management if required
4. Build out individual page features

The navigation shell will remain consistent across all pages.

---

## Quick Reference

### Navigation Links
```
Dashboard → /
Saved → /saved
Digest → /digest
Settings → /settings
Proof → /proof
```

### Active State
Deep red underline (#8B0000) appears only on the current route.

### Mobile Menu
Hamburger icon (☰) appears at ≤768px viewport width.

### 404 Handling
Any unknown route automatically shows the Not Found page.
