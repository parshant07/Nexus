# Nexus App Developers - Portfolio Website

A modern, full-stack web application showcasing Nexus App Developers' services with a comprehensive admin panel for content management.

## 🚀 Features

### Public Website
- **Modern Design**: Neumorphism design with dark theme and subtle 3D effects
- **Responsive Layout**: Mobile-first design that works on all devices
- **Dynamic Content**: All content is dynamically loaded from the admin panel
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Smooth Animations**: CSS animations with Lenis smooth scrolling

### Admin Panel
- **Authentication**: Secure JWT-based login system
- **Content Management**: Edit hero, about, services, portfolio, and testimonials
- **Analytics Dashboard**: View website statistics and user activity
- **Responsive Design**: Mobile-friendly admin interface
- **Real-time Updates**: Changes reflect immediately on the website

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Wouter** for routing
- **TanStack Query** for state management

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **Drizzle ORM** with PostgreSQL
- **In-memory storage** for development
- **JWT** for authentication

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nexus-app-developers
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## 📱 Usage

### Public Website
Visit the homepage to see:
- Hero section with company introduction
- Services offered
- Portfolio showcase
- Client testimonials
- Contact form

### Admin Panel
1. Navigate to `/admin/login`
2. Login with credentials:
   - Username: `parshant`
   - Password: `Parshant@7876`
3. Manage content through the dashboard

## 🗂️ Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
├── server/                 # Backend Express application
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data storage layer
├── shared/                 # Shared TypeScript schemas
└── README.md
```

## 🌐 API Endpoints

### Public Endpoints
- `GET /api/content/hero` - Hero section content
- `GET /api/content/about` - About section content
- `GET /api/services` - Services list
- `GET /api/portfolio` - Portfolio items
- `GET /api/testimonials` - Client testimonials
- `POST /api/contact` - Contact form submission

### Admin Endpoints
- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/analytics` - Dashboard analytics
- `GET /api/admin/content` - Content management
- `POST /api/admin/content` - Update content
- `GET /api/admin/services` - Manage services
- `POST /api/admin/services` - Create/update services

## 🎨 Design System

- **Colors**: Dark theme with cyan primary colors
- **Typography**: Inter font family with responsive sizing
- **Components**: Neumorphic design with subtle shadows
- **Animations**: Smooth transitions and hover effects

## 🚀 Deployment

The application is ready for deployment on platforms like:
- Replit Deployments (recommended)
- Vercel
- Netlify
- Railway
- Heroku

## 📄 License

This project is proprietary to Nexus App Developers.

## 🤝 Contributing

This is a private project. Please contact the development team for contribution guidelines.

---

Built with ❤️ by Nexus App Developers