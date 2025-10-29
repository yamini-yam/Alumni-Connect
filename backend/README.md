# Alumni Connect Backend

This is the backend for the Alumni Connect application, built with Node.js, Express, and MongoDB.

## Features

- RESTful API architecture
- JWT authentication
- MongoDB database with Mongoose ODM
- Error handling middleware
- User roles and permissions

## API Routes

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
- `PUT /api/profiles/experience` - Add profile experience
- `PUT /api/profiles/education` - Add profile education

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create a new event
- `PUT /api/events/:id` - Update an event
- `DELETE /api/events/:id` - Delete an event
- `PUT /api/events/:id/attend` - Attend an event
- `PUT /api/events/:id/unattend` - Unattend an event

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create a post
- `DELETE /api/posts/:id` - Delete a post
- `PUT /api/posts/like/:id` - Like a post
- `PUT /api/posts/unlike/:id` - Unlike a post
- `POST /api/posts/comment/:id` - Comment on a post
- `DELETE /api/posts/comment/:id/:comment_id` - Delete comment

### Messages
- `GET /api/messages/conversations` - Get all conversations
- `POST /api/messages/conversations` - Create a new conversation
- `GET /api/messages/conversations/:id` - Get messages for a conversation
- `POST /api/messages` - Send a message
- `GET /api/messages/unread` - Get count of unread messages

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/update` - Update user details
- `PUT /api/users/password` - Update password

## Models

- User
- Profile
- Event
- Post
- Message
- Conversation

## Middleware

- Authentication middleware
- Error handling middleware

## Getting Started

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Create a `.env` file with the following variables:
\`\`\`
PORT=5000
MONGO_URI=mongodb://localhost:27017/alumni_connect
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
\`\`\`

3. Run the server:
\`\`\`bash
npm run dev
