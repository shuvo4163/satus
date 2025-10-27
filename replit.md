# MSBD Performance Tracker

## Overview

The MSBD Performance Tracker is an internal productivity application designed for tracking team member performance across multiple content roles including voice artists, script writers, video editors, topic selectors, reporters, and SEO specialists. The application enables data entry for performance metrics (views, reach, engagement), automatic YouTube video information fetching, monthly ranking calculations, and administrative controls for system configuration.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### Project Import Setup (October 27, 2025)
- ✅ Installed all npm dependencies
- ✅ Configured development workflow to run on port 5000
- ✅ Verified Vite development server with HMR enabled
- ✅ Created .gitignore for Node.js/TypeScript projects
- ✅ Configured deployment for autoscale with build and run scripts
- ⚠️ YouTube connector available but not yet configured (connector:ccfg_youtube_11A9C5A8B843451A9459CB5545)
  - The app uses YouTube Data API v3 for fetching video metadata
  - Currently relies on Replit Connectors for OAuth authentication
  - To enable YouTube features, the connector needs to be set up by the user

### Role-Based Access Control Implementation (October 27, 2025)
- ✅ Implemented two-role login system (Admin and Moderator)
- ✅ Added role-based route protection to prevent URL-based access bypassing
- ✅ Updated navigation to conditionally show tabs based on user role
- ✅ Added user role badge display in header (Admin: yellow badge with shield icon, Moderator: secondary badge)
- ✅ Implemented permission-based UI rendering (hide delete buttons for moderators)
- ✅ Created `hasPermission()` helper function for granular permission checks
- ✅ Monthly Performance Report moved to Rankings page (admin-only access)
- ✅ Protected Admin Settings and Rankings pages from moderator access

## System Architecture

### Frontend Architecture

**Framework Stack**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (Dashboard, Rankings, Admin, Login pages)

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives with Tailwind CSS styling
- Design system follows Material Design + Carbon Design principles optimized for data-heavy enterprise applications
- Typography: Inter font family for UI, JetBrains Mono for numerical data
- Custom design tokens defined in `tailwind.config.ts` supporting light/dark modes

**State Management**
- **TanStack Query (React Query)** for server state management and caching
- **React Context API** for authentication state (`AuthContext`)
- **localStorage** for client-side data persistence (performance entries, admin settings)
- **sessionStorage** for authentication session management

**Key Design Patterns**
- Editable table interface with inline editing for rapid data entry
- Automatic YouTube video metadata fetching when URLs are entered
- Real-time ranking calculations based on aggregated performance data
- Export functionality to Excel format for external reporting

### Backend Architecture

**Server Framework**
- **Express.js** as the HTTP server with TypeScript support
- **tsx** for development-time TypeScript execution
- **esbuild** for production builds with ESM output format

**API Structure**
- RESTful endpoint: `POST /api/youtube/video-info` for fetching YouTube video metadata
- Express middleware for JSON body parsing with raw body preservation
- Request/response logging middleware for API monitoring
- Static file serving in production mode

**Development Features**
- Vite middleware integration for HMR in development
- Custom error overlay plugin for runtime error display
- Replit-specific plugins (cartographer, dev banner) for enhanced development experience

### Data Storage Solutions

**Current Implementation**
- **In-Memory Storage** (`MemStorage` class) with CRUD operations for user management
- **localStorage** (browser) for persistent storage of performance entries and admin settings
- **sessionStorage** (browser) for authentication state

**Database Configuration (Prepared)**
- **Drizzle ORM** configured for PostgreSQL with schema defined in `shared/schema.ts`
- **Neon Database** serverless driver (`@neondatabase/serverless`) ready for integration
- Migration system configured via `drizzle.config.ts` with output to `./migrations`
- Schema uses Zod for runtime validation and type generation

**Data Models**
- **PerformanceEntry**: Tracks content metadata (link, title, views, reach, engagement) and role assignments across 9 contributor types
- **AdminSettings**: Stores current month selection and employee recognition messages
- **User**: Basic user entity with id and username (authentication schema)

### Authentication & Authorization

**Authentication Mechanism**
- Role-based authentication with two account types
- Session-based authentication using `sessionStorage` for state persistence
- Protected route wrapper component enforcing authentication and role checks
- No password hashing or secure credential storage (suitable only for internal/demo use)

**User Accounts**
1. **Admin Account**
   - User ID: `MDBD51724`
   - Password: `shuvo@282##`
   - Full access to all features

2. **Moderator Account**
   - User ID: `DOB`
   - Password: `dob2.0`
   - Limited access (add and edit only)

**Authorization Model - Role-Based Access Control**
- **Admin Role**: Full CRUD permissions
  - Can add, edit, and delete performance entries
  - Can access Monthly Performance Report
  - Can access Monthly Rankings page
  - Can access Admin Settings (change month, edit award messages)
  - Can reset all data
  - Can export and print reports
  
- **Moderator Role**: Limited permissions
  - Can add and edit performance entries
  - Cannot delete entries (delete buttons are hidden)
  - Cannot access Monthly Performance Report
  - Cannot access Monthly Rankings page
  - Cannot access Admin Settings
  - Cannot reset data
  - Redirected to Dashboard if attempting to access restricted pages via URL

**UI Role Indicators**
- User role displayed in header with badge (Admin: yellow shield icon, Moderator: secondary badge)
- Navigation tabs filtered based on role permissions
- Delete action buttons conditionally rendered based on permissions

### External Dependencies

**YouTube Data API v3**
- **Google APIs Client** (`googleapis` package) for video metadata retrieval
- **Replit Connectors** OAuth integration for API authentication
- Automatic access token refresh handling with expiration checking
- Extracts video title and view count from YouTube URLs
- Supports both `youtube.com` and `youtu.be` URL formats

**Third-Party Libraries**
- **Radix UI** primitives for accessible, unstyled UI components (dialogs, dropdowns, tooltips, etc.)
- **Tailwind CSS** utility-first styling with custom design tokens
- **date-fns** for date formatting and manipulation
- **XLSX** (SheetJS) for Excel export functionality
- **react-hook-form** with **Zod resolvers** for form validation
- **Lucide React** for consistent icon system

**Development Tools**
- **TypeScript** with strict mode enabled for type safety
- **ESLint** configuration through Vite defaults
- **PostCSS** with Tailwind and Autoprefixer plugins

**Deployment Platform**
- Configured for **Replit** hosting with environment-specific plugins
- Uses Replit environment variables (`REPL_IDENTITY`, `WEB_REPL_RENEWAL`) for connector authentication
- Supports both development (Replit) and production deployment scenarios