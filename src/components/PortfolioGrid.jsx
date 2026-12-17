import { portfolio } from '../data/portfolio'
import './PortfolioGrid.css'

export default function PortfolioGrid() {
  return (
    <div className="portfolio">
      {portfolio.map((src, i) => (
        <img key={i} src={src} alt={`Work ${i + 1}`} />
      ))}
    </div>
  )
}
