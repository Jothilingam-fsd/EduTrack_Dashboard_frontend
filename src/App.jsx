// src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { ArticleProvider } from './context/ArticleContext.jsx'

// Auth Components
import Login from './components/Auth/Login.jsx'
import Register from './components/Auth/Register.jsx'
import ProtectedRoute from './components/Auth/ProtectedRoute.jsx'

// Common Components
import Navbar from './components/Common/Navbar.jsx'

// Teacher Components
import TeacherDashboard from './components/Teacher/TeacherDashboard.jsx'
import ArticleList from './components/Teacher/ArticleList.jsx'
import ArticleForm from './components/Teacher/ArticleForm.jsx'

// Student Components
import StudentDashboard from './components/Student/StudentDashboard.jsx'
import ArticleBrowser from './components/Student/ArticleBrowser.jsx'
import ArticleReader from './components/Student/ArticleReader.jsx'

// Styles
import './styles/Auth.css'
import './styles/Dashboard.css'
import './styles/Components.css'

function App() {
  return (
    <Router>
      <AuthProvider>
        <ArticleProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Teacher Routes */}
            <Route
              path="/teacher/*"
              element={
                <ProtectedRoute role="teacher">
                  <Navbar />
                  <Routes>
                    <Route path="/" element={<TeacherDashboard />} />
                    <Route path="articles" element={<ArticleList />} />
                    <Route path="create" element={<ArticleForm mode="create" />} />
                    <Route path="edit/:id" element={<ArticleForm mode="edit" />} />
                    <Route path="article/:id" element={<ArticleReader />} />
                  </Routes>
                </ProtectedRoute>
              }
            />

            {/* Student Routes */}
            <Route
              path="/student/*"
              element={
                <ProtectedRoute role="student">
                  <Navbar />
                  <Routes>
                    <Route path="/" element={<StudentDashboard />} />
                    <Route path="articles" element={<ArticleBrowser />} />
                    <Route path="article/:id" element={<ArticleReader />} />
                  </Routes>
                </ProtectedRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </ArticleProvider>
      </AuthProvider>
    </Router>
  )
}

export default App