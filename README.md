Task Management API

Project Overview

The Task Management API is a backend application developed using Node.js, Express.js, and MongoDB. It allows users to manage tasks through RESTful API operations.

Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Postman

Features

- Create new tasks
- View all tasks
- Update existing tasks
- Delete tasks
- REST API functionality
- MongoDB database connectivity

Project Structure

Task-Management-API/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js

Installation and Setup

1. Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the project folder:

cd Task-Management-API

3. Install dependencies:

npm install

4. Create a ".env" file:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanagement

5. Start the server:

node server.js

API Endpoints

Method| Endpoint| Description
GET| "/"| Check API status
GET| "/api/tasks"| Get all tasks
POST| "/api/tasks"| Create a task
PUT| "/api/tasks/:id"| Update a task
DELETE| "/api/tasks/:id"| Delete a task

Local URL

http://localhost:5000/

Testing

The API can be tested using Postman.

Author

Developed as a Task Management API project using Node.js, Express.js, and MongoDB.
