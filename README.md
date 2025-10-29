# Alumni Connect - MERN Stack Application

A comprehensive alumni networking application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- User authentication with JWT
- Alumni profiles and directory
- Event management
- Messaging system
- News feed and posts
- Responsive design

## Project Structure

The project is divided into two main directories:

- `backend`: Contains the Express.js server, MongoDB connection, and API routes
- `frontend`: Contains the React application

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)

## Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/alumni-connect.git
cd alumni-connect
\`\`\`

2. Install backend dependencies:
\`\`\`bash
cd backend
npm install
\`\`\`

3. Install frontend dependencies:
\`\`\`bash
cd ../frontend
npm install
\`\`\`

4. Create a `.env` file in the backend directory with the following variables:
\`\`\`
PORT=5000
MONGO_URI=mongodb://localhost:27017/alumni_connect
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
\`\`\`

## Running the Application

1. Start the backend server:
\`\`\`bash
cd backend
npm run dev
\`\`\`

2. Start the frontend development server:
\`\`\`bash
cd ../frontend
npm start
\`\`\`

3. Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Profiles
- `GET /api/profiles/me` - Get current user's profile
- `POST /api/profiles` - Create or update profile
- `GET /api/profiles` - Get all profiles
- `GET /api/profiles/user/:user_id` - Get profile by user ID

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create a new event
- `PUT /api/events/:id` - Update an event
- `DELETE /api/events/:id` - Delete an event
- `PUT /api/events/:id/attend` - Attend an event
- `PUT /api/events/:id/unattend` - Unattend an event

### Messages
- `GET /api/messages/conversations` - Get all conversations
- `POST /api/messages/conversations` - Create a new conversation
- `GET /api/messages/conversations/:id` - Get messages for a conversation
- `POST /api/messages` - Send a message
- `GET /api/messages/unread` - Get count of unread messages

## License

This project is licensed under the MIT License.
