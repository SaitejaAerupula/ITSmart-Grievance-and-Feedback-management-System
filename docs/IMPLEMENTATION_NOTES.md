# Implementation Notes

## Overview
This repository now contains a complete Step 1 foundation for the Online Complaint and Grievance Portal:
- Spring Boot backend with JWT authentication
- React frontend with responsive pages
- Role-based login and dashboard access for USER, ADMIN, and STAFF

## Backend Notes
- Package root: `com.itsmart.grievance`
- Security: Spring Security + stateless JWT flow
- Password hashing: BCrypt
- CORS is enabled for frontend origin `http://localhost:5173`
- Database: MySQL (`grievance_portal`)

## Frontend Notes
- Build tool: Vite
- Routing: React Router
- Auth storage: `localStorage` key `auth`
- Login route by role:
  - `/login/user`
  - `/login/admin`
  - `/login/staff`

## API Quick Examples

### Register
`POST /api/auth/register`

Request body:
```json
{
  "fullName": "Test User",
  "email": "test@example.com",
  "password": "secret123",
  "role": "USER"
}
```

### Login
`POST /api/auth/login`

Request body:
```json
{
  "email": "test@example.com",
  "password": "secret123"
}
```

### Role Dashboard (Protected)
- `GET /api/dashboard/user`
- `GET /api/dashboard/admin`
- `GET /api/dashboard/staff`

Header:
```text
Authorization: Bearer <jwt-token>
```

## IntelliJ Run Flow
1. Open `backend` as a Maven project.
2. Ensure MySQL is running and database `grievance_portal` exists.
3. Update DB username/password in `application.properties`.
4. Run `GrievancePortalApplication`.

## Frontend Run Flow
1. Open terminal in `frontend`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:5173`.

## Next Recommended Module
- Complaint entity + CRUD endpoints with category, priority, attachment metadata, status timeline, and escalation flag.
