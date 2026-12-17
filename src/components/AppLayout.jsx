import { useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import NotificationsPanel from './NotificationsPanel'
import { notifications as initialNotifications } from '../data/notifications'
import './AppLayout.css'

export default function AppLayout({ title, onBack, children }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifications] = useState(initialNotifications)

  return (
    <div className="app-page">
      <div className="app-card">
        <Sidebar
          notifOpen={notifOpen}
          onNotifications={() => setNotifOpen(!notifOpen)}
          onNavigate={() => setNotifOpen(false)}
        />
        <main className="app-main">
          <Topbar title={title} onBack={onBack} />
          {children}
        </main>
        {notifOpen && (
          <>
            <div className="app-overlay" onClick={() => setNotifOpen(false)} />
            <NotificationsPanel notifications={notifications} />
          </>
        )}
      </div>
    </div>
  )
}