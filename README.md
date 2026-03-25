# Online Complaint and Grievance Portal

## 1. Introduction (Step 1)
Institutions often face delays and lack transparency in complaint handling. This project provides a structured grievance management system where citizens/students/employees can submit complaints, track progress, and escalate unresolved cases. Admin and staff teams can process complaints with accountability.

This starter implementation includes:
- Mobile-friendly and desktop-friendly UI
- Role-based authentication for `USER`, `ADMIN`, and `STAFF`
- Signup and login flow
- JWT-based backend security
- Role-based dashboard API access

## 2. Project Statement
This platform allows users to submit complaints (anonymously or publicly), track statuses, and escalate unresolved issues, while admins manage the resolution process.

## 3. Target Outcomes
- Anonymous or verified complaint submission (verified flow scaffolded with auth)
- Admin and escalated handling flow (role-based foundation added)
- Complaint status updates tracking (next module)
- Supporting evidence attachment (next module)
- Complaint statistics and exportable logs (next module)

## 4. Implemented in This Version
- Authentication and submission identity foundation
- Login pages for User/Admin/Staff
- Signup page for role-based account creation (prototype mode)
- Secure backend endpoints
- Responsive frontend design for desktop + mobile

## 5. Tech Stack
- Frontend: React + Vite
- Backend: Spring Boot 3 (Java 17)
- Database: MySQL
- Security: Spring Security + JWT

## 6. Project Structure

### Root
```text
ITSmart-Grievance-and-Feedback-management-System/
|- backend/
|- frontend/
|- README.md
```

### Backend Structure (for IntelliJ)
```text
backend/
|- pom.xml
|- src/main/java/com/itsmart/grievance/
|  |- GrievancePortalApplication.java
|  |- config/
|  |  |- JwtAuthFilter.java
|  |  |- JwtService.java
|  |  |- SecurityConfig.java
|  |- controller/
|  |  |- AuthController.java
|  |  |- DashboardController.java
|  |  |- PublicController.java
|  |- dto/
|  |  |- LoginRequest.java
|  |  |- LoginResponse.java
|  |  |- RegisterRequest.java
|  |- model/
|  |  |- Role.java
|  |  |- User.java
|  |- repository/
|  |  |- UserRepository.java
|  |- service/
|     |- AuthService.java
|     |- CustomUserDetailsService.java
|- src/main/resources/
   |- application.properties
```

### Frontend Structure
```text
frontend/
|- package.json
|- index.html
|- vite.config.js
|- src/
   |- main.jsx
   |- App.jsx
   |- styles.css
   |- api/
   |  |- authApi.js
   |- pages/
      |- SignupPage.jsx
      |- LoginPage.jsx
      |- DashboardPage.jsx
```

## 7. Setup and Run

### 1. Create MySQL database
```sql
CREATE DATABASE grievance_portal;
```

### 2. Configure backend DB credentials
Edit `backend/src/main/resources/application.properties`:
- `spring.datasource.username`
- `spring.datasource.password`

### 3. Run backend in IntelliJ
1. Open `backend` as Maven project in IntelliJ IDEA.
2. Let Maven import dependencies.
3. Run `GrievancePortalApplication`.
4. Backend starts at `http://localhost:8080`.

### 4. Run frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend starts at `http://localhost:5173`.

## 8. API Endpoints (Current)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/public/health`
- `GET /api/dashboard/user` (USER token)
- `GET /api/dashboard/admin` (ADMIN token)
- `GET /api/dashboard/staff` (STAFF token)

## 9. Next Build Steps
- Complaint submission entity and CRUD APIs
- Anonymous complaint token mechanism
- Complaint timeline/status transition workflow
- File upload support for evidence
- Escalation matrix and admin assignment
- Complaint analytics + CSV/PDF export
