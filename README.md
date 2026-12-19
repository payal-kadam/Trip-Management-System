# Trip Management System

## 1. Project Description

The **Trip Management System** is a MERN stack web application designed to manage passenger and trip-related information. It provides a user-friendly interface to add, view, update, and delete passenger records, manage user authentication, and view events through a calendar.

## 2. Features

- User registration and login.
- JWT-based authentication.
- Add new passenger records.
- View passenger details.
- Update passenger information.
- Delete passenger records.
- Calendar and event management.
- Protected backend API routes.
- MongoDB database integration.
- Input validation and error handling.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modelling |
| Axios | API communication |
| JWT | Authentication |
| HTML, CSS, JavaScript | User interface |
| Vite | Frontend development server |

## 4. Project Architecture

The application follows a client-server architecture.

    React Frontend
          |
          | Axios Requests
          |
    Express Server
          |
    Authentication
          |
       API Routes
          |
       Mongoose
          |
       MongoDB

### Project Structure

    TripManagementSystem/
    │
    ├── backend/
    │   ├── init/
    │   ├── middleware/
    │   ├── model/
    │   ├── routes/
    │   ├── app.js
    │   ├── package.json
    │   ├── .env.example
    │   └── .gitignore
    │
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   ├── index.html
    │   ├── vite.config.js
    │   └── package.json
    │
    └── README.md

## 5. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Git
- Visual Studio Code

### Step 1: Clone the Repository

    git clone https://github.com/payal-kadam/Trip-Management-System.git

    cd Trip-Management-System

### Step 2: Backend Setup

    cd backend
    npm install

Create a `.env` file inside the backend folder and add:

    JWT_SECRET=your_long_random_jwt_secret
    SESSION_SECRET=your_long_random_session_secret

Keep this file private. Never upload `.env` to GitHub.

Start MongoDB locally. The application currently uses:

    mongodb://127.0.0.1:27017/TripAppointment

Start the backend:

    node app.js

### Step 3: Frontend Setup

Open another terminal:

    cd frontend
    npm install
    npm run dev

Open the local frontend URL displayed by Vite, usually:

    http://localhost:5173

## 6. Application Screenshots

Add screenshots of the following pages after running the application:

- Login page
- Signup page
- Passenger dashboard
- Add passenger page
- View passenger details
- Edit passenger page
- Calendar page

Create a folder named `screenshots` and add your actual screenshots.

Example:

    ![Login Page](screenshots/login.png)

    ![Dashboard](screenshots/dashboard.png)

## 7. AI-Assisted Development Experience

AI assistance was used during development to understand the project structure, identify potential issues, improve validation, and strengthen backend configuration.

### Code0 Development Activities

1. **Project Architecture Analysis:** Used Code0 to understand the existing frontend, backend, API routes, and database structure.

2. **Phone Number Validation:** Used Code0 to identify validation issues and improve phone number validation in the passenger model and frontend forms. Manually tested invalid phone number input.

3. **Backend Security Improvements:** Used Code0 to review security concerns. Updated JWT and session secrets to use environment variables.

4. **Environment Configuration:** Configured dotenv and created `.env.example` and `.gitignore` to keep sensitive environment variables out of GitHub.

### Independent Verification

The changes were independently checked by reviewing the code, testing invalid phone number input, and checking that the backend environment file was ignored by Git.

## 8. Testing

The following application workflows were checked during development:

- Backend server startup.
- User authentication.
- Passenger management workflows.
- Invalid phone number validation.
- Environment variable configuration.

## 9. Known Limitations

- The application currently uses a local MongoDB connection.
- Deployment to a cloud hosting platform is not included.
- Environment variables must be configured before starting the backend.

## 10. Repository

GitHub: https://github.com/payal-kadam/Trip-Management-System

## 11. Conclusion

The Trip Management System demonstrates the integration of React, Node.js, Express.js, and MongoDB to build a functional web application. It provides passenger management, authentication, and calendar functionality while following a structured client-server architecture.
