import './SocialButton.css'

function SocialButton({ icon, name, onClick }) {
  return (
    <button className="social-btn" onClick={onClick} aria-label={name}>
      <img src={icon} alt={name} />
    </button>
  )
}

export default SocialButton
