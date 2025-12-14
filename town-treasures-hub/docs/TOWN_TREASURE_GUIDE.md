# Town Treasure - Complete MERN Stack Project Guide

A beginner-friendly social media web app for sharing historic sites, local shops, and themed streets.

## Tech Stack
- **Frontend**: React.js (JavaScript)
- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)

---

## 🚀 Quick Start

### Prerequisites
1. Node.js (v16 or higher) - [Download](https://nodejs.org/)
2. MySQL (v8.0 or higher) - [Download](https://dev.mysql.com/downloads/)
3. VS Code or any code editor

### Project Setup

```bash
# Create main project folder
mkdir town-treasure
cd town-treasure

# Create client and server folders
mkdir client server database
```

---

## 📁 Complete Folder Structure

```
town-treasure/
├── client/                    
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/        
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── PlaceCard.jsx
│   │   │   ├── ReviewForm.jsx
│   │   │   └── StarRating.jsx
│   │   ├── pages/             
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── PlaceDetails.jsx
│   │   │   └── AddPlace.jsx
│   │   ├── context/           
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
│
├── server/                    
│   ├── config/
│   │   └── db.js              
│   ├── controllers/           
│   │   ├── authController.js
│   │   ├── placeController.js
│   │   ├── reviewController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── authMiddleware.js  
│   ├── routes/                
│   │   ├── authRoutes.js
│   │   ├── placeRoutes.js
│   │   ├── reviewRoutes.js
│   │   └── userRoutes.js
│   ├── uploads/               
│   ├── server.js              
│   ├── .env
│   └── package.json
│
└── database/
    └── schema.sql             
```

---

## 💾 Step 1: Database Setup

### Create MySQL Database

Open MySQL command line or MySQL Workbench and run:

```sql
-- Create Database
CREATE DATABASE town_treasure;
USE town_treasure;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    bio TEXT,
    profile_image VARCHAR(255) DEFAULT 'default-avatar.png',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Places Table
CREATE TABLE places (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category ENUM('historic_site', 'local_shop', 'themed_street') NOT NULL,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Media Table (Photos & Videos)
CREATE TABLE media (
    id INT AUTO_INCREMENT PRIMARY KEY,
    place_id INT NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    file_type ENUM('photo', 'video') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE
);

-- Reviews Table
CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    place_id INT NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (place_id) REFERENCES places(id) ON DELETE CASCADE
);
```

Save this as `database/schema.sql`

---

## 🖥️ Step 2: Backend Setup

### Initialize Server

```bash
cd ser`ver
npm init -y
npm install express mysql2 bcryptjs jsonwebtoken multer cors dotenv
```

### server/.env

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=25112553
DB_NAME=town_treasure
JWT_SECRET=your_super_secret_key_here
```

### server/package.json

```json
{
  "name": "town-treasure-server",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mysql2": "^3.6.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.1",
    "multer": "^1.4.5-lts.1",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  }
}
```

---

## 📄 Backend Code Files

See the following files for complete backend code:
- [01_SERVER_SETUP.md](./01_SERVER_SETUP.md) - Main server and database config
- [02_AUTH_SYSTEM.md](./02_AUTH_SYSTEM.md) - Authentication controllers and routes
- [03_PLACES_REVIEWS.md](./03_PLACES_REVIEWS.md) - Places and reviews functionality

---

## ⚛️ Step 3: Frontend Setup

### Initialize Client

```bash
cd client
npx create-react-app .
npm install react-router-dom axios
```

### Delete unnecessary files
Remove these files from `src/`:
- App.test.js
- logo.svg
- reportWebVitals.js
- setupTests.js

---

## 📄 Frontend Code Files

See the following files for complete frontend code:
- [04_FRONTEND_SETUP.md](./04_FRONTEND_SETUP.md) - App setup and context
- [05_COMPONENTS.md](./05_COMPONENTS.md) - Reusable components
- [06_PAGES.md](./06_PAGES.md) - All page components

---

## 🏃 Running the Project

### Terminal 1 - Start Backend
```bash
cd server
npm start
```
Server runs on: http://localhost:5000

### Terminal 2 - Start Frontend
```bash
cd client
npm start
```
App runs on: http://localhost:3000

---

## 📱 API Endpoints Summary

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/auth/signup | Register new user | No |
| POST | /api/auth/login | Login user | No |
| GET | /api/users/profile | Get user profile | Yes |
| PUT | /api/users/profile | Update profile | Yes |
| GET | /api/places | Get all places | No |
| POST | /api/places | Add new place | Yes |
| GET | /api/places/:id | Get place details | No |
| POST | /api/reviews | Add review | Yes |
| GET | /api/reviews/:placeId | Get place reviews | No |

---

## 🎨 Design Features

- Clean white background with gray accents
- Card-based layout for places
- Simple responsive navigation
- Star rating component
- Form validation feedback
- Loading states

---

## 🐛 Common Issues & Solutions

### MySQL Connection Error
- Make sure MySQL service is running
- Check username/password in .env file
- Verify database name exists

### CORS Error
- Make sure cors is installed and configured in server.js
- Check that frontend is running on port 3000

### File Upload Not Working
- Create `uploads` folder in server directory
- Check file size limits in multer config

---

## 📚 Next Steps

After completing the basics:
1. Add password reset functionality
2. Implement search and filters
3. Add pagination for places
4. Create admin panel
5. Add social sharing features
