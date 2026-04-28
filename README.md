# Mini SaaS Task Manager

A secure full-stack task management application where users can sign up, log in, and manage their own private tasks.

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Token (JWT)
- dotenv

## Features

- User signup and login
- Password hashing with `bcrypt`
- JWT-based authentication
- Protected task routes
- Private user-specific task lists
- Add new tasks
- Mark tasks as `Pending` or `Completed`
- Delete tasks
- Friendly frontend error handling

## Project Structure

```text
Mini-SaaS-Task-App/
|
|-- backend/
|   |-- config/
|   |   `-- db.js
|   |-- controllers/
|   |   |-- authController.js
|   |   `-- taskController.js
|   |-- middlewares/
|   |   `-- verifyToken.js
|   |-- models/
|   |   |-- User.js
|   |   `-- Task.js
|   |-- routes/
|   |   |-- authRoutes.js
|   |   `-- taskRoutes.js
|   |-- .env
|   |-- .env.example
|   |-- package.json
|   `-- server.js
|
`-- frontend/
    |-- src/
    |   |-- components/
    |   |   `-- TaskItem.jsx
    |   |-- pages/
    |   |   |-- AuthPage.jsx
    |   |   `-- Dashboard.jsx
    |   |-- services/
    |   |   `-- api.js
    |   |-- App.jsx
    |   |-- index.css
    |   `-- main.jsx
    |-- .env.example
    `-- package.json
```

## Environment Variables

### Backend `.env`

Create `backend/.env` and add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Frontend `.env`

Optional. Create `frontend/.env` if you want to override the default API URL:

```env
VITE_API_URL=http://localhost:5000
```

## Installation

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

## Running the Project

### Start backend

```bash
cd backend
npm run dev
```

Backend runs on `http://localhost:5000`

### Start frontend

```bash
cd frontend
npm run dev
```

Frontend runs on the Vite development server URL shown in the terminal.

## API Endpoints

### Auth Routes

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token

### Task Routes

All task routes require this header:

```http
Authorization: Bearer <token>
```

- `GET /api/tasks` - Get logged-in user's tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## How Authentication Works

1. User signs up with name, email, and password.
2. Password is hashed before being stored in MongoDB.
3. User logs in with email and password.
4. Server returns a JWT token.
5. Frontend stores the token in `localStorage`.
6. Frontend sends the token in the `Authorization` header for protected requests.
7. Backend verifies the token and allows access only to that user's tasks.

## Task Ownership

Each task stores the `userId` of the logged-in user. This ensures:

- users can only see their own tasks
- users can only update their own tasks
- users can only delete their own tasks

## Available Scripts

### Backend

- `npm run dev` - Start backend with nodemon
- `npm start` - Start backend with node

### Frontend

- `npm run dev` - Start Vite dev server
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build

## Notes

- Add your real MongoDB connection string before running the backend.
- Keep `backend/.env` private and do not commit secrets.
- If the backend URL changes, update `VITE_API_URL` in the frontend environment file.
