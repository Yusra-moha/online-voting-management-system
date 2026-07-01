import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import ProtectedRoute from './components/ProtectedRoute'
import PublicLayout from './components/PublicLayout'
import AddCandidatePage from './pages/candidates/AddCandidatePage'
import CandidatesListPage from './pages/candidates/CandidatesListPage'
import EditCandidatePage from './pages/candidates/EditCandidatePage'
import DashboardPage from './pages/dashboard/DashboardPage'
import AboutProjectPage from './pages/dashboard/AboutProjectPage'
import AddElectionPage from './pages/elections/AddElectionPage'
import EditElectionPage from './pages/elections/EditElectionPage'
import ElectionsListPage from './pages/elections/ElectionsListPage'
import NotFoundPage from './pages/NotFoundPage'
import AboutPage from './pages/public/AboutPage'
import ContactPage from './pages/public/ContactPage'
import HomePage from './pages/public/HomePage'
import LoginPage from './pages/public/LoginPage'
import ReportsPage from './pages/reports/ReportsPage'
import AddUserPage from './pages/users/AddUserPage'
import EditUserPage from './pages/users/EditUserPage'
import UsersListPage from './pages/users/UsersListPage'
import AddVotePage from './pages/votes/AddVotePage'
import VotesListPage from './pages/votes/VotesListPage'
import { useAuth } from './context/auth-context'

function AppEntry() {
  const { user } = useAuth()
  return <Navigate to={user?.role === 'Voter' ? '/app/voter-dashboard' : '/app/dashboard'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute roles={['Admin', 'Voter']} />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<AppEntry />} />

          <Route element={<ProtectedRoute roles={['Admin']} />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="users" element={<UsersListPage />} />
            <Route path="users/add" element={<AddUserPage />} />
            <Route path="users/edit/:id" element={<EditUserPage />} />
            <Route path="elections/add" element={<AddElectionPage />} />
            <Route path="elections/edit/:id" element={<EditElectionPage />} />
            <Route path="candidates/add" element={<AddCandidatePage />} />
            <Route path="candidates/edit/:id" element={<EditCandidatePage />} />
            <Route path="votes" element={<VotesListPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="about" element={<AboutProjectPage />} />
          </Route>

          <Route element={<ProtectedRoute roles={['Voter']} />}>
            <Route path="voter-dashboard" element={<DashboardPage />} />
            <Route path="votes/add" element={<AddVotePage />} />
          </Route>

          <Route path="elections" element={<ElectionsListPage />} />
          <Route path="candidates" element={<CandidatesListPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
