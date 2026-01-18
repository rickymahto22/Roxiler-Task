# RateMyStore - FullStack Intern Challenge

## Tech Stack
- **Backend**: Express.js, Sequelize (PostgreSQL)
- **Frontend**: React (Vite)

## Setup

1. **Database Setup**
   - Ensure PostgreSQL is installed and running.
   - Create a database named `rating_app`.
   - Update `server/.env` with your database credentials:
     ```
     DB_USER=postgres
     DB_PASSWORD=yourpassword
     ```

2. **Backend**
   ```bash
   cd server
   npm install
   # Start the server (runs on port 5000)
   npx nodemon index.js
   ```

3. **Frontend**
   ```bash
   cd client
   npm install
   # Start the client (runs on port 5173)
   npm run dev
   ```

## Features
- **Admin**: Manage Users, Stores, View Dashboard.
- **Store Owner**: View Dashboard (Average Rating, Users who rated).
- **Normal User**: List Stores, Search, Rate Stores, Modify Ratings.
- **Auth**: Signup, Login, Change Password, Role-based Route Protection.

## Default Roles for Testing
- **Admin**: Must be created manually via API or database initially, or modify the code to allow admin signup.
  - *Tip*: You can sign up a user, then manually update their role to `admin` in the database.
- **Store Owner**: Sign up or add via Admin dashboard.
- **User**: Sign up via public page.
