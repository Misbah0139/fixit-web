import { Star } from './Icon'
import './ReviewCard.css'

export default function ReviewCard({ review }) {
  return (
    <article className="review">
      <div className="review-top">
        <img className="review-photo" src={review.photo} alt={review.name} />
        <div>
          <p className="review-name">{review.name}</p>
          <p className="review-rate"><Star size={12} /> {review.rating.toFixed(1)}</p>
        </div>
        <span className="review-time">{review.time}</span>
      </div>
      <p className="review-text">{review.text}</p>
    </article>
  )
}
