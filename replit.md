# YouTube SEO Keyword Generator

## Overview

This is a fully functional productivity-focused SEO research tool that helps users generate and expand YouTube keyword suggestions using Google's autocomplete API. The application provides real-time keyword discovery, expansion capabilities, and export functionality (CSV and copy-to-clipboard) to streamline YouTube content optimization workflows.

The tool is built as a full-stack web application with a React frontend and Express backend, utilizing shadcn/ui components for a polished, professional interface optimized for extended research sessions.

**Status**: ✅ Fully implemented and tested. All core features are working with live Google autocomplete API integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**UI Component System**: shadcn/ui (Radix UI primitives with Tailwind CSS)
- Follows the "new-york" style variant
- Component library located in `client/src/components/ui/`
- Custom application components in `client/src/components/`

**Styling Approach**: Tailwind CSS with YouTube-themed design system
- **YouTube-Branded Theme**: Red, black, and yellow color scheme inspired by professional YouTube SEO tools
- **Dynamic Background**: Multi-layer gradient background with:
  - Linear gradient: Dark black → dark red → dark yellow → dark black
  - Radial red and yellow glow effects at strategic positions
  - Subtle grid pattern overlay for depth
- **Component Styling**:
  - Primary color: YouTube Red (#FF0000 / HSL 0 100% 50%)
  - Accent color: Golden Yellow (#FFD700 / HSL 45 100% 50%)
  - Background: Very dark (HSL 0 0% 4%) for contrast
  - Cards: Dark with red/yellow gradient accents and borders
- Dark mode optimized as primary theme with light mode support
- Design guidelines defined in `design_guidelines.md`
- System font stack for optimal cross-platform rendering

**State Management**: 
- React hooks for local component state
- TanStack Query (React Query) for server state and API caching
- Custom toast notifications via shadcn/ui toast system

**Routing**: Wouter (lightweight routing library)

**Key UI Features**:
- **SearchInput**: Red-bordered search bar with red icon, black background
- **Generate Button**: Red gradient (red-600 → red-500) with shadow effects
- **Expand Button**: Yellow gradient (yellow-600 → yellow-500) with black text
- **KeywordList**: Red-bordered cards with red→yellow gradient titles
- **RelatedKeywordList**: Red-bordered cards with yellow→red gradient titles
- **ActionBar**: Yellow-accented text, red-themed copy button
- **Footer**: Red border with yellow-tinted copyright text
- **ThemeToggle**: Dark/light mode switching with localStorage persistence
- **Legal Pages**: Red-themed links and consistent branding across Terms, Privacy, and Cookie Policy pages

### Backend Architecture

**Framework**: Express.js with TypeScript

**Server Structure**:
- Entry point: `server/index.ts`
- API routes defined in `server/routes.ts`
- Development tooling via Vite middleware for HMR

**API Endpoints**:

1. `GET /api/keywords/suggest?q={query}`
   - Fetches YouTube keyword suggestions from Google autocomplete
   - Returns array of suggestion strings

2. `POST /api/keywords/expand`
   - Accepts array of root keywords (limited to 5)
   - Returns expanded suggestions for each root keyword
   - Response format: `{ blocks: [{ root: string, related: string[] }] }`

**External API Integration**: Google's autocomplete API (`suggestqueries.google.com`)
- Used for both main suggestions and expanded keywords
- Client parameter: "firefox", data source: "yt" (YouTube)

**Error Handling**: Centralized Express error middleware with status code mapping

**Build Process**:
- Development: `tsx` for TypeScript execution with hot reload
- Production: Vite frontend build + esbuild backend bundling to ESM format

### Data Storage Solutions

**Current Implementation**: Stateless architecture - no database required
- All keyword operations are real-time API calls to Google's autocomplete service
- No data persistence needed for core functionality
- Client-side state management handles UI state (search query, results, loading states)

**Rationale**: The keyword suggestion feature is stateless by design. Each search fetches fresh data from Google, ensuring users always get the most current keyword suggestions. No database overhead or data storage concerns.

### Recent Changes (October 2025)

**Phase 1: Core Functionality** ✅
1. Backend API routes for keyword generation and expansion
   - GET /api/keywords/suggest - Fetches YouTube keyword suggestions
   - POST /api/keywords/expand - Expands keywords with related variations
   - Proper error handling and input validation

2. Frontend Integration
   - Removed all mock data and connected to live API
   - Implemented loading states with skeleton loaders
   - Error handling with toast notifications
   - Edge case handling (empty results, network errors)

3. Core Features Working
   - Real-time keyword generation from Google autocomplete
   - Related keyword expansion (up to 5 root keywords)
   - Individual keyword copy with visual feedback
   - Copy All Tags (comma-separated for YouTube)
   - Dark/light theme toggle with persistence

**Phase 2: Enhanced SEO Features** ✅
1. YouTube Data API v3 Integration
   - Added YOUTUBE_API_KEY to environment secrets (backend-only access)
   - Enhanced keyword data with SEO metrics:
     - Video count (formatted as 1.2K, 3.5M, etc.)
     - Competition levels (low/medium/high with color indicators)
   - API quota-aware implementation with proper error handling

2. UI Enhancements for Metrics
   - Competition badges with green/yellow/red color coding
   - Video count display with trending icon
   - Enhanced keyword cards showing all metrics
   - Visual hierarchy for SEO data

**Phase 3: Legal Pages & YouTube Branding** ✅
1. Legal Documentation
   - Terms of Service page (/terms)
   - Privacy Policy page (/privacy)
   - Cookie Policy page (/cookies)
   - Footer with legal links on all pages
   - Proper navigation between pages

2. YouTube-Themed Visual Design
   - **Background**: Multi-layer gradient (black → red → yellow) with radial glows
   - **Colors**: Red primary (#FF0000), Yellow accent (#FFD700), Dark background
   - **Components**: Gradient text on titles, red/yellow themed buttons
   - **Cards**: Red borders with gradient titles and shadow effects
   - **Visual Polish**: Grid pattern overlay, glow effects, YouTube-inspired branding

**Testing & Validation** ✅
- End-to-end tests passed for all user flows
- Verified API integration with Google's service and YouTube Data API v3
- Confirmed UI interactions and data flow
- YouTube-themed design tested across all pages and components
- Legal page navigation and styling verified

## External Dependencies

### Third-Party APIs

**Google Autocomplete API**
- Endpoint: `https://suggestqueries.google.com/complete/search`
- Purpose: Fetches YouTube keyword suggestions
- No API key required (public endpoint)
- Response format: `[query, [suggestions]]`

### Database Services

**Neon Serverless PostgreSQL** (Configured but optional)
- Driver: `@neondatabase/serverless`
- ORM: Drizzle ORM
- Connection via `DATABASE_URL` environment variable
- Current usage: Prepared but not required for core functionality

### UI Component Libraries

**Radix UI Primitives**
- Headless, accessible component primitives
- 25+ component packages for dialogs, dropdowns, tooltips, etc.
- Wrapped with Tailwind styling via shadcn/ui pattern

**Lucide React**
- Icon library for UI elements (Search, Copy, Download, Sparkles, etc.)

### Utility Libraries

**TanStack Query**: Server state management and caching
**Axios**: HTTP client for backend-to-Google API requests
**Wouter**: Lightweight client-side routing
**Tailwind CSS**: Utility-first CSS framework with custom configuration
**date-fns**: Date manipulation (included but not actively used)
**clsx + tailwind-merge**: Conditional className utilities

### Development Tools

**Vite**: Frontend build tool with HMR
- Custom plugins for Replit integration (cartographer, dev-banner, runtime error overlay)
- Configured for React with path aliases

**TypeScript**: Strict type checking across frontend and backend
**Drizzle Kit**: Database migration management
**esbuild**: Backend bundling for production