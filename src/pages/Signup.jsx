import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PageTitle from '../components/PageTitle'
import Tabs from '../components/Tabs'
import Input from '../components/Input'
import PhoneInput from '../components/PhoneInput'
import Button from '../components/Button'
import flagUs from '../assets/flag-us.png'
import './AuthForm.css'

const tabs = [
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone Number' },
]

const country = { flag: flagUs, code: '+1' }

function Signup() {
  const navigate = useNavigate()
  const [method, setMethod] = useState('email')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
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

    if (name.trim().length < 3 || /\d/.test(name)) {
      newErrors.name = 'Please enter your full name'
    }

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

    return newErrors
  }

  function handleContinue() {
    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      localStorage.setItem(
        'signup',
        JSON.stringify({
          name: name.trim(),
          method,
          contact: contact.trim(),
          code: country.code,
        })
      )
      navigate('/verify-otp')
    }
  }

  return (
    <AuthLayout>
      <div className="auth-form">
        <div className="auth-form-top">
          <PageTitle
            title="Sign Up"
            subtitle="Help us personalize your experience and keep you updated with important information."
          />

          <Tabs tabs={tabs} active={method} onChange={handleTabChange} />

          <div className="auth-fields">
            <Input
              label="Full Name"
              placeholder="John Doe"
              value={name}
              error={errors.name}
              onChange={(e) => {
                setName(e.target.value)
                setErrors({ ...errors, name: '' })
              }}
            />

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
          </div>
        </div>

        <Button text="Continue" variant="dark" onClick={handleContinue} />
      </div>
    </AuthLayout>
  )
}

export default Signup