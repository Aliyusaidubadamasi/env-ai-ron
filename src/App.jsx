import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DashboardLayout from './pages/DashboardLayout'
import HomeTab from './pages/HomeTab'
import ClimateTab from './pages/ClimateTab'
import ClimateDetail from './pages/ClimateDetail'
import TreesTab from './pages/TreesTab'
import TreeDetail from './pages/TreeDetail'
import AgriTab from './pages/AgriTab'
import AgriDetail from './pages/AgriDetail'
import EnvAIRonTab from './pages/EnvAIRonTab'
import ProfileTab from './pages/ProfileTab'
import ErrorBoundary from './pages/ErrorBoundary'

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<HomeTab />} />
            <Route path="climate" element={<ClimateTab />} />
            <Route path="climate/:id" element={<ClimateDetail />} />
            <Route path="trees" element={<TreesTab />} />
            <Route path="trees/:id" element={<TreeDetail />} />
            <Route path="agri" element={<AgriTab />} />
            <Route path="agri/:id" element={<AgriDetail />} />
            <Route path="envairon" element={<EnvAIRonTab />} />
            <Route path="profile" element={<ProfileTab />} />
          </Route>
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
