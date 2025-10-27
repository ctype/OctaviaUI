# OCTAVIA - Agricultural Platform for Farmers

## Overview

OCTAVIA is an accessibility-first agricultural web platform designed for rural farmers with low digital literacy. The application provides crop management, task tracking, weather forecasts, market prices, and expert assistance through an ultra-simple interface optimized for minimal taps and maximum clarity. The platform supports multiple Indian languages (English, Hindi, Marathi, Gujarati) and follows a mobile-first design approach with large touch targets, bold typography, and clear visual hierarchy.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, built using Vite for fast development and optimized production builds.

**Routing**: Client-side routing using Wouter, a lightweight alternative to React Router. All major pages (Home, Tasks, Weather, Market Price, Help, My Farm, Comparison, Settings) are defined as separate route components.

**State Management**: React Query (@tanstack/react-query) for server state management with aggressive caching strategies (staleTime: Infinity, no refetch on window focus). Local state managed through React hooks (useState, useContext).

**UI Component System**: Custom design system built on Radix UI primitives with shadcn/ui components. All components follow accessibility-first principles with large touch targets (minimum 48px), high contrast, and WCAG compliance.

**Internationalization**: i18next integration for multi-language support (English, Hindi, Marathi, Gujarati). Language preference persisted in localStorage and managed through React Context (LanguageProvider).

**Styling Approach**: Tailwind CSS with custom configuration optimized for agricultural users. Design tokens defined via CSS variables for theming. Custom utility classes (hover-elevate, active-elevate-2) for interaction feedback. Noto Sans font family loaded from Google Fonts CDN for multi-script support.

**Design System Principles**:
- All critical information uses text-xl or larger
- Maximum 2-3 taps for any action
- Color-coded urgency levels (urgent, important, plan-ahead, completed)
- Single column mobile layout, maximum 2-3 columns on desktop
- Generous spacing (p-6 to p-8 component padding)

### Backend Architecture

**Server Framework**: Express.js with TypeScript, serving both API endpoints and static assets in production.

**Development Server**: Vite middleware mode for hot module replacement during development. Custom logging middleware for API request tracking.

**API Design**: RESTful endpoints prefixed with `/api`. Currently uses in-memory storage (MemStorage class) as a foundation for future database integration.

**Session Management**: Prepared for connect-pg-simple for PostgreSQL-based session storage, though not yet fully implemented.

**Build Pipeline**: 
- Client built with Vite to `dist/public`
- Server bundled with esbuild to `dist/index.js`
- Single deployment artifact with embedded static files

### Data Layer

**ORM**: Drizzle ORM configured for PostgreSQL dialect. Schema definition in `shared/schema.ts` uses Drizzle's declarative schema API with Zod integration for runtime validation.

**Database**: PostgreSQL via Neon serverless driver (@neondatabase/serverless) for edge-compatible database access. Connection pooling and serverless-optimized queries.

**Schema Strategy**: Type-safe schema definitions with automatic TypeScript type inference. Insert schemas generated using drizzle-zod for form validation. UUID primary keys using PostgreSQL's `gen_random_uuid()`.

**Migrations**: Drizzle Kit configured to generate migrations in `/migrations` directory. Schema push workflow available via `npm run db:push` for rapid development.

**Current Schema**: Minimal user table with username/password fields as foundation. Application data models (farms, tasks, crops, weather, prices) to be added.

### Authentication & Authorization

**Strategy**: Password-based authentication prepared but not fully implemented. User schema includes hashed password storage. Express sessions configured for stateful authentication.

**Security Considerations**: Raw request body capture for webhook verification. CORS and credential handling configured for cross-origin requests.

## External Dependencies

### UI Component Library
- **Radix UI**: Unstyled, accessible component primitives (dialogs, dropdowns, navigation, forms, etc.)
- **shadcn/ui**: Pre-configured Radix components with Tailwind styling
- **Lucide React**: Icon library for consistent iconography

### Styling & Theming
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Google Fonts**: Noto Sans and Noto Sans Devanagari for multi-language typography
- **class-variance-authority**: Type-safe variant styling for components
- **tailwind-merge**: Intelligent Tailwind class merging via `clsx`

### Data Visualization
- **Recharts**: Chart library for yield comparisons, price trends, and farm analytics

### Form Management
- **React Hook Form**: Performance-optimized form state management
- **@hookform/resolvers**: Zod schema validation integration

### Database & ORM
- **Drizzle ORM**: Type-safe PostgreSQL ORM
- **Neon Serverless**: PostgreSQL database driver optimized for edge/serverless
- **connect-pg-simple**: PostgreSQL session store for Express

### Internationalization
- **i18next**: Translation framework
- **react-i18next**: React bindings for i18next

### Development Tools
- **Vite**: Build tool and dev server
- **TypeScript**: Type safety across full stack
- **Replit Plugins**: Runtime error overlay, cartographer (development only)

### Date & Time
- **date-fns**: Lightweight date manipulation library

### Carousel/Slider
- **embla-carousel-react**: Touch-friendly carousel component