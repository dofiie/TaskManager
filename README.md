# Task Manager

Production-ready task management platform built with a secure Node.js API and a modern React interface. It supports JWT authentication, role-based permissions, and a clean admin experience for managing users and assigning tasks.

## Table of Contents
- Overview
- Key Features
- How It Works
- Tech Stack
- Project Structure
- Getting Started
- Environment Variables
- Scripts
- API Overview
- Security Notes
- Troubleshooting

## Overview
Task Manager provides a simple workflow for teams:
1) Users register or log in.
2) Authenticated users create and manage tasks.
3) Admins can manage users and assign tasks to specific users.
4) Ownership checks ensure users only access their assigned tasks.

## Key Features
- JWT-based authentication and session management
- Role-based access control (admin vs user)
- Task CRUD with ownership enforcement
- Admin user management (create, update, delete)
- Responsive UI with React + Vite

## How It Works
**Authentication**
- Login/register endpoints issue a JWT.
- The frontend stores the token and attaches it to API requests.
- Protected routes require a valid token.

**Authorization**
- Admins can manage users and assign tasks.
- Standard users can only access their own tasks.

**Task Assignment**
- Admins can select a user from a dropdown (name + email).
- If no assignee is selected, the task defaults to the logged-in user.

## Tech Stack
**Frontend:** React 19, Vite, Axios, Bootstrap, React Router
**Backend:** Node.js, Express, MongoDB (Mongoose), Joi, JWT, bcrypt

## Project Structure
```
Task_Manager/
├─ backend/
│  ├─ config/
│  │  └─ db.js
│  └─ src/
│     ├─ app.js
│     ├─ server.js
│     ├─ controllers/
│     ├─ middleware/
│     ├─ models/
│     ├─ routes/
│     └─ validators/
└─ frontend/
	└─ src/
		├─ api/
		├─ components/
		├─ context/
		├─ pages/
		├─ routes/
		├─ services/
		├─ styles/
		└─ util/
```

## Getting Started
### 1) Backend
```
cd backend
npm install
cp .env.example .env   # create if missing
npm run dev
```

### 2) Frontend
```
cd frontend
npm install
npm run dev
```

The frontend runs on $http://localhost:5173$ (Vite default). The API runs on $http://localhost:3001$.

## Environment Variables
Create backend .env at backend/.env:

```
MONGO_URI=mongodb://localhost:27017/task_manager
JWT_SECRET=replace_with_strong_secret
JWT_EXPIRES_IN=1d
PORT=3001
```

Create frontend .env at frontend/.env (optional):

```
VITE_API_BASE_URL=http://localhost:3001/api
```

## Scripts
### Backend
- `npm run dev` — start API with nodemon
- `npm start` — start API
- `npm run seed` — seed sample data (if implemented)

### Frontend
- `npm run dev` — start client
- `npm run build` — build for production
- `npm run preview` — preview build

## API Overview
Base URL: /api

**Auth**
- POST /auth/register
- POST /auth/login

**Tasks** (auth required)
- GET /tasks
- POST /tasks
- GET /tasks/:id
- PUT /tasks/:id
- DELETE /tasks/:id

**Users** (admin only)
- GET /users
- POST /users
- PUT /users/:id
- DELETE /users/:id

## Security Notes
- JWTs are required for protected endpoints.
- Passwords are hashed with bcrypt before storage.
- Admin-only operations are enforced server-side.

## Troubleshooting
- If the frontend cannot reach the API, confirm `VITE_API_BASE_URL` and that the backend is running on port 3001.
- If MongoDB fails to connect, verify `MONGO_URI`.

## Repository
Update this with your GitHub URL:
- https://github.com/<owner>/<repo>

## License
MIT
