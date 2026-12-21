# Campus Connect – Student Management System

Campus Connect is a student management application built with Node.js, Express.js, MySQL, and React. It provides REST APIs for managing student records through a web dashboard.

## Features

- Register new students
- Retrieve student records
- Update student details
- Delete student records
- Search students by name, email, ID, department, or year
- View student records on the React dashboard

## Tech Stack

- Backend: Node.js, Express.js
- Database: MySQL
- Frontend: React.js
- API Testing: Postman
- Version Control: Git and GitHub

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/students | Register a student |
| GET | /api/students | Retrieve all students |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |
| GET | /test-db | Test database connectivity |

<img width="1600" height="900" alt="WhatsApp Image 2026-12-21 at 7 19 13 PM" src="https://github.com/user-attachments/assets/66cc38e6-2456-436b-866a-3e5f7dd4e8c4" />
<img width="1600" height="900" alt="WhatsApp Image 2026-12-21 at 7 01 14 PM" src="https://github.com/user-attachments/assets/1af94051-87fa-41f3-ac99-a40f16a21eee" />
<img width="1600" height="900" alt="WhatsApp Image 2026-12-21 at 7 10 53 PM" src="https://github.com/user-attachments/assets/43fc590e-4a34-4846-9cdf-c5ff30179ad5" />
<img width="1600" height="900" alt="WhatsApp Image 2026-12-21 at 7 11 52 PM" src="https://github.com/user-attachments/assets/0534abe7-e3ba-406d-9f23-825f966ab965" />
<img width="1600" height="900" alt="WhatsApp Image 2026-12-21 at 7 12 38 PM" src="https://github.com/user-attachments/assets/aff17821-9451-46a1-bb20-ca0383426899" />
<img width="1600" height="900" alt="WhatsApp Image 2026-12-21 at 7 04 21 PM" src="https://github.com/user-attachments/assets/6c30c633-0e57-4641-a697-0afa8c7b08cb" />



## Getting Started

### Prerequisites

- Node.js and npm
- MySQL
- Postman (optional)

### 1. Set up the database

Create a MySQL database and a `students` table with the following columns:

- id
- name
- email
- phone
- department
- year
- status
- created_at

### 2. Start the backend

Open a terminal in the backend folder.

```bash
cd backend
npm install
```

Configure the database connection in `backend/.env` using the environment variable names in `backend/config/db.js`.

Start the server:

```bash
npm start
```

The API runs at http://localhost:5000 by default.

### 3. Start the frontend

Open a separate terminal in the project root.

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

### 4. Test the API

Use Postman to test the CRUD endpoints.

To verify database connectivity, send a GET request to:

http://localhost:5000/test-db

## Project Status

- [x] Express server setup
- [x] MySQL database connectivity
- [x] Student registration API
- [x] Student retrieval API
- [x] Student update API
- [x] Student deletion API
- [x] Postman API testing
- [x] React dashboard integration

## Learning Outcomes

- REST API development
- MySQL database integration
- CRUD operations
- Frontend and backend communication
- API testing with Postman

## Author

Built as a student development project.
