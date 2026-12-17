import bell from '../assets/bell.png'
import './NotificationsPanel.css'

export default function NotificationsPanel({ notifications }) {
  return (
    <section className="notif-panel">
      <h2>Notifications</h2>
      {notifications.length === 0 ? (
        <div className="notif-empty">
          <img src={bell} alt="" />
          <p className="title">No Notifications Yet</p>
          <p className="text">Your In-App notifications will show up here.</p>
        </div>
      ) : (
        <ul className="notif-list">
          {notifications.map((n) => (
            <li key={n.id} className="notif-item">
              <span className="notif-icon"><img src={n.icon} alt="" /></span>
              <div className="notif-body">
                <p className="title">{n.title}</p>
                <p className="text">{n.text}</p>
              </div>
              <span className="notif-time">{n.time}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
