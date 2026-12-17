import { Star } from './Icon'
import './StarRating.css'

export default function StarRating({ value, onChange }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" onClick={() => onChange(n)} aria-label={`${n} star`}>
          <Star size={30} color={n <= value ? '#EE7034' : '#ECE8DF'} />
        </button>
      ))}
    </div>
  )
}
