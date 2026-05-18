# GigFlow – Smart Leads Dashboard

A production-ready full-stack Lead Management Dashboard built using the MERN stack with TypeScript, JWT authentication, role-based access control, advanced filtering, backend pagination, CSV export, Docker support, and a clean responsive dashboard UI.

## Tech Stack

### Frontend
- React.js
- TypeScript
- Vite
- TailwindCSS
- React Router DOM
- Axios
- Sonner
- Lucide React

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Zod validation
- Docker

## Features

### Authentication
- User registration
- User login
- JWT-based authentication
- Password hashing using bcrypt
- Protected routes
- Current user endpoint

### Role-Based Access Control
- Admin
- Sales User

Admin can:
- View all leads
- Create leads
- Update leads
- Delete leads
- Export leads as CSV

Sales User can:
- View only their created leads
- Create leads
- Update their own leads
- Export visible leads as CSV

### Lead Management
- Create lead
- View leads list
- View single lead details
- Update lead
- Delete lead

### Advanced Filtering
- Filter by status
- Filter by source
- Search by name or email
- Sort by latest or oldest
- Multiple filters work together

## Live Links

Frontend:
https://smart-lead-dashboard-two.vercel.app

Backend:
https://smart-lead-dashboard-dt5b.onrender.com

GitHub Repository:
https://github.com/sarth9/Smart-lead-dashboard

Example:

```txt
Status = Qualified
Source = Instagram
Search = Rahul
Sort = Latest