import Input from './Input'
import './PhoneInput.css'

function PhoneInput({ flag, code, value, onChange, error }) {
  return (
    <div className="phone-row">
      <div className="country-box">
        <img src={flag} alt="" />
        <span>{code}</span>
      </div>
      <Input
        label="Enter phone number"
        type="tel"
        placeholder="(302) 555-0107"
        value={value}
        onChange={onChange}
        error={error}
      />
    </div>
  )
}

export default PhoneInput
