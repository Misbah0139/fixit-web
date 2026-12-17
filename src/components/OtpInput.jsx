import { useRef } from 'react'
import './OtpInput.css'

function OtpInput({ value, onChange, error }) {
  const refs = useRef([])

  function handleChange(e, index) {
    const digit = e.target.value.replace(/\D/g, '').slice(-1)
    const next = [...value]
    next[index] = digit
    onChange(next)

    if (digit && index < value.length - 1) {
      refs.current[index + 1].focus()
    }
  }

  function handleKeyDown(e, index) {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1].focus()
    }
  }

  function handlePaste(e) {
    const pasted = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, value.length)

    if (!pasted) return

    e.preventDefault()
    onChange(value.map((_, i) => pasted[i] || ''))
    refs.current[Math.min(pasted.length, value.length - 1)].focus()
  }

  return (
    <div className="otp-wrap">
      <div className="otp-row">
        {value.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              refs.current[index] = el
            }}
            className={`otp-box ${error ? 'has-error' : ''}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            autoFocus={index === 0}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
          />
        ))}
      </div>
      {error && <p className="otp-error">{error}</p>}
    </div>
  )
}

export default OtpInput
