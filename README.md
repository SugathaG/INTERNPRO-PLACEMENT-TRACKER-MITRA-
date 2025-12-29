# Campus Placement Tracker

A MERN stack application for managing campus placements.

## Features
- **Student Portal**:
  - Login/Register (Email must end in `@sece.ac.in`)
  - Profile Management (CGPA, Department, etc.)
  - Job Feed with Filters
  - Apply for Jobs (Eligibility checks)
  - Track Application Status
- **Interviewer Portal**:
  - Post Jobs
  - View Applicants
  - Sort Applicants by CGPA, Date, Score
  - Update Status and Feedback

## Setup

### Prerequisites
- Node.js
- MongoDB (Ensure it is running locally or update `MONGO_URI` in `server/.env`)

### Installation

1. **Backend Setup**
   ```bash
   cd server
   npm install
   npm run dev
   ```
   Server runs on `http://localhost:5000`

2. **Frontend Setup**
   ```bash
   cd client
   npm install
   npm run dev
   ```
   Client runs usually on `http://localhost:5173`

## Login Details
- **Student**: Register with `yourname@sece.ac.in`
- **Interviewer**: Register with any email (e.g. `hr@google.com`)

## Environment Variables
Create a `.env` file in `server/` with:
```
MONGO_URI=mongodb://localhost:27017/campus_placement
JWT_SECRET=your_jwt_secret
PORT=5000
```
