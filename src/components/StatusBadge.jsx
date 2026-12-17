import './StatusBadge.css'

export default function StatusBadge({ online }) {
  return <span className={`status ${online ? 'on' : 'off'}`}>{online ? 'Online' : 'Offline'}</span>
}
