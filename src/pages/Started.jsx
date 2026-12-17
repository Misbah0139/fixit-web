import { useNavigate, Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Button from '../components/Button'
import Divider from '../components/Divider'
import SocialButton from '../components/SocialButton'
import appleIcon from '../assets/apple.svg'
import googleIcon from '../assets/google.svg'
import facebookIcon from '../assets/facebook.svg'
import './Started.css'

function Started() {
  const navigate = useNavigate()

  return (
    <AuthLayout slider>
      <div className="started">
        <div className="started-head">
          <h1>
            Welcome to <span>Fixit</span>
          </h1>
          <p>
            Sign up with your phone number or connect with social media for
            a fast and easy start.
          </p>
        </div>

        <Button
          text="Sign Up"
          variant="dark"
          onClick={() => navigate('/signup')}
        />

        <div className="started-social">
          <Divider text="or continue with" />
          <div className="social-row">
            <SocialButton icon={appleIcon} name="Apple" />
            <SocialButton icon={googleIcon} name="Google" />
            <SocialButton icon={facebookIcon} name="Facebook" />
          </div>
        </div>

        <p className="started-login">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </AuthLayout>
  )
}

export default Started