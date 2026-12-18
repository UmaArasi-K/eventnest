import { useMemo, useState } from 'react'
import Banner from '../../components/Banner/Banner.jsx'
import Header from '../../components/Header/Header.jsx'
import TopVendors from '../../components/TopVendors/TopVendors.jsx'
import VendorGrid from '../../components/VendorGrid/VendorGrid.jsx'
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton.jsx'
import { useDebounce } from '../../hooks/useDebounce.js'
import { useVendors } from '../../hooks/useVendors.js'
import { getResultsParts, hasActiveFilters } from '../../utils/filters.js'
import './Home.css'

export default function Home() {
  const [searchText, setSearchText] = useState('')
  const [city, setCity] = useState('')
  const [category, setCategory] = useState('')
  const search = useDebounce(searchText.trim())

  const filters = { search, city, category }
  const filtered = useVendors(filters)
  // Unfiltered list: feeds the city dropdown and the top vendors strip.
  const all = useVendors()

  const filtersActive = hasActiveFilters(filters)
  const cities = useMemo(
    () => [...new Set(all.vendors.map((v) => v.city))].sort(),
    [all.vendors],
  )
  const categories = useMemo(
    () => [...new Set(all.vendors.map((v) => v.category))].sort(),
    [all.vendors],
  )
  const topVendors = useMemo(() => all.vendors.filter((v) => v.isTop), [all.vendors])

  function clearFilters() {
    setSearchText('')
    setCity('')
    setCategory('')
  }

  return (
    <>
      <Header search={searchText} onSearchChange={setSearchText} />
      <Banner
        cities={cities}
        categories={categories}
        city={city}
        category={category}
        onCityChange={setCity}
        onCategoryChange={setCategory}
      />
      <main className="home container">
        {!filtersActive && <TopVendors vendors={topVendors} onSelect={setSearchText} />}
        <VendorGrid
          {...filtered}
          parts={getResultsParts(filtered.total, search, city, category)}
          filtersActive={filtersActive}
          onClear={clearFilters}
        />
      </main>
      <WhatsAppButton />
    </>
  )
}
