# MindSpace - AI-Powered Mental Health Support Platform

## Overview

MindSpace is a comprehensive mental health support platform that leverages AI technology to provide personalized mental wellness assistance. The platform combines real-time emotion detection, personality assessment, and AI-powered chat support to create a holistic mental health experience. Built with modern web technologies, it features a calming, healthcare-inspired design that prioritizes user comfort and accessibility.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and developer experience
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library for accessible, customizable components
- **Styling**: Tailwind CSS with custom design system optimized for mental health applications
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Design System
- **Theme**: Custom healthcare-inspired color palette with light/dark mode support
- **Typography**: Inter/Poppins fonts for accessibility and readability
- **Components**: Comprehensive UI library with calming colors (sage green, soft blues) avoiding harsh reds
- **Layout**: Mobile-first responsive design with generous whitespace and maximum 1200px content width
- **Interactions**: Subtle animations and hover effects to reduce visual stress

### Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript for full-stack type safety
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon serverless PostgreSQL for scalable cloud hosting
- **Session Management**: Express sessions with PostgreSQL storage via connect-pg-simple
- **API Design**: RESTful endpoints with consistent error handling and logging

### Core Features Implementation
- **Emotion Detection**: Browser-based facial recognition using camera API with real-time analysis
- **Personality Assessment**: Multi-step psychological evaluation with progress tracking
- **AI Chat Companion**: Intelligent conversational interface with therapeutic conversation patterns
- **Dashboard**: Comprehensive analytics showing emotion trends, personality insights, and progress tracking

### Development Architecture
- **Monorepo Structure**: Shared schema and types between client and server
- **Hot Reload**: Vite dev server with Express middleware integration
- **Type Safety**: End-to-end TypeScript with shared interfaces
- **Code Organization**: Feature-based component structure with reusable UI primitives

## External Dependencies

### Database & Storage
- **Neon PostgreSQL**: Serverless PostgreSQL database for user data and analytics
- **Drizzle ORM**: Type-safe database toolkit with schema migrations
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI & Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework with custom mental health color scheme
- **Lucide React**: Consistent icon library for UI elements
- **Google Fonts**: Web fonts (Inter, Poppins) for typography consistency

### State Management & API
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form handling with validation
- **Zod**: Runtime type validation for forms and API responses

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking across full stack
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind integration

### AI & Media APIs
- **Browser Camera API**: Real-time video capture for emotion detection
- **WebSocket**: Real-time communication capabilities (via ws package)
- **Date-fns**: Date manipulation for analytics and scheduling features

The platform is designed to be highly scalable with serverless database hosting and optimized for mental health use cases with careful attention to user experience, accessibility, and data privacy considerations.