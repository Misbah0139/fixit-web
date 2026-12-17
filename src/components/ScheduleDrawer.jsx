import { useState } from 'react'
import Icon, { Star } from './Icon'
import PhoneInput from './PhoneInput'
import TextArea from './TextArea'
import Button from './Button'
import flagUs from '../assets/flag-us.png'
import { timeSlots, startOfToday, addDays, getWeek } from '../utils/schedule'
import './ScheduleDrawer.css'

export default function ScheduleDrawer({ contractor, onClose, onSubmit }) {
  const today = startOfToday()
  const [weekStart, setWeekStart] = useState(today)
  const [date, setDate] = useState(null)
  const [time, setTime] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [errors, setErrors] = useState({})

  const days = getWeek(weekStart)
  const canGoBack = weekStart > today
  const clear = (key) => setErrors({ ...errors, [key]: '' })

  const validate = () => {
    const e = {}
    if (!date) e.date = 'Please select a date'
    if (!time) e.time = 'Please select a time'
    if (!/^\d{10,15}$/.test(phone.replace(/\D/g, ''))) e.phone = 'Please enter a valid phone number'
    if (!address.trim()) e.address = 'Please enter your address'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      onSubmit({
        contractorId: contractor.id,
        date: date.toDateString(),
        time,
        phone,
        address: address.trim(),
        notes: notes.trim(),
      })
    }
  }

  return (
    <>
      <div className="sd-overlay" onClick={onClose} />
      <aside className="sd">
        <h2>Select Date &amp; Time</h2>

        <div className="sd-contractor">
          <div className="sd-top">
            <img className="sd-photo" src={contractor.photo} alt={contractor.name} />
            <div>
              <p className="sd-name">{contractor.name}</p>
              <p className="sd-loc"><Icon name="pin" size={10} tint="var(--primary)" /> {contractor.location}</p>
            </div>
            <span className="sd-rate"><Star size={12} /> {contractor.rating}</span>
          </div>
          <p className="sd-role">{contractor.role}</p>
        </div>

        <div className="sd-month">
          <button disabled={!canGoBack} onClick={() => setWeekStart(addDays(weekStart, -7))} aria-label="Previous week">
            <Icon name="chevron-left" size={16} tint="var(--dark)" />
          </button>
          <span>{weekStart.toLocaleString('en-US', { month: 'short', year: 'numeric' })}</span>
          <button onClick={() => setWeekStart(addDays(weekStart, 7))} aria-label="Next week">
            <Icon name="chevron-right" size={16} tint="var(--dark)" />
          </button>
        </div>

        <div className="sd-days">
          {days.map((d) => {
            const selected = date && d.toDateString() === date.toDateString()
            return (
              <button key={d.toDateString()} className={selected ? 'sd-day on' : 'sd-day'}
                      onClick={() => { setDate(d); clear('date') }}>
                <span>{d.toLocaleString('en-US', { weekday: 'short' }).toUpperCase()}</span>
                <b>{d.getDate()}</b>
              </button>
            )
          })}
        </div>
        {errors.date && <p className="sd-error">{errors.date}</p>}

        <p className="sd-label">Select Time</p>
        <div className="sd-times">
          {timeSlots.map((t) => (
            <button key={t} className={t === time ? 'sd-time on' : 'sd-time'}
                    onClick={() => { setTime(t); clear('time') }}>{t}</button>
          ))}
        </div>
        {errors.time && <p className="sd-error">{errors.time}</p>}

        <p className="sd-label">Phone Number</p>
        <PhoneInput flag={flagUs} code="+1" value={phone}
                    onChange={(e) => { setPhone(e.target.value); clear('phone') }} error={errors.phone} />

        <TextArea label="Address" value={address} error={errors.address}
                  onChange={(e) => { setAddress(e.target.value); clear('address') }} />
        <TextArea label="Additional Notes" optional value={notes} onChange={(e) => setNotes(e.target.value)} />

        <div className="sd-submit">
          <Button text="Schedule Appointment" variant="dark" onClick={handleSubmit} />
        </div>
      </aside>
    </>
  )
}
