import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './AuthLayout.css'
import logo from '../assets/logo.png'
import slides from '../data/slides'

function AuthLayout({ children, slider = false }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!slider) return

    const timer = setTimeout(() => {
      setCurrent((current + 1) % slides.length)
    }, 4000)

    return () => clearTimeout(timer)
  }, [slider, current])

  const slide = slides[current]

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-left">
          <img className="auth-logo" src={logo} alt="Fixit" />

          <div className="auth-slide" key={current}>
            <div className="auth-slide-image">
              <img src={slide.image} alt="" />
            </div>

            <div className="auth-welcome">
              <h2>{slide.title}</h2>
              {slide.text && (
                <p style={{ maxWidth: slide.textWidth }}>{slide.text}</p>
              )}
            </div>
          </div>

          <div className="auth-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === current ? 'active' : ''}`}
                disabled={!slider}
                onClick={() => setCurrent(index)}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-header">
            <button className="help-btn">Help ▾</button>
          </div>

          <div className="auth-content">{children}</div>

          <div className="auth-footer">
            <span>© 2024 All Right Reserved</span>
            <div className="auth-links">
              <Link to="/terms" state={{ auth: true }}>User Agreements</Link>
              <Link to="/privacy" state={{ auth: true }}>Privacy Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout