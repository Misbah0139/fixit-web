import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PageTitle from '../components/PageTitle'
import Button from '../components/Button'
import bellIcon from '../assets/bell.png'
import './AuthForm.css'

function EnableNotifications() {
  const navigate = useNavigate()

  async function handleEnable() {
    if ('Notification' in window) {
      const result = await Notification.requestPermission()
      console.log('notification permission:', result)
    }

    navigate('/login')
  }

  return (
    <AuthLayout>
      <div className="auth-form">
        <div className="auth-form-top">
          <img className="icon-bell" src={bellIcon} alt="" />
          <PageTitle
            title="Enable Notifications"
            subtitle="Never miss a beep. Enable notifications to stay up to date with all new alerts."
            width={270}
          />
        </div>

        <Button
          text="Enable Notifications"
          variant="dark"
          onClick={handleEnable}
        />
      </div>
    </AuthLayout>
  )
}

export default EnableNotifications