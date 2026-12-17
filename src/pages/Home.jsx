import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../components/AppLayout'
import Icon from '../components/Icon'
import ContractorRow from '../components/ContractorRow'
import FilterModal, { defaultFilters } from '../components/FilterModal'
import { contractors, categories } from '../data/contractors'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState(defaultFilters)

  const activeCategory = filters.category || category
  const shown = contractors.filter((c) => {
    if (activeCategory && c.category !== activeCategory) return false
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false
    if (c.rate && (c.rate < filters.rate[0] || c.rate > filters.rate[1])) return false
    if (c.rating < filters.rating[0] || c.rating > filters.rating[1]) return false
    return true
  })

  function chooseCategory(value) {
    setCategory(value)
    setFilters({ ...filters, category: defaultFilters.category })
    setMenuOpen(false)
  }

  return (
    <AppLayout title="Dashboard">
      <div className="filter-row">
        <div className="cat-wrap">
          <button className="cat-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {activeCategory || 'Category'} <Icon name="chevron-down" size={16} tint="var(--primary)" />
          </button>
          {menuOpen && (
            <ul className="cat-menu">
              <li onClick={() => chooseCategory('')}>All</li>
              {categories.map((c) => (
                <li key={c} onClick={() => chooseCategory(c)}>{c}</li>
              ))}
            </ul>
          )}
        </div>

        <label className="search">
          <input placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
          <Icon name="search" size={22} tint="var(--dark)" />
        </label>

        <button className="icon-btn" onClick={() => setFilterOpen(true)} aria-label="Filters">
          <Icon name="filter" size={22} tint="var(--primary)" />
        </button>
      </div>

      <h2 className="section-title">Contractors Near Me</h2>

      <section className="table">
        <div className="c-grid table-head">
          <span>NAME</span><span>LOCATION</span><span>CATEGORY</span>
          <span>HOURLY RATE</span><span>RATINGS</span><span>STATUS</span>
        </div>
        <div className="table-body">
          {shown.map((c) => (
            <ContractorRow key={c.id} c={c} onClick={() => navigate(`/contractors/${c.id}`)} />
          ))}
          {shown.length === 0 && <p className="empty">No contractor found.</p>}
        </div>
      </section>

      {filterOpen && (
        <FilterModal initial={filters}
          onClose={() => setFilterOpen(false)}
          onApply={(f) => { setFilters(f); setCategory(''); setFilterOpen(false) }} />
      )}
    </AppLayout>
  )
}