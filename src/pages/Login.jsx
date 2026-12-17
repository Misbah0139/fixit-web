import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PageTitle from '../components/PageTitle'
import Tabs from '../components/Tabs'
import Input from '../components/Input'
import PhoneInput from '../components/PhoneInput'
import Button from '../components/Button'
import hashPassword from '../utils/hashPassword'
import { findAccount } from '../utils/accountStore'
import flagUs from '../assets/flag-us.png'
import './AuthForm.css'

const tabs = [
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone Number' },
]

const country = { flag: flagUs, code: '+1' }

function Login() {
  const navigate = useNavigate()
  const [method, setMethod] = useState('email')
  const [contact, setContact] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  const isEmail = method === 'email'

  function handleTabChange(id) {
    setMethod(id)
    setContact('')
    setErrors({})
  }

  function handleContactChange(e) {
    setContact(e.target.value)
    setErrors({ ...errors, contact: '' })
  }

  function validate() {
    const newErrors = {}

    if (isEmail) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailPattern.test(contact.trim())) {
        newErrors.contact = 'Please enter a valid email address'
      }
    } else {
      const digits = contact.replace(/\D/g, '')
      if (digits.length < 10 || digits.length > 15) {
        newErrors.contact = 'Please enter a valid phone number'
      }
    }

    if (password === '') {
      newErrors.password = 'Please enter your password'
    }

    return newErrors
  }

  async function handleLogin() {
    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    const account = findAccount(method, contact)

    if (!account) {
      setErrors({
        contact: isEmail
          ? 'No account found with this email. Please sign up first.'
          : 'No account found with this number. Please sign up first.',
      })
      return
    }

    try {
      const passwordHash = await hashPassword(password)

      if (account.passwordHash !== passwordHash) {
        setErrors({ password: 'Invalid Password' })
        return
      }

      navigate('/home')
    } catch {
      setErrors({ password: 'Something went wrong. Please try again.' })
    }
  }

  return (
    <AuthLayout>
      <div className="auth-form">
        <div className="auth-form-top">
          <PageTitle
            title="Welcome Back!"
            subtitle="Log in to continue your journey with us."
          />

          <Tabs tabs={tabs} active={method} onChange={handleTabChange} />

          <div className="auth-fields">
            {isEmail ? (
              <Input
                label="Email Address"
                type="email"
                placeholder="johndoe@gmail.com"
                value={contact}
                error={errors.contact}
                onChange={handleContactChange}
              />
            ) : (
              <PhoneInput
                flag={country.flag}
                code={country.code}
                value={contact}
                error={errors.contact}
                onChange={handleContactChange}
              />
            )}

            <Input
              label="Password"
              type="password"
              placeholder="••••••••••••••••••••"
              value={password}
              error={errors.password}
              onChange={(e) => {
                setPassword(e.target.value)
                setErrors({ ...errors, password: '' })
              }}
            />
          </div>

          <Link className="auth-link" to="/forgot-password">
            Forgot Password?
          </Link>
        </div>

        <Button text="Login" variant="dark" onClick={handleLogin} />

        <p className="auth-switch">
          Don't have an Account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default Login