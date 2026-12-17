import workers from '../assets/workers.png'
import services from '../assets/services.png'
import mascot from '../assets/mascot.png'

const slides = [
  {
    image: workers,
    title: (
      <>
        Welcome to <span>Fixit</span>
      </>
    ),
    text: 'The app that connects you with trusted contractors in your local area for all your home repair and improvement needs.',
    textWidth: 300,
  },
  {
    image: services,
    title: 'From Repairs to Renovations',
    text: 'Fixit brings all your home service needs to one easy platform, with vetted professionals ready to help.',
    textWidth: 380,
  },
  {
    image: mascot,
    title: 'With Skilled Contractors just a Tap Away, Your Project Starts Here.',
    text: '',
  },
]

export default slides
