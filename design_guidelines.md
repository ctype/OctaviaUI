# OCTAVIA Design Guidelines

## Design Approach: Accessibility-First Agricultural Platform

**Selected Approach**: Custom Design System optimized for rural agricultural users with low digital literacy
**Core Principle**: Every interaction must be obvious, immediate, and completable in 2-3 taps maximum

## Typography System

**Primary Font Family**: Noto Sans (via Google Fonts CDN)
- Excellent support for Hindi, Marathi, Gujarati, and English
- High readability at all sizes
- Available weights: 400 (Regular), 600 (Semibold), 700 (Bold)

**Type Scale**:
- Hero/Display: text-4xl to text-6xl (farmer name, yield numbers, prices)
- Section Headers: text-2xl to text-3xl (page titles, card headers)
- Primary Content: text-xl to text-2xl (task descriptions, weather info)
- Supporting Text: text-lg (metadata, timestamps)
- Small Labels: text-base (minimal use)

**Hierarchy Rules**:
- All critical information uses text-xl or larger
- Icon labels and button text: text-lg minimum
- Number displays (prices, yields, temperature): text-3xl to text-5xl with font-bold
- Multi-language text maintains consistent sizing across scripts

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16
- Component padding: p-6 to p-8
- Card spacing: gap-6 to gap-8
- Section margins: my-12 to my-16
- Mobile touch target minimum: p-6 (48px minimum)

**Grid Structure**:
- Mobile (base): Single column, full-width cards
- Tablet (md:): Maximum 2 columns for comparison views only
- Desktop (lg:): Maximum 3 columns for dashboard widgets, task lists remain 1-2 columns

**Container Strategy**:
- Dashboard: Full-width with max-w-7xl centered
- Content pages: max-w-4xl for readability
- Critical actions: Always prominent, never nested

## Component Library

### Navigation
**Top Bar**: 
- Sticky position with farmer profile, location, and farm details
- Profile icon (left), location pin icon (center), notification bell (right)
- Background with subtle border-b

**Bottom Navigation** (Mobile Primary):
- 5 large icon buttons: Home, Tasks, Weather, Price, Help
- Icons from Heroicons (outline for inactive, solid for active)
- Text labels always visible below icons (text-sm minimum)
- Active state with strong visual indicator

**Desktop Side Navigation**:
- Left sidebar with same 5 sections
- Icons + text labels, expanded by default
- Collapsible on smaller desktop views

### Cards & Containers

**Primary Action Cards**:
- Rounded corners (rounded-2xl)
- Generous padding (p-8)
- Shadow elevation (shadow-lg)
- Color-coded left border (border-l-8) for urgency

**Task Cards** (Color-Coded Urgency):
- RED cards: Urgent tasks, warm red accent
- ORANGE cards: Important tasks, amber accent
- YELLOW cards: Plan ahead, yellow accent
- GREEN cards: Completed/good status, emerald accent

**Progress Indicators**:
- Large visual progress bars (h-8 to h-12)
- Dual-color showing current vs. potential
- Percentage text overlaid (text-2xl, font-bold)
- Emoji indicators (😊 for good, 😟 for needs improvement)

### Buttons

**Size Variants**:
- Primary action buttons: px-8 py-6, text-xl
- Secondary buttons: px-6 py-4, text-lg
- Icon buttons: min-w-16 min-h-16

**Button Styles**:
- Primary: Solid with strong contrast
- Secondary: Outlined with thick border (border-2)
- Success: Green for completion/confirmation
- Danger: Red for urgent actions
- All buttons include icon + text (never icon-only)

**Special Buttons**:
- "Call Expert" - Extra prominent with phone icon, green background
- "Watch Video" - Play icon, distinct video indicator
- "Mark as Done" - Checkmark icon, success styling
- Language switcher - Large flag icons + language name

### Data Display

**Yield Comparison Widget**:
- Large horizontal bars comparing current vs. possible yield
- Numbers displayed prominently above/within bars
- Difference calculation highlighted ("You can grow 600 kg MORE")
- Visual gap indicator between bars

**Price Display**:
- Extra-large rupee symbol and price (text-5xl)
- Trend arrows (↑↓) with corresponding indicators
- 30-day line graph with simple, thick lines
- Comparison table with last week/month/year

**Weather Cards**:
- Oversized weather icons (custom or from weather icon set)
- Temperature in text-4xl
- 7-day forecast with icon + temperature in grid
- Alert boxes with warning icon for adverse weather

### Forms & Inputs

**Form Fields**:
- Extra-large input height (h-16 minimum)
- Clear labels above inputs (never placeholder-only)
- Validation states with icon + color + text
- Voice input icon on all text fields

**Language Selector**:
- Grid of large buttons (4 languages)
- Flag icon + language name in native script
- Active language highlighted with border and checkmark

### Media Integration

**Images**:
- Task images: Problem identification photos, square format (aspect-square)
- Success stories: Farmer photos, rounded edges
- Instructional images: Step-by-step visual guides

**Video Thumbnails**:
- Large play button overlay
- Duration badge (e.g., "2 min")
- Language indicator badge
- Thumbnail shows first frame or custom preview

## Iconography

**Icon Library**: Heroicons via CDN
- Weather: Use appropriate weather condition icons (sun, cloud, rain combinations)
- Tasks: Alert triangle, water drop, seedling
- Actions: Phone, video camera, checkmark, calendar
- Navigation: Home, clipboard, cloud-sun, currency-rupee, question-mark-circle

**Icon Sizing**:
- Navigation: w-8 h-8
- Card headers: w-10 h-10
- Large action buttons: w-12 h-12
- Status indicators: w-6 h-6

**Icon Treatment**:
- Always paired with text labels
- Color matches urgency/category
- Consistent stroke width across interface

## Accessibility & Localization

**Touch Targets**:
- Minimum 48×48px (p-6 or larger)
- Generous spacing between interactive elements (gap-6)
- No small tap targets or dense layouts

**Text Rendering**:
- Line height: leading-relaxed for body text
- Letter spacing: tracking-normal (no tight spacing)
- Text alignment: Left-aligned for RTL script compatibility
- Contrast ratios exceed WCAG AAA standards

**Multi-Language Support**:
- Font stack includes all Indian language glyphs
- Dynamic text sizing to accommodate script variations
- RTL-ready layout structure (though not required for these languages)
- Language-specific number formatting (Indian numbering system)

**Offline Indicators**:
- Clear visual badge when offline
- Syncing status with loading animation
- Cached content marked distinctly

## Visual Patterns

**Empty States**:
- Large icon illustration
- Brief, encouraging text
- Single clear action button

**Loading States**:
- Simple spinner for quick loads
- Progress indication for longer operations
- Skeleton screens for predictable content

**Error States**:
- Friendly language (no technical jargon)
- Clear recovery action
- WhatsApp/phone support option always visible

## Page-Specific Layouts

**Dashboard Layout**:
- Profile header (sticky)
- "Your Crop Today" hero card with progress visualization
- "What To Do Today" task cards (stacked vertically)
- Three bottom widgets in row on desktop, stacked on mobile (Weather, Price, Expert)

**Task List Layout**:
- Filter/sort at top (Pending/Completed toggle)
- Color-coded task cards stacked vertically
- Each card fully self-contained with all actions
- Completed tasks below pending, visually de-emphasized

**Weather Page Layout**:
- Large "today" card at top
- 7-day forecast in horizontal scroll or grid
- Alert banner if weather warnings exist

**Market Price Layout**:
- Hero price display with trend
- Graph below price
- MSP and mandi information cards
- Selling advice box

**Help Center Layout**:
- Categorized sections (Videos, Expert Contact, FAQs)
- Video library in grid of thumbnails
- Prominent "Call Now" / "WhatsApp" buttons
- Success stories as horizontal carousel