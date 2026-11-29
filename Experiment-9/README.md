# Experiment 9: User Authentication

## Aim
To implement user authentication in a web application using Node.js, Express.js, MongoDB and JSON Web Tokens (JWT) for secure registration, login and logout functionality.

## Technologies Used
- Node.js
- Express.js
- MongoDB with Mongoose
- JSON Web Token (JWT)
- HTML, CSS and JavaScript
- bcryptjs for password hashing

## Features
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- JWT stored in an HTTP-only cookie
- Protected `/api/auth/me` route
- Logout by clearing the authentication cookie
- Rate limiting on registration and login endpoints
- Helmet security headers
- Responsive front-end interface

## Folder Structure
```text
Experiment-9/
├── middleware/
│   └── auth.js
├── models/
│   └── User.js
├── public/
│   ├── app.js
│   ├── index.html
│   └── style.css
├── routes/
│   └── auth.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Requirements
- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup and Execution
1. Open a terminal in the `Experiment-9` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file by copying `.env.example`.
4. Set `MONGODB_URI` to your MongoDB connection string.
5. Set `JWT_SECRET` to a long, random secret (at least 32 characters).
6. Start the application:
   ```bash
   npm start
   ```
7. Open `http://localhost:3000` in your browser.
8. Create an account, log in, and test the logout button.

For development with automatic restart, run `npm run dev`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| POST | `/api/auth/logout` | Clear the authentication cookie |
| GET | `/api/auth/me` | Get the currently authenticated user |
| GET | `/api/health` | Check server status |

## Security Notes
- Passwords are never stored as plain text; bcrypt hashes them before saving.
- JWTs are signed with a secret stored in `.env` and expire after one hour.
- The JWT cookie is HTTP-only and uses `SameSite=Lax`.
- In production, set `NODE_ENV=production` and serve the application over HTTPS so the cookie's `Secure` flag is enabled.
- Never commit `.env` or publish your JWT secret.
- For a production deployment, also configure a suitable CSRF defence and review cookie/domain settings for your hosting environment.

## Result
A basic user authentication web application was implemented with registration, secure login, protected user information and logout functionality using Node.js, Express.js, MongoDB and JWT.

## Author
Your Name
