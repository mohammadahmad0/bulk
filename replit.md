# Overview

This is a Next.js web application bootstrapped with `create-next-app`, configured to run on Replit. The project uses TypeScript for type safety and includes Tailwind CSS for styling. It follows the Next.js Pages Router architecture with a standard file-based routing system. The application is currently in a starter template state with a single welcome page and a sample API route.

## Recent Changes (November 10, 2025)
- Upgraded to Next.js 16.0.1 with Turbopack (stable bundler)
- Updated to React 19.2.0 and React DOM 19.2.0 (latest versions)
- Configured port 5000 for Replit compatibility
- Updated next.config.ts with proper allowedDevOrigins for both Replit and local development environments

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework**: Next.js 16 with React 19
- **Rationale**: Next.js provides server-side rendering, static site generation, and a robust developer experience out of the box
- **Pages Router**: Uses the traditional pages directory structure for file-based routing
- **Styling**: Tailwind CSS 4.0 for utility-first styling with CSS Modules for component-scoped styles
- **TypeScript**: Strict typing disabled for flexibility, allowing gradual TypeScript adoption

## Backend Architecture

**API Routes**: Next.js API routes within the `/pages/api` directory
- **Pattern**: Each file in `pages/api` becomes an API endpoint (e.g., `pages/api/hello.ts` → `/api/hello`)
- **Type Safety**: Uses Next.js TypeScript types (`NextApiRequest`, `NextApiResponse`)
- **Current Implementation**: Simple JSON response handler as a starting point

## Development Environment Configuration

**Replit-Specific Setup**:
- Custom port configuration (5000) with `0.0.0.0` hostname for Replit compatibility
- Dynamic allowed dev origins based on `REPLIT_DOMAINS` environment variable
- Fallback to localhost for local development

**Build Configuration**:
- Next.js configuration handles CORS and allowed origins dynamically
- ESLint integration with Next.js core web vitals rules
- TypeScript configuration targets ES2017 with React JSX support

## Styling System

**Dual Approach**:
- **Tailwind CSS**: Available for utility-first rapid development
- **CSS Modules**: Used for component-specific styles (e.g., `Home.module.css`)
- **Global Styles**: Basic reset and typography in `globals.css`

**Pros**: Flexibility to use either approach or combine both
**Cons**: Potential for inconsistent styling patterns if not managed carefully

# External Dependencies

## Core Framework Dependencies

- **Next.js 16.0.1**: React framework for production
- **React 19.2.0 & React-DOM 19.2.0**: UI library and DOM rendering
- **Tailwind CSS 4.0.15**: Utility-first CSS framework

## Development Dependencies

- **TypeScript 5.8.2**: Type checking and compilation
- **ESLint 9.23.0**: Code linting with Next.js configuration
- **Type Definitions**: `@types/node`, `@types/react`, `@types/react-dom` for TypeScript support

## External Services

Currently, this application has no external service integrations. It's a self-contained Next.js application ready for feature development.

**Deployment Platform**: Designed to run on Replit with deployment capabilities through Repl Deployments