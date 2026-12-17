import Icon from './Icon'
import Button from './Button'
import confirmed from '../assets/confirmed.png'
import './ConfirmModal.css'

export default function ConfirmModal({ onClose }) {
  return (
    <div className="confirm-back" onClick={onClose}>
      <div className="confirm" onClick={(e) => e.stopPropagation()}>
        <button className="confirm-close" onClick={onClose} aria-label="Close">
          <Icon name="close" size={16} tint="var(--dark)" />
        </button>
        <img src={confirmed} alt="" />
        <h2>Appointment Confirmed</h2>
        <p>Thank you, your appointment is confirmed.</p>
        <Button text="Alright" variant="dark" onClick={onClose} />
      </div>
    </div>
  )
}
