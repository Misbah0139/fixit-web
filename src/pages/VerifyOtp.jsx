import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PageTitle from '../components/PageTitle'
import OtpInput from '../components/OtpInput'
import Button from '../components/Button'
import './AuthForm.css'

const emptyCode = ['', '', '', '', '']

function getSignupInfo() {
  const saved = localStorage.getItem('signup')
  if (saved) return JSON.parse(saved)
  return { method: 'email', contact: 'johndoe@gmail.com', code: '+1' }
}

function maskContact(info) {
  if (info.method === 'email') {
    const [user, domain] = info.contact.split('@')
    return `${user[0]}*******@${domain}`
  }

  const total = info.contact.replace(/\D/g, '').length
  let seen = 0
  const masked = info.contact.replace(/\d/g, (digit) => {
    seen += 1
    return seen > total - 4 ? digit : '*'
  })
  return `${info.code} ${masked}`
}

function VerifyOtp() {
  const navigate = useNavigate()
  const [info] = useState(getSignupInfo)
  const [code, setCode] = useState(emptyCode)
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(59)

  useEffect(() => {
    if (seconds === 0) return

    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  const timeText = `00:${String(seconds).padStart(2, '0')}`
  const where = info.method === 'email' ? 'email address' : 'phone number'

  function handleChange(next) {
    setCode(next)
    setError('')
  }

  function handleResend() {
    setSeconds(59)
    setCode(emptyCode)
    setError('')
  }

  function handleContinue() {
    if (code.some((digit) => digit === '')) {
      setError('Please enter the 5-digit code')
      return
    }

    navigate('/verification-completed')
  }

  return (
    <AuthLayout>
      <div className="auth-form otp-form">
        <div className="auth-form-top">
          <PageTitle
            title="Verify Your OTP"
            subtitle={`We have sent a verification code on your ${where} ${maskContact(info)}`}
            width={300}
          />
          <OtpInput value={code} onChange={handleChange} error={error} />
        </div>

        <div className="otp-footer">
          <p className="otp-meta">
            Didn't receive code?{' '}
            {seconds > 0 ? (
              <span className="otp-timer">{timeText}</span>
            ) : (
              <button className="otp-resend" onClick={handleResend}>
                Resend
              </button>
            )}
          </p>
          <Button text="Continue" variant="dark" onClick={handleContinue} />
        </div>
      </div>
    </AuthLayout>
  )
}

export default VerifyOtp
