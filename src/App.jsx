import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import ChooseRole from './pages/ChooseRole'
import Started from './pages/Started'
import Signup from './pages/Signup'
import Login from './pages/Login'
import VerifyOtp from './pages/VerifyOtp'
import VerificationCompleted from './pages/VerificationCompleted'
import CreatePassword from './pages/CreatePassword'
import AccountCreated from './pages/AccountCreated'
import EnableLocation from './pages/EnableLocation'
import EnableNotifications from './pages/EnableNotifications'
import Home from './pages/Home'
import ContractorProfile from './pages/ContractorProfile'
import Chats from './pages/Chats'
import Jobs from './pages/Jobs'
import JobDetails from './pages/JobDetails'
import Settings from './pages/Settings'
import EditProfile from './pages/EditProfile'
import Legal from './pages/Legal'
import Appointments from './pages/Appointments'
import JobPostDrawer from './components/JobPostDrawer'

function NewJob() {
  const navigate = useNavigate()

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Home />
      <JobPostDrawer onClose={() => navigate('/jobs')} />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ChooseRole />} />
        <Route path="/started" element={<Started />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/verification-completed" element={<VerificationCompleted />} />
        <Route path="/create-password" element={<CreatePassword />} />
        <Route path="/account-created" element={<AccountCreated />} />
        <Route path="/enable-location" element={<EnableLocation />} />
        <Route path="/enable-notifications" element={<EnableNotifications />} />
        <Route path="/home" element={<Home />} />
        <Route path="/new-job" element={<NewJob />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/terms" element={<Legal type="terms" />} />
        <Route path="/privacy" element={<Legal type="privacy" />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/contractors/:id" element={<ContractorProfile />} />
        <Route path="/chats" element={<Chats />} />
        <Route path="/chats/:id" element={<Chats />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
