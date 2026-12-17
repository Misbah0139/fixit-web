import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import RoleCard from '../components/RoleCard'
import Button from '../components/Button'
import './ChooseRole.css'
import contractorImg from '../assets/contractor.png'
import userImg from '../assets/user.png'

function ChooseRole() {
  const [role, setRole] = useState('contractor')
  const navigate = useNavigate()

  function handleContinue() {
    localStorage.setItem('role', role)
    navigate('/started')
  }

  return (
    <AuthLayout>
      <div className="choose-role">
        <h1>Choose Your Account Type</h1>
        <p className="subtitle">
          Select the option that best fits your needs to personalize your
          experience.
        </p>

        <div className="role-list">
          <RoleCard
            label="I'm a"
            title="Contractor"
            image={contractorImg}
            selected={role === 'contractor'}
            onClick={() => setRole('contractor')}
          />
          <RoleCard
            label="I'm a"
            title="User"
            image={userImg}
            selected={role === 'user'}
            onClick={() => setRole('user')}
          />
        </div>

        <Button
          text="Continue"
          variant="dark"
          onClick={handleContinue}
        />
      </div>
    </AuthLayout>
  )
}

export default ChooseRole