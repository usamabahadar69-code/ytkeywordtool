# Design Guidelines: YouTube SEO Keyword Generator

## Design Approach
**Selected Approach:** Design System - Productivity Tool Pattern  
**Primary Reference:** Linear + Notion hybrid  
**Rationale:** This is a utility-focused SEO research tool requiring efficient workflows, clear data hierarchy, and extended usage sessions. Design prioritizes functionality, scannability, and professional aesthetics over visual flair.

## Core Design Principles
1. **Efficiency First:** Minimize clicks, maximize information density
2. **Clear Hierarchy:** Distinct visual separation between input, actions, and results
3. **Professional Restraint:** Clean, modern interface without unnecessary decoration
4. **Dark Mode Optimized:** Reduced eye strain for extended research sessions

## Color Palette

**Dark Mode (Primary)**
- Background: 215 20% 8%
- Surface: 215 20% 12%
- Border: 215 15% 20%
- Text Primary: 215 10% 95%
- Text Secondary: 215 10% 65%
- Primary Accent: 250 80% 65% (purple-blue)
- Success: 145 65% 55%
- Error: 0 70% 60%

**Light Mode (Secondary)**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Border: 220 10% 88%
- Text Primary: 215 15% 15%
- Text Secondary: 215 10% 45%
- Primary Accent: 250 75% 58%

## Typography
**Font Stack:** System fonts (via Tailwind defaults: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto)

**Hierarchy:**
- H1 (Tool Title): text-2xl, font-semibold, tracking-tight
- H2 (Section Headers): text-lg, font-semibold
- Body (Keywords): text-sm, font-normal
- UI Text (Buttons/Labels): text-sm, font-medium
- Helper Text: text-xs, text-secondary

## Layout System
**Container:** max-w-5xl mx-auto px-4
**Spacing Scale:** Consistently use 4, 6, 8, 12, 16 units (p-4, gap-6, mb-8, py-12, space-y-16)
**Grid:** Single column on mobile, maintain same on desktop (tool is linear workflow)

## Component Specifications

### Input Section
- Full-width search input with subtle border, h-12, rounded-lg
- Button group (Generate/Expand) aligned right or inline
- Sticky top positioning (top-0 bg-background/95 backdrop-blur-sm z-10 py-4)

### Action Bar
- Horizontal flex layout with gap-3
- Secondary button style for Copy All/Export CSV
- Fixed or sticky below search (top-20 if search is sticky)

### Keyword Lists
**Main Suggestions & Related Keywords:**
- Card-based sections with rounded-xl borders
- Each section has clear header with count (e.g., "Main Suggestions (12)")
- List items: flex justify-between, py-2 px-3, hover:bg-surface transition
- Keyword text: font-medium
- Copy button: compact (h-7 px-2), icon + text on desktop, icon only on mobile

**Related Expansion Display:**
- Nested structure: root keyword as subheading (text-sm font-semibold text-secondary)
- Indented children with subtle left border (border-l-2 border-primary/30 pl-4)

### Buttons
**Primary:** bg-primary text-white rounded-lg h-10 px-4 font-medium
**Secondary:** border border-border bg-surface hover:bg-surface-hover h-10 px-4 rounded-lg
**Icon Buttons:** h-7 w-7 or h-8 w-8 rounded-md border border-border
**Loading State:** Disabled appearance + spinner or skeleton

### Loading & Empty States
- Skeleton loaders for keyword lists (animate-pulse bg-border/20)
- Empty state: centered icon + text-secondary message
- Error state: border-error/20 bg-error/5 text-error rounded-lg p-4

## Visual Details

**Borders:** 1px solid, use border-border color consistently  
**Radius:** rounded-lg (8px) for main elements, rounded-xl (12px) for cards, rounded-md (6px) for small buttons  
**Shadows:** Minimal - only on sticky elements (shadow-sm) and modals if added  
**Transitions:** transition-colors duration-200 for hovers  
**Focus States:** ring-2 ring-primary/50 ring-offset-2 ring-offset-background

## Responsive Behavior
- Mobile: Stack buttons vertically in action bar, full-width inputs
- Desktop: Inline button groups, optimal max-width container
- Maintain 4-unit padding minimum on all viewports

## Unique UX Enhancements
1. **Keyword Count Badges:** Show count next to section headers (text-xs bg-primary/10 text-primary rounded-full px-2 py-0.5)
2. **Copy Feedback:** Toast notification or subtle checkmark animation on copy success
3. **Quick Actions:** Keyboard shortcuts hint (⌘K to focus search, ⌘C to copy all)
4. **Export Preview:** Optional modal showing CSV preview before download

## Footer/Helper Section
- Sticky bottom bar or inline tip section
- Icon (💡) + helpful text about usage tips
- text-xs text-secondary bg-surface/50 p-3 rounded-lg border border-border/50

**No Images Required** - This is a functional tool without hero imagery needs. Focus on clean data presentation and efficient UI patterns.