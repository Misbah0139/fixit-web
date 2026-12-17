import './ProfileTabs.css'

export default function ProfileTabs({ tabs, active, onChange }) {
  return (
    <div className="ptabs">
      {tabs.map((t) => (
        <button key={t} className={t === active ? 'ptab on' : 'ptab'} onClick={() => onChange(t)}>
          {t}
        </button>
      ))}
    </div>
  )
}
