import './Divider.css'

function Divider({ text }) {
  return (
    <div className="divider">
      <span className="divider-line"></span>
      <p>{text}</p>
      <span className="divider-line"></span>
    </div>
  )
}

export default Divider
