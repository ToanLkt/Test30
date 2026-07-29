import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/layouts/AppLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { useAuthStore } from '@/stores/authStore'
function Protected() { const authenticated = useAuthStore((s) => s.isAuthenticated); return authenticated ? <Outlet /> : <Navigate to="/login" replace /> }
export function AppRoutes() { return <Routes><Route path="/login" element={<LoginPage />} /><Route element={<Protected />}><Route element={<AppLayout />}><Route index element={<DashboardPage />} /><Route path="team" element={<DashboardPage />} /><Route path="analytics" element={<DashboardPage />} /></Route></Route><Route path="*" element={<NotFoundPage />} /></Routes> }
