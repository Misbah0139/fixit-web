import { Star, Verified } from './Icon'
import StatusBadge from './StatusBadge'
import './ContractorRow.css'


export default function ContractorRow({ c, onClick }) {
  return (
    <div className="c-row" onClick={onClick}>
      <div className="c-name">
        <img className="c-photo" src={c.photo} alt={c.name} />
        <span>{c.name}</span>
        {c.verified && <Verified />}
      </div>
      <span>{c.location}</span>
      <div className="c-tags">
        {c.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
        <span className="chip round">+{c.extra}</span>
      </div>
      <span>{c.rate ? `$${c.rate}/HR` : 'N/A'}</span>
      <span className="c-rating"><Star /> {c.rating}</span>
      <StatusBadge online={c.online} />
    </div>
  )
}
