import './RangeSlider.css'

export default function RangeSlider({ label, min, max, step = 1, value, onChange, labels }) {
  const [low, high] = value
  const pct = (v) => ((v - min) / (max - min)) * 100

  const setLow = (e) => onChange([Math.min(Number(e.target.value), high), high])
  const setHigh = (e) => onChange([low, Math.max(Number(e.target.value), low)])

  return (
    <div className="range">
      <p className="range-label">{label}</p>
      <div className="range-track">
        <div className="range-fill" style={{ left: `${pct(low)}%`, width: `${pct(high) - pct(low)}%` }} />
        <input type="range" min={min} max={max} step={step} value={low} onChange={setLow} />
        <input type="range" min={min} max={max} step={step} value={high} onChange={setHigh} />
      </div>
      <div className="range-labels">
        {labels.map((l) => <span key={l.value} className={l.value === low || l.value === high ? 'on' : ''}>{l.text}</span>)}
      </div>
    </div>
  )
}