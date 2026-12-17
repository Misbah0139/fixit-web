const files = import.meta.glob('../assets/icons/*.svg', { eager: true, query: '?url', import: 'default' })

const icons = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.svg', ''), url])
)

export const hasIcon = (name) => Boolean(icons[name])

export default function Icon({ name, size = 20, tint }) {
  const src = icons[name]

  if (!tint) {
    return <img src={src} width={size} height={size} alt="" />
  }

  const mask = `url("${src}")`
  return (
    <span
      style={{
        display: 'inline-block',
        flexShrink: 0,
        width: size,
        height: size,
        backgroundColor: tint === true ? 'currentColor' : tint,
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  )
}

export function Star({ size = 14, color = '#EE7034' }) {
  return <Icon name="star" size={size} tint={color} />
}

export function Verified({ size = 14 }) {
  return <Icon name="verified" size={size} />
}
