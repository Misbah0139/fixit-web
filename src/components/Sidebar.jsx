import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'
import alexa from '../assets/alexa.png'
import Icon, { hasIcon } from './Icon'
import ProfileMenu from './ProfileMenu'
import './Sidebar.css'

const items = [
  { label: 'Dashboard', icon: 'dashboard', to: '/home' },
  { label: 'Notifications', icon: 'notifications', panel: true },
  { label: 'Chats', icon: 'chats', to: '/chats' },
  { label: 'Jobs', icon: 'jobs', to: '/jobs' },
  { label: 'Appointments', icon: 'calendar', to: '/appointments' },
  { label: 'Settings', icon: 'settings', to: '/settings' },
]

const iconFor = (icon, active) => (active && hasIcon(`${icon}-active`) ? `${icon}-active` : icon)

export default function Sidebar({ notifOpen, onNotifications, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <aside className="sidebar">
      <img className="sidebar-logo" src={logo} alt="Fixit" />

      <nav className="sidebar-nav">
        {items.map((item) =>
          item.panel ? (
            <button key={item.label} className={`sidebar-item ${notifOpen ? 'active' : ''}`} onClick={onNotifications}>
              <span className="sidebar-icon"><Icon name={iconFor(item.icon, notifOpen)} size={22} tint /></span>
              <span>{item.label}</span>
            </button>
          ) : (
            <NavLink key={item.label} to={item.to} onClick={onNavigate}
                     className={({ isActive }) => `sidebar-item ${isActive && !notifOpen ? 'active' : ''}`}>
              {({ isActive }) => (
                <>
                  <span className="sidebar-icon">
                    <Icon name={iconFor(item.icon, isActive && !notifOpen)} size={22} tint />
                  </span>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          )
        )}
      </nav>

      {menuOpen && <ProfileMenu />}

      <div className="sidebar-profile">
        <img className="sidebar-photo" src={alexa} alt="Alexa Taylor" />
        <div>
          <p className="sidebar-name">Alexa Taylor</p>
          <p className="sidebar-role">Event Manager</p>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Profile menu"
          style={{ marginLeft: 'auto', padding: 8, border: 0, background: 'none', cursor: 'pointer' }}
        >
          <Icon name="more" size={16} tint="var(--gray)" />
        </button>
      </div>
    </aside>
  )
}
