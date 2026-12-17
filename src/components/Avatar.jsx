import './Avatar.css'

const files = import.meta.glob('../assets/avatars/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const avatars = {}

Object.keys(files).forEach((path) => {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '')
  avatars[name] = files[path]
})

function Avatar({ name, avatar, photo, size = 50 }) {
  const src = photo || avatars[avatar]
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')

  return (
    <span className="chat-avatar" style={{ width: size, height: size }}>
      {src ? <img src={src} alt={name} /> : <span className="chat-initials">{initials}</span>}
    </span>
  )
}

export default Avatar
