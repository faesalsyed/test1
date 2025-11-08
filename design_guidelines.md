# EcoTransit Design Guidelines

## Design Approach

**System:** Material Design with mapping application influences (Google Maps, Citymapper)
**Rationale:** Data-rich transit application requiring clear information hierarchy, real-time updates, and map-centric interfaces

## Typography System

**Font Stack:** 
- Primary: Inter (Google Fonts) - headings, UI labels, buttons
- Secondary: Roboto Mono (Google Fonts) - data displays, timestamps, coordinates

**Scale:**
- H1: text-4xl font-bold (page titles)
- H2: text-2xl font-semibold (section headers)
- H3: text-xl font-medium (card titles, bus IDs)
- Body: text-base (default content)
- Small: text-sm (metadata, timestamps)
- Micro: text-xs (labels, captions)

## Layout System

**Spacing Units:** Tailwind utilities: 2, 4, 8, 12, 16, 24
- Component padding: p-4, p-6
- Section spacing: gap-8, gap-12
- Card margins: m-4
- Button padding: px-6 py-3

**Grid Structure:**
- Admin dashboard: 12-column grid with sidebar (col-span-3) + main (col-span-9)
- Map page: Full-width map with floating overlay panels
- Driver simulator: Single column max-w-2xl centered

## Core Components

### Navigation
- Top bar (h-16) with app logo, user role indicator, and primary navigation links
- Sticky positioning for map/admin views
- Icons from Heroicons (outline style) via CDN

### Map Interface (/map)
- Full viewport height map container
- Floating control panel (top-right, w-80) with rounded-xl shadow-lg
- Bus markers clickable with hover elevation
- ETA popup card: rounded-lg, p-6, with bus_id header, countdown timer, and confidence indicator
- Bottom sheet for mobile: slide-up panel with bus list

### Admin Dashboard (/admin)
- Left sidebar: navigation menu, stats summary (total CO2 saved in large text-3xl)
- Main area: split into live map (h-96) and data tables below
- Experiments table: striped rows, sortable headers, action buttons (Approve/Reject)
- Real-time metrics: cards with icon, value (text-2xl font-bold), and label
- Use grid-cols-3 for metric cards

### Driver Simulator (/driver)
- Centered single-column layout (max-w-2xl)
- Control panel card with:
  - Bus ID selector (dropdown)
  - Speed slider with visible value display
  - Start/Stop toggle buttons (large, px-8 py-4)
  - Loop control checkbox
- Status indicator: connection state badge (top-right of card)
- Live GPS coordinates display in monospace font
- CSV upload zone (dashed border, p-8) for custom route files

### Data Visualization
- Line charts for route comparison: thin stroke, grid lines, tooltips on hover
- Progress bars for fuel savings: h-3 rounded-full with fill animation
- Badge system for model types: "Python" vs "Fallback" - small rounded pills

### Forms & Inputs
- Consistent input height: h-12
- Border radius: rounded-lg for inputs, rounded-full for search
- Label above input with text-sm font-medium
- Helper text below in text-xs
- Button hierarchy:
  - Primary: solid fill, px-6 py-3, rounded-lg
  - Secondary: outlined, same padding
  - Tertiary: text-only with underline on hover

### Cards & Containers
- Standard card: rounded-xl, p-6, shadow-md
- Elevated card (for important data): shadow-xl
- Section containers: max-w-7xl mx-auto for desktop
- Map overlays: backdrop-blur-lg with semi-transparent backgrounds (use backdrop-blur, not color values)

### Alerts & Notifications
- Fallback mode banner: full-width, h-12, fixed top, with warning icon
- Toast notifications: bottom-right, w-80, slide-in animation
- Status indicators: small dot (w-2 h-2 rounded-full) + text label

## Component Library

**Icons:** Heroicons (CDN) - outline for navigation, solid for actions
**Charts:** Chart.js or Recharts for route comparison and statistics
**Map:** Google Maps JavaScript API with custom styled markers
**Tables:** Sortable headers, zebra striping, sticky header on scroll

## Accessibility

- All interactive elements: min height 44px (touch target)
- Form inputs: proper label association with htmlFor
- Keyboard navigation: visible focus rings (ring-2 ring-offset-2)
- Map controls: accessible alt text and ARIA labels
- Real-time updates: ARIA live regions for screen readers

## Page-Specific Layouts

**/map (Passenger View)**
- Full-screen map as primary content
- Floating search bar (top-center, w-96)
- Bus list sidebar (collapsible on mobile)
- No hero section - immediate utility

**/admin (Admin Dashboard)**
- Persistent left sidebar (w-64) with navigation
- Header bar with page title and action buttons
- Grid layout for metrics (grid-cols-4 gap-6)
- Tables with fixed header, max-h-96 overflow-y-auto
- Experiments table sortable by date/status

**/driver (Driver Simulator)**
- Clean, focused single-purpose interface
- Large control buttons for touch-friendly operation
- Real-time feedback panel with monospace coordinates
- Progress indicator for CSV playback
- No distractions - pure functionality

## Animations

**Minimal Use Only:**
- Button states: subtle scale on active (scale-95)
- Loading indicators: spinner for API calls
- Map marker drop: ease-out entrance
- No scroll animations or parallax effects

## Images

**Not applicable** - This is a functional dashboard/mapping application. All visual content is dynamic (maps, data, charts). No hero images or decorative photography needed.