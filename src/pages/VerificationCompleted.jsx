import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PageTitle from '../components/PageTitle'
import Button from '../components/Button'
import successIcon from '../assets/success.png'
import './AuthForm.css'

function VerificationCompleted() {
  const navigate = useNavigate()

  return (
    <AuthLayout>
      <div className="auth-form">
        <div className="auth-form-top">
          <img className="success-icon" src={successIcon} alt="" />
          <PageTitle
            title="Verification Completed!"
            subtitle="Thanks for your patience. You are just one step away from exploring Fixit."
          />
        </div>

        <Button
          text="Continue"
          variant="dark"
          onClick={() => navigate('/create-password')}
        />
      </div>
    </AuthLayout>
  )
}

export default VerificationCompleted
