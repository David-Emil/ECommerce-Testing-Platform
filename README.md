# ECommerce Testing Platform

A modern full-stack E-Commerce application developed using **ASP.NET Core 8 Web API** for the backend and **React.js + Vite** for the frontend. The project focuses on both application development and software testing concepts, including validation, API testing, functional testing, and integration testing.

---

## Features

### User Features
- User registration and login
- JWT Authentication & Authorization
- Product browsing and management
- Shopping workflow support
- Responsive frontend interface
- Form validation using Yup & React Hook Form

### Admin Features
- Product management
- Category handling
- Backend API management
- Database operations with Entity Framework Core

### Testing Features
- Functional Testing
- API Testing
- Integration Testing
- Validation Testing
- Error Handling Verification
- Authentication & Authorization Testing

---

## Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Tailwind CSS
- React Hook Form
- Yup Validation

### Backend
- ASP.NET Core 8 Web API
- Entity Framework Core
- SQL Server
- JWT Authentication
- AutoMapper
- Swagger UI
- BCrypt Password Hashing

---

## Project Structure

```bash
ECommerce-Testing-Platform/
│
├── ecommerce-frontend/      # React Frontend
│
├── Ecommerce-backend/       # ASP.NET Core Backend
│
└── Testing/                 # Testing documents or scripts

Installation & Setup
Backend Setup
Navigate to backend folder:
cd Ecommerce-backend
Restore dependencies:
dotnet restore
Update database:
dotnet ef database update
Run the backend server:
dotnet run

Backend will run on:

https://localhost:5001
Frontend Setup
Navigate to frontend folder:
cd ecommerce-frontend
Install dependencies:
npm install
Start development server:
npm run dev

Frontend will run on:

http://localhost:5173
API Documentation

Swagger documentation is available after running the backend:

https://localhost:<port>/swagger
Testing Scope

The project includes testing scenarios for:

Authentication validation
Invalid input handling
API endpoint verification
Database operation testing
Frontend form validation
User workflow testing
Security testing basics
Future Improvements
Add payment gateway integration
Add unit testing with xUnit/Jest
Docker containerization
CI/CD pipeline integration
Cloud deployment
Performance testing
Advanced admin dashboard
Author

Developed as a Full-Stack E-Commerce and Software Testing academic/project application.

License

This project is for educational and learning purposes.
---

# Extra GitHub Tips

Before uploading to GitHub, make sure to:

- Remove `node_modules` folder
- Remove `.vs` folder
- Add a proper `.gitignore`
- Hide sensitive data like connection strings or API keys
- Push backend and frontend together in one repository

Recommended `.gitignore` examples:

```gitignore
node_modules/
.vs/
bin/
obj/
.env
