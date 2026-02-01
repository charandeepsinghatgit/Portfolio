# Professional Portfolio - Full Stack Application

A professionally structured full-stack portfolio application with React frontend and Express.js backend.

## Project Structure

```
portfolio/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js         # Database connection & initialization
│   │   ├── controllers/
│   │   │   ├── authController.js   # Auth business logic
│   │   │   ├── projectController.js
│   │   │   ├── skillsController.js
│   │   │   └── personalInfoController.js
│   │   ├── middleware/
│   │   │   ├── auth.js             # Authentication middleware
│   │   │   ├── errorHandler.js     # Error handling
│   │   │   └── validate.js         # Validation middleware
│   │   ├── models/
│   │   │   ├── Admin.js
│   │   │   ├── Project.js
│   │   │   ├── Skills.js
│   │   │   ├── PersonalInfo.js
│   │   │   └── index.js            # Model exports
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── projects.js
│   │   │   ├── skills.js
│   │   │   └── personalInfo.js
│   │   └── server.js               # Main server file
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/              # React components (to be added)
    │   ├── hooks/
    │   │   └── usePortfolioData.js  # Custom data fetching hook
    │   ├── services/
    │   │   └── api.js               # API service layer
    │   ├── styles/                  # Component styles
    │   ├── utils/                   # Utility functions
    │   ├── App.js                   # Main app component
    │   └── index.js                 # Entry point
    ├── .env.example
    ├── .gitignore
    └── package.json
```

## Architecture & Best Practices

### Backend (MVC Pattern)

**Models**: Define data structure and business rules
- Mongoose schemas with validation
- Indexes for performance
- Clear field requirements

**Controllers**: Business logic separation
- Each controller handles one resource
- Async/await error handling
- Consistent response format

**Routes**: HTTP endpoint definitions
- RESTful API design
- Proper HTTP methods
- Route-level middleware

**Middleware**: Cross-cutting concerns
- Authentication
- Validation
- Error handling
- Rate limiting
- Security (Helmet)

### Frontend (Component-Based)

**Services**: API abstraction layer
- Centralized API calls
- Axios instance configuration
- Error interceptors
- Credential handling

**Hooks**: Reusable logic
- Custom hooks for data fetching
- State management
- Side effects handling

**Components**: UI building blocks (to be created)
- Single responsibility
- Prop validation
- Reusable and composable

## Setup Instructions

### Prerequisites
- Node.js >= 14.0.0
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
NODE_ENV=development
PORT=3000
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_random_secret_string
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
FRONTEND_URL=http://localhost:3001
```

4. **Start the server:**
```bash
# Development
npm run dev

# Production
npm start
```

Server will run on `http://localhost:3000`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
cp .env.example .env
```

Edit `.env`:
```env
REACT_APP_API_URL=http://localhost:3000/api
```

4. **Start the development server:**
```bash
npm start
```

Application will run on `http://localhost:3001`

## API Documentation

### Public Endpoints

**Projects**
- `GET /api/projects` - Get all featured projects
- `GET /api/projects/:id` - Get single project

**Skills**
- `GET /api/skills` - Get all skills

**Personal Info**
- `GET /api/personal-info` - Get personal information

**Health Check**
- `GET /api/health` - API status

### Protected Endpoints (Admin)

**Authentication**
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/status` - Check auth status
- `POST /api/auth/change-password` - Change password

**Projects (Admin)**
- `GET /api/projects/admin/all` - Get all projects
- `POST /api/projects/admin` - Create project
- `PUT /api/projects/admin/:id` - Update project
- `DELETE /api/projects/admin/:id` - Delete project

**Skills (Admin)**
- `PUT /api/skills/admin/:category` - Update skills

**Personal Info (Admin)**
- `PUT /api/personal-info/admin` - Update personal info

## Security Features

- **Helmet**: Security headers
- **Rate Limiting**: Prevent abuse
- **Session-based Auth**: Secure authentication
- **Password Hashing**: bcrypt
- **Input Validation**: express-validator
- **CORS**: Controlled origins
- **Environment Variables**: Sensitive data protection

## Code Quality Standards

### Backend
- **Separation of Concerns**: MVC pattern
- **Error Handling**: Centralized error middleware
- **Validation**: Input validation on all endpoints
- **Async/Await**: Modern async handling
- **Consistent Responses**: Standardized JSON format
- **Comments**: JSDoc-style documentation

### Frontend
- **Component Structure**: Atomic design principles
- **Service Layer**: API abstraction
- **Custom Hooks**: Reusable logic
- **State Management**: React hooks
- **Error Boundaries**: Graceful error handling
- **PropTypes**: Type checking (to be added)

## Testing (To Be Implemented)

### Backend
- Unit tests for controllers
- Integration tests for routes
- Database mocking

### Frontend
- Component testing (Jest + React Testing Library)
- Integration testing
- E2E testing (Cypress)

## Deployment

### Backend (Render)
1. Push code to GitHub
2. Connect repository to Render
3. Set environment variables in dashboard
4. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Environment Variables for Production

**Backend:**
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
SESSION_SECRET=strong_random_string
FRONTEND_URL=https://your-domain.com
```

**Frontend:**
```env
REACT_APP_API_URL=https://your-api.onrender.com/api
```

## Future Enhancements

- [ ] Add TypeScript
- [ ] Implement unit tests
- [ ] Add CI/CD pipeline
- [ ] Implement Redis for session storage
- [ ] Add file upload functionality
- [ ] Implement email notifications
- [ ] Add analytics integration
- [ ] Implement dark/light theme toggle
- [ ] Add blog functionality
- [ ] Implement search feature

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this for your own portfolio

## Author

**Charandeep Singh**
- GitHub: [@charandeepsinghatgit](https://github.com/charandeepsinghatgit)
- Email: Charandeeps48@gmail.com

---

Built with ❤️ using MERN Stack
