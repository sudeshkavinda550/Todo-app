# Todo Task Manager

A simple full-stack web application for managing daily task, built as part of a technical assessment.

## Tech Stack

- **Frontend**: React, CSS
- **Backend**: Node.js, Express
- **Database**: MySQL
- **Deployment**: Docker & Docker Compose

## Project Structure
```
todo-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── taskController.js
│   │   ├── models/
│   │   │   └── Task.js
│   │   ├── routes/
│   │   │   └── taskRoutes.js
│   │   └── server.js
│   ├── tests/
│   │   ├── integration/
│   │   │   └── api.test.js
│   │   └── unit/
│   │       └── task.test.js
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package-lock.json
│   └── package.json
├── database/
│   └── init.sql
├── frontend/
│   ├── node_modules/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskForm.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── index.js
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package-lock.json
│   └── package.json
├── .env
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites
- Docker
- Docker Compose

### Running the Application

1. Clone the repository:
```bash
git clone <https://github.com/sudeshkavinda550/Todo-app.git>
cd todo-app
```

2. Start all services:
```bash
docker-compose up --build
```

3. Open your browser and go to `http://localhost:3000`

That's it! The application should now be running with:
- Frontend at http://localhost:3000
- Backend API at http://localhost:5000
- MySQL database at localhost:3306

### Stopping the Application
```bash
docker-compose down
```

To remove all data and start fresh:
```bash
docker-compose down -v
```

## Features

- Create new task with title and description
- View the 5 most recent task
- Mark task as complete (removes them from the list)
- Clean, responsive UI

## API Endpoints

| Method | Endpoint                | Description                |
|--------|-------------------------|----------------------------|
| GET    | `/api/task`            | Get recent task           |
| POST   | `/api/task`            | Create a new task          |
| PUT    | `/api/task/:id/complete` | Mark task as complete    |

### Example Requests

**Create a task:**
```bash
curl -X POST http://localhost:5000/api/task \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Get all task:**
```bash
curl http://localhost:5000/api/task
```

**Mark task as complete:**
```bash
curl -X PUT http://localhost:5000/api/task/1/complete
```

## Database Schema

The `task` table includes:
- `id` - Primary key
- `title` - Task title (required)
- `description` - Task description
- `completed` - Completion status
- `created_at` - Timestamp
- `updated_at` - Timestamp

## Running Tests

Backend tests:
```bash
cd backend
npm test
```

Frontend tests:
```bash
cd frontend
npm test
```

## Development Without Docker

If you prefer to run locally:

1. Set up MySQL and create a database named `todoapp`
2. Run the SQL script in `database/init.sql`
3. Update database credentials in `backend/.env`
4. Start backend: `cd backend && npm install && npm start`
5. Start frontend: `cd frontend && npm install && npm start`

## Environment Variables

Create a `.env` file in the backend directory:
```
DB_HOST=db
DB_USER=root
DB_PASSWORD=rootpassword
DB_NAME=todoapp
PORT=5000
```

## Notes

- The application displays only the 5 most recent incomplete task
- Completed task are not deleted, just hidden from the UI
- All components run in separate Docker containers

## Troubleshooting

**If containers fail to start:**
```bash
docker-compose down -v
docker-compose up --build
```

**To view logs:**
```bash
docker-compose logs backend
docker-compose logs frontend
docker-compose logs db
```

**To access MySQL directly:**
```bash
docker exec -it todo-db mysql -u root -p
```

## Architecture

The application follows a standard three-tier architecture with separate containers for the frontend, backend, and database. All components communicate through Docker's internal network.