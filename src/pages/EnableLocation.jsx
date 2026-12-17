import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PageTitle from '../components/PageTitle'
import Button from '../components/Button'
import locationIcon from '../assets/location.png'
import './AuthForm.css'

function EnableLocation() {
  const navigate = useNavigate()

  function goNext() {
    navigate('/enable-notifications')
  }

  function handleEnable() {
    if (!navigator.geolocation) {
      goNext()
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        localStorage.setItem(
          'location',
          JSON.stringify({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        )
        goNext()
      },
      goNext
    )
  }

  return (
    <AuthLayout>
      <div className="auth-form">
        <div className="auth-form-top">
          <img className="icon-location" src={locationIcon} alt="" />
          <PageTitle
            title="Enable Location Access"
            subtitle="Allow location access to enhance your experience by finding checkpoints and navigating with ease."
            width={290}
          />
        </div>

        <Button text="Enable Location" variant="dark" onClick={handleEnable} />
      </div>
    </AuthLayout>
  )
}

export default EnableLocation
