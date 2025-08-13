# Nexus App Developers - Company Portfolio Website

## Overview

Nexus App Developers is a modern, AI-focused software development company portfolio website built as a full-stack web application. The site showcases the company's services, expertise, and client testimonials while providing a contact form for potential clients. The application features a sophisticated neumorphism design with a parallax scrolling background, 3D logo animations, and modern UI components, emphasizing the company's specialization in AI-native solutions and digital transformation services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing with two main pages (Home and Contact)
- **Styling**: Tailwind CSS with custom design system featuring a dark theme and gradient accents
- **UI Components**: Radix UI primitives with shadcn/ui component library for accessible, customizable components
- **State Management**: React Query (TanStack Query) for server state management and API caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Animations**: CSS-based animations with Lenis smooth scrolling integration
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful endpoints with `/api/contact` for form submissions and `/api/contacts` for data retrieval
- **Middleware**: Custom logging, error handling, and request processing
- **Development**: Hot module replacement with Vite middleware integration
- **Build Process**: ESBuild for production server bundling

### Data Storage Solutions
- **Database**: PostgreSQL as the primary database with Neon Database as the serverless provider
- **ORM**: Drizzle ORM with type-safe queries and schema generation
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Fallback Storage**: In-memory storage implementation for development/testing scenarios
- **Data Models**: User and Contact entities with proper relationships and validation

### Authentication and Authorization
- **Session Management**: PostgreSQL-based session storage using connect-pg-simple
- **User Model**: Basic user entity with username/password fields (prepared for future authentication features)
- **Security**: Input validation using Zod schemas and proper error handling

### External Dependencies
- **Database Hosting**: Neon Database for serverless PostgreSQL
- **Email Services**: Prepared infrastructure for email notifications (placeholder implementation)
- **CDN Resources**: Google Fonts for typography (Inter, Fira Code, DM Sans)
- **Icons**: Lucide React for consistent iconography
- **Smooth Scrolling**: Lenis library loaded via CDN for enhanced user experience
- **Development Tools**: Replit-specific plugins for development environment integration

### Design System
- **Design Style**: Neumorphism (soft UI) design with light theme and subtle embossed effects
- **Color Palette**: Custom "Nexus" theme with cyan primary colors, light backgrounds, and soft shadows
- **Typography**: Modern font stack with Inter as primary, Fira Code for monospace
- **Component Variants**: Comprehensive neumorphic button, card, and form component variants with inset/outset shadows
- **3D Logo**: Custom SVG logo with 3D effects, gradients, and floating animations
- **Parallax Background**: Single background image that moves with user scroll for enhanced visual experience
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Accessibility**: ARIA compliance through Radix UI primitives

### API Architecture
- **Contact Form Endpoint**: POST `/api/contact` with Zod validation and error handling
- **Data Retrieval**: GET `/api/contacts` for administrative access to submissions
- **Error Handling**: Structured error responses with appropriate HTTP status codes
- **Request Logging**: Detailed API request logging with response time tracking
- **CORS**: Configured for development and production environments

The application follows modern web development practices with a focus on performance, accessibility, and developer experience. The architecture supports both development and production deployments with proper environment configuration and build optimization.