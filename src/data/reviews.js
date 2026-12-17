import steve from '../assets/steve.png'

const text = "Allen helped us with a variety of jobs around the house, including installing new light fixtures and assembling some tricky furniture. He's incredibly efficient and detail-oriented."

export const reviews = Array.from({ length: 4 }, (_, i) => ({
  id: i + 1,
  name: 'Steve Taylor',
  photo: steve,
  rating: 4.8,
  time: '12 mins ago',
  text,
}))
