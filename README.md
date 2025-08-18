# Weather App

A full-stack weather application built with Next.js frontend and Express.js backend, featuring Auth0 authentication and real-time weather data.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Auth0 account (for authentication)
- Weather API key

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Sithila69/Fidenz-_Assignment.git
   cd Fidenz-_Assignment
   ```

2. **Install dependencies**

   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Environment Setup**

   The required environment files (`.env` for backend and `.env.local` for frontend) have been sent via email.

   **Backend (.env)**

   ```bash
   # Place the provided .env file in the backend/ directory
   cd backend
   # Copy the .env file from email to this directory
   ```

   **Frontend (.env.local)**

   ```bash
   # Place the provided .env.local file in the frontend/ directory
   cd frontend
   # Copy the .env.local file from email to this directory
   ```

   > **Note:** The environment files contain all necessary API keys, Auth0 credentials, and configuration settings. Make sure both files are placed in their respective directories before running the application.

4. **Run the application**

   **Run both servers separately**

   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## 🏗️ Project Structure

```
├── backend/                 # Express.js API server
│   ├── config/             # Configuration files
│   ├── controllers/        # Route controllers
│   ├── data/              # Data files
│   ├── middleware/        # Custom middleware
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   ├── util/              # Utility functions
│   ├── index.js           # Server entry point
│   └── package.json       # Backend dependencies
├── frontend/               # Next.js application
│   ├── app/               # Next.js app directory
│   ├── lib/               # Utility libraries
│   ├── public/            # Static assets
│   ├── api-server.js      # Auth Test API server
│   └── package.json       # Frontend dependencies
└── README.md              # This file
```

## 🔧 Available Scripts

### Backend

- `npm run dev` - Start development server with nodemon

### Frontend

- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run api` - Start alternative API server

## 📝 API Documentation

The backend provides the following endpoints:

- `GET /api/weather/*` - Weather-related endpoints

For detailed API documentation, check the route files in `backend/routes/`.
