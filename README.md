# Full-Stack Trip Planner Application

A modern, responsive trip planning application built with Next.js, Fastify, and MongoDB. Plan, manage, and track your travel adventures with an intuitive interface and powerful backend.

## 🚀 Features

### Core Features
- **Trip Management**: Create, edit, and view detailed trip plans
- **Advanced Search & Filtering**: Find trips by destination, budget range
- **Responsive Design**: Beautiful UI that works on all devices
- **Real-time Validation**: Form validation on both frontend and backend
- **Pagination**: Efficiently browse through multiple trips

### Tech Stack
- **Frontend**: Next.js 13+ (App Router), TypeScript, Tailwind CSS, Shadcn/UI
- **Backend**: Fastify, TypeScript, Zod validation
- **Database**: MongoDB with Mongoose ODM
- **UI Components**: Shadcn/UI with Radix primitives

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js 18+ installed
- MongoDB running (local or cloud instance)
- npm or yarn package manager

## 🛠️ Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd trip-planner-fullstack
```

### 2. Install dependencies
```bash
# Install root dependencies
npm install

# Install all project dependencies
npm run install:all
```

### 3. Environment Setup

Create a `.env` file in the `backend` directory:
```bash
cp backend/.env.example backend/.env
```

Update the environment variables:
```env
MONGODB_URL=mongodb://localhost:27017/trip-planner
PORT=3001
HOST=0.0.0.0
NODE_ENV=development
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas cloud service
```

### 5. Run the application
```bash
# Start both frontend and backend concurrently
npm run dev

# Or run separately:
# Backend (http://localhost:3001)
npm run dev:backend

# Frontend (http://localhost:3000)  
npm run dev:frontend
```

## 🌐 API Endpoints

### Trips
- `GET /api/trips` - Get all trips with pagination and filtering
- `POST /api/trips` - Create a new trip
- `GET /api/trips/:id` - Get a specific trip
- `PUT /api/trips/:id` - Update a trip

### Query Parameters (GET /api/trips)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 50)
- `destination` - Filter by destination (case-insensitive)
- `minBudget` - Minimum budget filter
- `maxBudget` - Maximum budget filter

## 📁 Project Structure

```
trip-planner-fullstack/
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   ├── edit/[id]/
│   │   ├── submit/
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── TripCard.tsx
│   │   ├── TripForm.tsx
│   │   └── SearchFilters.tsx
│   └── types/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── types/
│   │   └── server.ts
│   └── package.json
└── README.md
```

## 🎨 Key Features

### Trip Form
- Reusable component for create/edit operations
- Real-time validation with error messages
- Professional form design with proper UX

### Dashboard
- Overview statistics (destinations, days, budget)
- Advanced search and filtering
- Responsive card grid layout
- Pagination for better performance

### Search & Filters
- Real-time destination search
- Budget range filtering
- Collapsible advanced filters
- Clear filter functionality

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev                 # Start both frontend and backend
npm run dev:frontend       # Start only frontend
npm run dev:backend        # Start only backend

# Build
npm run build              # Build both applications
npm run build:frontend     # Build frontend
npm run build:backend      # Build backend

# Dependencies
npm run install:all        # Install all dependencies
```

### Testing
The backend uses Fastify's built-in validation and error handling. Frontend forms include client-side validation with TypeScript interfaces.

## 🌟 Bonus Features Implemented

- ✅ Search and filter by destination
- ✅ Budget range filtering  
- ✅ Pagination with proper controls
- ✅ Responsive design with mobile optimization
- ✅ Form UX improvements with loading states
- ✅ Real-time validation feedback
- ✅ Statistics overview on dashboard
- ✅ Professional UI with hover effects and animations

## 🚀 Deployment

### Build for production
```bash
npm run build
```

### Backend Deployment
The backend can be deployed to any Node.js hosting service:
- Set environment variables
- Ensure MongoDB connection
- Run `npm start` in the backend directory

### Frontend Deployment
The frontend builds as a static site and can be deployed to:
- Vercel, Netlify, or similar static hosting
- Configure the API base URL for production

## 📝 License

This project is built as a technical demonstration and learning exercise.

## 🤝 Contributing

This is a technical assignment project. For improvements or issues, please create a pull request with detailed descriptions.