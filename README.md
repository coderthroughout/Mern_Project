# Blog Platform - MERN Stack

A full-stack blog platform built with MongoDB, Express.js, React.js, and Node.js. This application allows users to create, read, update, and delete blog posts, along with a commenting system and user authentication.

## Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected routes
- User profile management

### 📝 Blog Management
- Create, edit, and delete blog posts
- Draft and published post status
- Rich text content support
- Featured images
- Tags system
- Post search functionality

### 💬 Comments System
- Add comments to posts
- Like comments
- Nested replies support
- Comment moderation

### 📊 Dashboard
- Personal dashboard for users
- Post statistics
- Manage your posts
- View analytics

### 🎨 Modern UI/UX
- Responsive design
- Clean and modern interface
- Mobile-friendly
- Intuitive navigation

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - Frontend framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool
- **CSS3** - Styling

## Project Structure

```
MERN_PROJECT/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── comments.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Post.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CreatePost.jsx
│   │   │   ├── EditPost.jsx
│   │   │   └── Profile.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   - Copy `.env.example` to `.env`
   - Update the environment variables:
   ```env
   MONGODB_URI=mongodb://localhost:27017/blog-platform
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   NODE_ENV=development
   ```

4. **Start the backend server:**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Posts
- `GET /api/posts` - Get all published posts (paginated)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post (authenticated)
- `PUT /api/posts/:id` - Update post (author/admin)
- `DELETE /api/posts/:id` - Delete post (author/admin)
- `GET /api/posts/user/my-posts` - Get user's posts
- `GET /api/posts/search/:query` - Search posts

### Comments
- `GET /api/comments/post/:postId` - Get comments for post
- `POST /api/comments/post/:postId` - Add comment (authenticated)
- `PUT /api/comments/:id` - Update comment (author)
- `DELETE /api/comments/:id` - Delete comment (author/admin)
- `POST /api/comments/:id/like` - Like/unlike comment

## Usage

### Getting Started

1. **Start both servers:**
   - Backend: `http://localhost:5000`
   - Frontend: `http://localhost:3000`

2. **Create an account:**
   - Navigate to `/register`
   - Fill in your details
   - You'll be automatically logged in

3. **Create your first post:**
   - Go to Dashboard
   - Click "Write New Post"
   - Add title, content, and tags
   - Choose draft or published status

4. **Explore the platform:**
   - Browse posts on the homepage
   - Read individual posts
   - Leave comments
   - Manage your posts from the dashboard

### User Roles

- **User**: Can create posts, comment, and manage their own content
- **Admin**: Full access to all posts and comments (can be set in database)

## Deployment

### Backend Deployment (Heroku)

1. **Create Heroku app:**
   ```bash
   heroku create your-blog-backend
   ```

2. **Set environment variables:**
   ```bash
   heroku config:set MONGODB_URI=your-mongodb-atlas-uri
   heroku config:set JWT_SECRET=your-production-jwt-secret
   heroku config:set NODE_ENV=production
   ```

3. **Deploy:**
   ```bash
   git add .
   git commit -m "Deploy backend"
   git push heroku main
   ```

### Frontend Deployment (Vercel/Netlify)

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Update API base URL** in `src/services/api.js`:
   ```javascript
   const API_BASE_URL = 'https://your-backend-url.herokuapp.com/api'
   ```

3. **Deploy to Vercel:**
   ```bash
   npm install -g vercel
   vercel --prod
   ```

4. **Deploy to Netlify:**
   - Connect your GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`

### Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas account**
2. **Create a new cluster**
3. **Get connection string**
4. **Update MONGODB_URI in environment variables**

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Happy Blogging! 🚀**
