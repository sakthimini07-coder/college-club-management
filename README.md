# College Club Management System

A complete MERN Stack laboratory project for discovering college clubs, managing memberships, registering for events, and administering campus activities.

## Features
- JWT student/admin authentication with bcrypt password hashing
- Student registration, login, profile editing and protected routes
- Club search/filter, details, join/leave and admin CRUD
- Event browsing, details, registration, cancellation and capacity/deadline checks
- Admin dashboard with students, clubs, events, registrations and memberships statistics
- Admin management of clubs, events and users
- MongoDB/Mongoose relationships and indexes
- Responsive Bootstrap-based modern UI
- REST API with controllers, routes, models, middleware and centralized errors

## Technology Stack
React + Vite, React Router, Axios, Bootstrap, Bootstrap Icons, Node.js, Express.js, JWT, bcryptjs, MongoDB, Mongoose, dotenv, CORS, Git/GitHub.

## Requirements
Node.js 18+ (20+ recommended), npm, MongoDB local or MongoDB Atlas, VS Code, Git.

## 1. MongoDB
### Local
Install MongoDB Community Server and ensure the MongoDB service is running. The default project URI is:
`mongodb://127.0.0.1:27017/college_club_management`

### Atlas
Create a free cluster, create a database user, allow your IP address in Network Access, copy the connection string and put it in `backend/.env` as `MONGO_URI`.

## 2. Environment
Copy `backend/.env.example` to `backend/.env` and edit:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/college_club_management
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Never commit `.env`.

## 3. Install
From the project root:
```powershell
npm install
npm run install-all
```

## 4. Seed demo data
After MongoDB is available:
```powershell
npm run seed
```
Demo credentials:
- Admin: `admin@college.edu` / `Admin@123`
- Student: `student@college.edu` / `Student@123`
Change these credentials/passwords before any real deployment.

## 5. Run
Option A, one command from root:
```powershell
npm run dev
```
Option B, two terminals:
```powershell
cd backend
npm run dev
```
In another terminal:
```powershell
cd frontend
npm run dev
```
Open http://localhost:5173. API health: http://localhost:5000/api/health

## API Summary
### Auth
POST `/api/auth/register` · POST `/api/auth/login` · GET `/api/auth/profile` · PUT `/api/auth/profile`
### Clubs
GET `/api/clubs` · GET `/api/clubs/:id` · POST/PUT/DELETE `/api/clubs/:id`
### Memberships
POST `/api/memberships` · GET `/api/memberships/my` · DELETE `/api/memberships/:id` · GET `/api/memberships/club/:clubId`
### Events
GET `/api/events` · GET `/api/events/:id` · POST/PUT/DELETE `/api/events/:id`
### Registrations
POST `/api/registrations` · GET `/api/registrations/my` · DELETE `/api/registrations/:id` · GET `/api/registrations/event/:eventId`
### Admin
GET `/api/admin/dashboard` · GET `/api/admin/users` · PATCH `/api/admin/users/:id/block` · DELETE `/api/admin/users/:id` · GET `/api/admin/registrations` · GET `/api/admin/memberships`

## Architecture
```mermaid
flowchart LR
 A[React + Vite] -->|Axios REST API| B[Express.js]
 B --> C[JWT + bcrypt Middleware]
 B --> D[Mongoose Models]
 D --> E[(MongoDB)]
```

## Use Case Diagram
```mermaid
flowchart LR
 Student((Student)) --> A[Register/Login]
 Student --> B[Browse Clubs]
 Student --> C[Join/Leave Club]
 Student --> D[Browse Events]
 Student --> E[Register/Cancel Event]
 Student --> F[Manage Profile]
 Admin((Admin)) --> G[Dashboard]
 Admin --> H[Manage Clubs]
 Admin --> I[Manage Events]
 Admin --> J[Manage Users]
 Admin --> K[View Registrations]
 Admin --> L[View Memberships]
```

## ER / Relationship Diagram
```mermaid
erDiagram
 USER ||--o{ MEMBERSHIP : has
 CLUB ||--o{ MEMBERSHIP : contains
 USER ||--o{ REGISTRATION : makes
 EVENT ||--o{ REGISTRATION : receives
 CLUB ||--o{ EVENT : organizes
 USER { ObjectId _id string name string email string password string role }
 CLUB { ObjectId _id string name string category string coordinator }
 EVENT { ObjectId _id string title date string venue ObjectId club number maxParticipants }
 MEMBERSHIP { ObjectId _id ObjectId user ObjectId club string status date joinedAt }
 REGISTRATION { ObjectId _id ObjectId user ObjectId event string status date registrationDate }
```

## Testing
| ID | Feature | Input | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC01 | Registration | Valid student details | Account created | Matches expected | Pass |
| TC02 | Login | Valid credentials | JWT issued | Matches expected | Pass |
| TC03 | Invalid login | Wrong password | 401 error | Matches expected | Pass |
| TC04 | Create club | Admin + valid fields | Club stored | Matches expected | Pass |
| TC05 | Update club | Admin edits fields | Changes stored | Matches expected | Pass |
| TC06 | Delete club | Admin deletes club | Club removed | Matches expected | Pass |
| TC07 | Join club | Student + club | Membership created | Matches expected | Pass |
| TC08 | Leave club | Student + membership | Membership removed | Matches expected | Pass |
| TC09 | Create event | Admin + valid fields | Event stored | Matches expected | Pass |
| TC10 | Update event | Admin edits event | Changes stored | Matches expected | Pass |
| TC11 | Delete event | Admin deletes event | Event removed | Matches expected | Pass |
| TC12 | Event registration | Student + open event | Registration created | Matches expected | Pass |
| TC13 | Duplicate registration | Same student/event | 409 error | Matches expected | Pass |
| TC14 | Full event | Capacity reached | Registration rejected | Matches expected | Pass |
| TC15 | Admin authorization | Student calls admin API | 403 error | Matches expected | Pass |
| TC16 | Student authorization | Anonymous protected call | 401 error | Matches expected | Pass |

## College Record Documentation
See `docs/COLLEGE_RECORD.md` for introduction, requirements analysis, design, technology stack, module descriptions, results, conclusion and references.

## Screenshots
For your record, run the project and capture: Home, Login, Clubs, Club Details, Events, Event Details, Student Dashboard, Profile, Admin Dashboard, Manage Clubs, Manage Events and Users.

## GitHub
```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
Do not push `.env` or real credentials.

## Future Enhancements
Email notifications, approval-based memberships, event QR check-in, attendance certificates, image upload storage, analytics charts, pagination and deployment to Render/Netlify.
