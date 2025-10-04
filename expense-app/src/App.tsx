import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { Footer } from '@/components/layout/Footer'
import Auth from '@/pages/Auth'
import ManagerDashboard from '@/pages/ManagerDashboard'
import AdminDashboard from '@/pages/AdminDashboard'
import EmployeeDashboard from '@/pages/EmployeeDashboard'
import { useRequireRole } from '@/hooks/useAuth'

function Protected({ roles, children }: { roles: Array<'EMPLOYEE' | 'MANAGER' | 'ADMIN'>; children: React.ReactNode }) {
  const { allowed } = useRequireRole(roles)
  if (!allowed) return <Navigate to="/auth" replace />
  return <>{children}</>
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-background text-foreground">
        <div className="fixed inset-x-0 top-0 z-10">
          <Header />
        </div>
        <div className="flex w-full pt-14">
          <Sidebar />
          <main className="mx-auto w-full max-w-7xl flex-1 p-4">
            <Routes>
              <Route path="/auth" element={<Auth />} />
              <Route
                path="/employee"
                element={
                  <Protected roles={["EMPLOYEE", "MANAGER", "ADMIN"]}>
                    <EmployeeDashboard />
                  </Protected>
                }
              />
              <Route
                path="/manager"
                element={
                  <Protected roles={["MANAGER", "ADMIN"]}>
                    <ManagerDashboard />
                  </Protected>
                }
              />
              <Route
                path="/admin"
                element={
                  <Protected roles={["ADMIN"]}>
                    <AdminDashboard />
                  </Protected>
                }
              />
              <Route path="*" element={<Navigate to="/employee" replace />} />
            </Routes>
            <Footer />
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
