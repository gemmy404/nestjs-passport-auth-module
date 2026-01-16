# NestJS Passport Auth Module

A comprehensive authentication module for NestJS applications using Passport.js, JWT tokens, and refresh token strategy.

## Features

- **User Registration**: Create new user accounts
- **User Login**: Authenticate users and issue JWT access tokens and refresh tokens
- **User Logout**: Securely invalidate user sessions by clearing authentication cookies and revoking the refresh token from the database
- **Token Refresh**: Renew access tokens using refresh tokens without re-authentication

## Project Structure

```
src/
├── auth/
│   ├── dto/
│   │   ├── current-user.dto.ts
│   │   ├── login-request.dto.ts
│   │   └── register-request.dto.ts
│   ├── guards/
│   │   ├── jwt-auth.guard.ts
│   │   └── jwt-refresh-auth.guard.ts
│   ├── strategies/
│   │   ├── jwt.strategy.ts
│   │   └── jwt-refresh.strategy.ts
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   ├── auth.service.ts
│   └── current-user.decorator.ts
├── users/
│   ├── schemas/
│   │   └── users.schema.ts
│   ├── users.controller.ts
│   ├── users.module.ts
│   └── users.service.ts
├── app.module.ts
└── main.ts
```

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/auth-module

JWT_ACCESS_TOKEN_SECRET=your_jwt_secret_key
JWT_ACCESS_TOKEN_EXPIRATION_MS=900000

JWT_REFRESH_TOKEN_SECRET=your_refresh_token_secret_key
JWT_REFRESH_TOKEN_EXPIRATION_MS=604800000
```

## Security Features
- Password hashing using bcrypt
- JWT token-based authentication
- Refresh token rotation
- Token expiration handling
- Protected routes using guards
- Passport.js strategies for token validation

## Running the Application

```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```
---
⭐ If you found this repository helpful, please consider giving it a star!