# StudyWise - Study Management Application

A full-stack application for managing your study subjects and tasks.

## Project Structure

```
studywise-backend/     - Node.js/Express backend API
studywise-frontend/    - Next.js/React frontend application
```

## Backend Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL database

### Installation

1. Navigate to the backend directory:
```bash
cd studywise-backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the `studywise-backend` directory:
```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=studywise
DB_PORT=3306
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
PORT=5000
```

4. Set up the database:
```bash
mysql -u root -p < database/schema.sql
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

## Frontend Setup

### Prerequisites
- Node.js (v14 or higher)

### Installation

1. Navigate to the frontend directory:
```bash
cd studywise-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the `studywise-frontend` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Features

### Authentication
- User registration
- User login
- JWT-based authentication
- Protected routes

### Subjects Management
- Create subjects with custom colors
- View all subjects
- Update subject details
- Delete subjects
- Add notes to subjects

### Tasks Management
- Create tasks with descriptions and due dates
- Assign tasks to subjects
- Filter tasks by subject
- Update task status (Todo, In Progress, Completed)
- Delete tasks
- View tasks sorted by due date

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Subjects
- `GET /api/subjects` - Get all subjects (requires auth)
- `POST /api/subjects` - Create a subject (requires auth)
- `PUT /api/subjects/:id` - Update a subject (requires auth)
- `DELETE /api/subjects/:id` - Delete a subject (requires auth)

### Tasks
- `GET /api/tasks?subject_id=:id` - Get tasks (optional filter by subject) (requires auth)
- `POST /api/tasks` - Create a task (requires auth)
- `PUT /api/tasks/:id` - Update a task (requires auth)
- `DELETE /api/tasks/:id` - Delete a task (requires auth)

## Technologies Used

### Backend
- Node.js
- Express.js
- MySQL2
- JWT (JSON Web Tokens)
- bcryptjs
- CORS

### Frontend
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

## Development

### Backend
- Run in development mode: `npm run dev` (uses nodemon for auto-reload)
- Run in production mode: `npm start`

### Frontend
- Run in development mode: `npm run dev`
- Build for production: `npm run build`
- Run production build: `npm start`

## Notes

- Make sure MySQL is running before starting the backend
- The backend CORS is configured to allow requests from the frontend
- JWT tokens are stored in localStorage on the frontend
- All API requests require authentication except registration and login

