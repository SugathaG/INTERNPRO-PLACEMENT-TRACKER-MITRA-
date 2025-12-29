import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Placeholder Pages
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import StudentApplications from './pages/student/Applications';
import InterviewerDashboard from './pages/interviewer/Dashboard';
import PostJob from './pages/interviewer/PostJob';
import JobDetails from './pages/interviewer/JobDetails';

import Navbar from './components/Navbar';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />; // Or unauthorized page
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Student Routes */}
              <Route path="/student/dashboard" element={
                <PrivateRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </PrivateRoute>
              } />
              <Route path="/student/profile" element={
                <PrivateRoute allowedRoles={['student']}>
                  <StudentProfile />
                </PrivateRoute>
              } />
              <Route path="/student/applications" element={
                <PrivateRoute allowedRoles={['student']}>
                  <StudentApplications />
                </PrivateRoute>
              } />

              {/* Interviewer Routes */}
              <Route path="/interviewer/dashboard" element={
                <PrivateRoute allowedRoles={['interviewer']}>
                  <InterviewerDashboard />
                </PrivateRoute>
              } />
              <Route path="/interviewer/post-job" element={
                <PrivateRoute allowedRoles={['interviewer']}>
                  <PostJob />
                </PrivateRoute>
              } />
              <Route path="/interviewer/job/:id" element={
                <PrivateRoute allowedRoles={['interviewer']}>
                  <JobDetails />
                </PrivateRoute>
              } />

              <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
