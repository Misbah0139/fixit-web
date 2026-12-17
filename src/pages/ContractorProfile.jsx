import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import Icon, { Star, Verified } from '../components/Icon'
import ProfileTabs from '../components/ProfileTabs'
import PortfolioGrid from '../components/PortfolioGrid'
import ReviewCard from '../components/ReviewCard'
import ReviewForm from '../components/ReviewForm'
import ScheduleDrawer from '../components/ScheduleDrawer'
import ConfirmModal from '../components/ConfirmModal'
import alexa from '../assets/alexa.png'
import { contractors } from '../data/contractors'
import { reviews as initialReviews } from '../data/reviews'
import './ContractorProfile.css'

export default function ContractorProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState('About')
  const [reviews, setReviews] = useState(initialReviews)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const c = contractors.find((x) => x.id === Number(id))

  if (!c) {
    return (
      <AppLayout title="Contractor profile" onBack={() => navigate('/home')}>
        <p>Contractor nahi mila.</p>
      </AppLayout>
    )
  }

  const addReview = ({ text, rating }) => {
    setReviews([{ id: Date.now(), name: 'Alexa Taylor', photo: alexa, rating, time: 'Just now', text }, ...reviews])
  }

  const saveAppointment = (details) => {
    const saved = JSON.parse(localStorage.getItem('appointments') || '[]')
    localStorage.setItem('appointments', JSON.stringify([...saved, details]))
    setScheduleOpen(false)
    setConfirmOpen(true)
  }

  return (
    <AppLayout title="Contractor profile" onBack={() => navigate('/home')}>
      <section className="p-head">
        <div className="p-photo">
          <img src={c.photo} alt={c.name} />
          <span className={`p-dot ${c.online ? 'on' : ''}`} />
        </div>

        <div className="p-id">
          <p className="p-name">{c.name} <Verified size={16} /></p>
          <div className="p-badges">
            <span className="p-rate"><Star size={14} /> {c.rating}</span>
            <span className="p-role">{c.role}</span>
          </div>
        </div>

        <div className="p-box"><p>Experience</p><b>{c.years}+ years</b></div>
        <div className="p-box"><p>Location</p><b>{c.location}</b></div>

        <div className="p-actions">
          <button className="btn-outline"><Icon name="message" size={18} tint="var(--primary)" /> Message</button>
          <button className="btn-fill" onClick={() => setScheduleOpen(true)}>
            <Icon name="calendar" size={18} tint="var(--white)" /> Schedule Appointment
          </button>
        </div>
      </section>

      <ProfileTabs tabs={['About', 'Portfolio', 'Reviews']} active={tab} onChange={setTab} />

      {tab === 'About' && (
        <div className="p-body">
          <div className="p-about">{c.about}</div>
          <div className="p-avail">
            <h3>AVAILABILITY</h3>
            {c.availability.map((a) => (
              <div className="avail-row" key={a.day}><span>{a.day}</span><b>{a.time}</b></div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Portfolio' && <PortfolioGrid />}

      {tab === 'Reviews' && (
        <div className="reviews">
          <div className="reviews-list">
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
          <ReviewForm onSubmit={addReview} />
        </div>
      )}

      {scheduleOpen && (
        <ScheduleDrawer contractor={c} onClose={() => setScheduleOpen(false)} onSubmit={saveAppointment} />
      )}
      {confirmOpen && <ConfirmModal onClose={() => setConfirmOpen(false)} />}
    </AppLayout>
  )
}
