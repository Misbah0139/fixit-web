import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'
import SupportModal from './SupportModal'
import './Topbar.css'

export default function Topbar({ title, onBack }) {
  const navigate = useNavigate()
  const [support, setSupport] = useState(false)

  return (
    <header className="topbar">
      <div className="topbar-left">
        {onBack && (
          <button className="icon-btn light" onClick={onBack} aria-label="Back">
            <Icon name="chevron-left" size={22} tint="var(--dark)" />
          </button>
        )}
        <h1>{title}</h1>
        {!onBack && (
          <>
            <span className="topbar-divider" />
            <button className="new-job" onClick={() => navigate('/new-job')}>
              <Icon name="plus" size={18} tint="var(--white)" /> New Job
            </button>
          </>
        )}
      </div>

      <div className="topbar-right">
        <button className="icon-btn" aria-label="Help" onClick={() => setSupport(true)}><Icon name="help" size={22} tint="var(--dark)" /></button>
        <button className="icon-btn" aria-label="Notes" onClick={() => navigate('/terms')}><Icon name="notes" size={22} tint="var(--dark)" /></button>
        <button className="icon-btn" aria-label="Safety" onClick={() => navigate('/privacy')}><Icon name="shield" size={22} tint="var(--dark)" /></button>
        <div className="location">
          <span className="icon-btn"><Icon name="pin" size={22} tint="var(--primary)" /></span>
          <div>
            <p className="small">YOUR LOCATION</p>
            <p className="city">Washington DC , USA</p>
          </div>
        </div>
      </div>
      {support && <SupportModal onClose={() => setSupport(false)} />}
    </header>
  )
}
