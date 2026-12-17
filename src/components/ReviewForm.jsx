import { useState } from 'react'
import StarRating from './StarRating'
import TextArea from './TextArea'
import Button from './Button'
import './ReviewForm.css'

export default function ReviewForm({ onSubmit }) {
  const [text, setText] = useState('')
  const [rating, setRating] = useState(0)
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!rating) {
      setError('Please select a rating')
      return
    }
    if (!text.trim()) {
      setError('Please write your review')
      return
    }
    onSubmit({ text: text.trim(), rating })
    setText('')
    setRating(0)
    setError('')
  }

  return (
    <section className="review-form">
      <h3>Write Your Review</h3>
      <TextArea value={text} onChange={(e) => { setText(e.target.value); setError('') }} height={280} />
      <StarRating value={rating} onChange={(n) => { setRating(n); setError('') }} />
      {error && <p className="review-error">{error}</p>}
      <Button text="Submit" variant="dark" onClick={handleSubmit} />
    </section>
  )
}
