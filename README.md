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
    
## 5. Application Screenshots

Add screenshots of the following pages after running the application:

- Login page
- Signup page
- Passenger dashboard
- Add passenger page
- View passenger details
- Edit passenger page
- Calendar page
  
## Login Page
<img width="1917" height="965" alt="image" src="https://github.com/user-attachments/assets/fe584ebd-e6c2-45d0-a447-bdfb6508940b" />

## SignUp Page
<img width="1912" height="968" alt="image" src="https://github.com/user-attachments/assets/1b450898-8bab-4d47-8ac6-8690941e491e" />

## Home Page
<img width="1917" height="972" alt="image" src="https://github.com/user-attachments/assets/07901ca9-9885-4862-bdbb-9ffbc397d3a3" />

## Calendar View
<img width="1917" height="960" alt="image" src="https://github.com/user-attachments/assets/4fa8b66e-6d6e-40f8-bfa3-809afbd46550" />

## Add Passenger
<img width="1917" height="968" alt="image" src="https://github.com/user-attachments/assets/b930d3f0-3d16-4dbe-a655-deed37458b31" />

## Edit Passenger
<img width="1917" height="968" alt="image" src="https://github.com/user-attachments/assets/69f95288-ffc4-4283-948e-b951ecf6c481" />

## View Passenger
<img width="1917" height="967" alt="image" src="https://github.com/user-attachments/assets/b335b57f-4943-41d8-8055-6a2144c65a99" />

## 6. Instructions to Run the Application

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

    JWT_SECRET=your_jwt_secret
    SESSION_SECRET=your_session_secret

Make sure MongoDB is running locally.

### Step 3: Start Backend Server

    node app.js

Backend runs at:

    http://localhost:8080

### Step 4: Frontend Setup

Open a new terminal in the project root and run:

    cd frontend
    npm install
    npm run dev

Frontend runs at:

    http://localhost:5173

### Step 5: Access the Application

1. Open http://localhost:5173 in your browser.
2. Register a new account using the Signup page.
3. Log in using your credentials.
4. Access the passenger dashboard.
5. Add, view, edit, and delete passenger records.
6. Explore the calendar functionality.

### Important Notes

- Keep MongoDB running while using the application.
- Both frontend and backend servers must be running.
- Configure the required environment variables before starting the backend.
- Never upload the actual `.env` file to GitHub.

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
