import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/login'
import Profile from './components/profile'
import ProtectedRoute from './components/protectedRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/profile" replace />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
