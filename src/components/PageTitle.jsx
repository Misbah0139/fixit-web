import './PageTitle.css'

function PageTitle({ title, subtitle, width }) {
  return (
    <div className="page-title">
      <h1>{title}</h1>
      <p style={{ maxWidth: width }}>{subtitle}</p>
    </div>
  )
}

export default PageTitle