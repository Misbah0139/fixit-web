import './TextArea.css'

export default function TextArea({ label, optional, value, onChange, placeholder = 'Type here...', error, height }) {
  return (
    <label className="ta">
      {label && (
        <span className="ta-label">
          {label} {optional && <em>(Optional)</em>}
        </span>
      )}
      <textarea
        className={error ? 'ta-box ta-err' : 'ta-box'}
        style={height ? { height } : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <span className="ta-error">{error}</span>}
    </label>
  )
}