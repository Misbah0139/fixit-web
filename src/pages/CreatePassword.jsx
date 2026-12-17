import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PageTitle from '../components/PageTitle'
import Input from '../components/Input'
import Button from '../components/Button'
import hashPassword from '../utils/hashPassword'
import { saveAccount } from '../utils/accountStore'
import './AuthForm.css'

function CreatePassword() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})

  async function handleContinue() {
    const newErrors = {}

    if (password === '') {
      newErrors.password = 'Please create a password'
    }

    if (confirm === '') {
      newErrors.confirm = 'Please confirm your password'
    } else if (password !== confirm) {
      newErrors.confirm = 'Passwords do not match'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    const signup = JSON.parse(localStorage.getItem('signup') || 'null')

    if (!signup) {
      navigate('/signup')
      return
    }

    try {
      const passwordHash = await hashPassword(password)
      saveAccount({ ...signup, passwordHash })
      navigate('/account-created')
    } catch {
      setErrors({ confirm: 'Something went wrong. Please try again.' })
    }
  }

  return (
    <AuthLayout>
      <div className="auth-form">
        <div className="auth-form-top">
          <PageTitle
            title="Create Your Password"
            subtitle="Secure your account with a strong password."
          />

          <div className="auth-fields">
            <Input
              label="Create password"
              type="password"
              placeholder="••••••••••••••••••"
              value={password}
              error={errors.password}
              onChange={(e) => {
                setPassword(e.target.value)
                setErrors({ ...errors, password: '' })
              }}
            />
            <Input
              label="Confirm password"
              type="password"
              placeholder="••••••••••••••••••"
              value={confirm}
              error={errors.confirm}
              onChange={(e) => {
                setConfirm(e.target.value)
                setErrors({ ...errors, confirm: '' })
              }}
            />
          </div>
        </div>

        <Button text="Continue" variant="dark" onClick={handleContinue} />
      </div>
    </AuthLayout>
  )
}

export default CreatePassword