import './Input.css'

function Input({ label, type = 'text', value, onChange, placeholder, error }) {
  return (
    <div className="input-wrap">
      <label className={`input-box ${error ? 'has-error' : ''}`}>
        <span>{label}</span>
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      </label>
      {error && (
        <p className="input-error">
          <span className="error-icon">!</span>
          {error}
        </p>
      )}
    </div>
  )
}

export default Input