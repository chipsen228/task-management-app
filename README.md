# Full-Stack Task Management Application

This is a full-stack task management application built with the MERN stack (MongoDB, Express, React, Node.js) and TypeScript.

## Features

- User authentication with JWT
- CRUD operations for tasks
- RESTful API
- Modern frontend with React and Tailwind CSS

## Tech Stack

**Backend:**
- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)

**Frontend:**
- React
- TypeScript
- React Router
- Axios
- Tailwind CSS

**Development:**
- Docker for MongoDB
- Concurrently to run both servers

## Prerequisites

- Node.js (v18 or later)
- npm
- Docker

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-management-app.git
cd task-management-app
```

### 2. Set up environment variables

Create a `.env` file in the `/backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://root:password@localhost:27017/task_db?authSource=admin
JWT_SECRET=your_jwt_secret
```

### 3. Install dependencies

```bash
npm install
```

This will install dependencies for both the frontend and backend workspaces.

### 4. Start the MongoDB container

```bash
docker-compose up -d
```

### 5. Run the application

```bash
npm run dev
```

This will start both the backend and frontend development servers.

- Backend server will be running on `http://localhost:5000`
- Frontend server will be running on `http://localhost:3000`

## Scripts

- `npm install`: Installs dependencies for both frontend and backend.
- `npm run dev`: Starts both frontend and backend development servers.
- `npm run build:frontend`: Builds the frontend application for production.
- `npm run dev:backend`: Starts the backend server with `ts-node-dev`.
- `npm run dev:frontend`: Starts the frontend development server.
