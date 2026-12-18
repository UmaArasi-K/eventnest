import { useMemo, useState } from 'react'
import Banner from '../../components/Banner/Banner.jsx'
import Header from '../../components/Header/Header.jsx'
import TopVendors from '../../components/TopVendors/TopVendors.jsx'
import VendorGrid from '../../components/VendorGrid/VendorGrid.jsx'
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton.jsx'
import { useVendors } from '../../hooks/useVendors.js'
import './Home.css'

export default function Home() {
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('')

  const filtered = useVendors({ search, city })
  const all = useVendors()

  const cities = useMemo(
    () => [...new Set(all.vendors.map((v) => v.city))].sort(),
    [all.vendors],
  )
  const topVendors = useMemo(() => all.vendors.filter((v) => v.isTop), [all.vendors])

  return (
    <>
      <Header onSearch={setSearch} />
      <Banner cities={cities} city={city} onCityChange={setCity} />
      <main className="home container">
        <TopVendors vendors={topVendors} />
        <VendorGrid {...filtered} />
      </main>
      <WhatsAppButton />
    </>
  )
}
