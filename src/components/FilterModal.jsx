import { useState } from 'react'
import Icon from './Icon'
import RangeSlider from './RangeSlider'
import Button from './Button'
import { categories } from '../data/contractors'
import './FilterModal.css'

export const defaultFilters = { category: '', rate: [0, 100], rating: [1, 5], range: [0, 100] }

export default function FilterModal({ initial, onApply, onClose }) {
  const [f, setF] = useState(initial)
  const [open, setOpen] = useState(false) 
  const set = (key) => (val) => setF({ ...f, [key]: val })

  return (
    <div className="modal-back" onClick={onClose}>
      {}
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="close" size={18} tint="var(--dark)" /></button>

        <div className="modal-head">
          <h2>Filters</h2>
          <button className="reset" onClick={() => setF(defaultFilters)}>Reset</button>
        </div>
        <p className="modal-sub">Please select your filter for contractors.</p>

        <div className="select" onClick={() => setOpen(!open)}>
          <div>
            <p className="select-label">Category</p>
            <p>{f.category || 'All'}</p>
          </div>
          <Icon name="chevron-down" size={16} tint="var(--dark)" />
        </div>
        {open && (
          <ul className="select-list">
            {categories.map((c) => (
              <li key={c} className={c === f.category ? 'sel' : ''}
                  onClick={() => { setF({ ...f, category: c }); setOpen(false) }}>{c}</li>
            ))}
          </ul>
        )}

        <RangeSlider label="Hourly Rate" min={0} max={100} step={5} value={f.rate} onChange={set('rate')}
          labels={[{ value: 0, text: '$0' }, { value: 10, text: '$10' }, { value: 20, text: '$20' }, { value: 40, text: '$40' }, { value: 60, text: '$60' }, { value: 80, text: '$80' }, { value: 100, text: 'MAX' }]} />
        <RangeSlider label="Ratings" min={1} max={5} step={1} value={f.rating} onChange={set('rating')}
          labels={[1, 2, 3, 4, 5].map((n) => ({ value: n, text: `${n} ★` }))} />
        <RangeSlider label="Location Range" min={0} max={100} step={5} value={f.range} onChange={set('range')}
          labels={[{ value: 0, text: '0m' }, { value: 20, text: '20m' }, { value: 40, text: '40m' }, { value: 60, text: '60m' }, { value: 80, text: '80m' }, { value: 100, text: 'MAX' }]} />

        <Button text="Apply Filter" variant="dark" onClick={() => onApply(f)} />
      </div>
    </div>
  )
}
