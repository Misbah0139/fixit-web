import './RoleCard.css'

function RoleCard({ label, title, image, selected, onClick }) {
  return (
    <div
      className={`role-card ${selected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="role-text">
        <span>{label}</span>
        <h3>{title}</h3>
      </div>
      <img src={image} alt={title} />
    </div>
  )
}

export default RoleCard