import { readFileSync } from 'node:fs'

const vendors = JSON.parse(
  readFileSync(new URL('../data/vendors.json', import.meta.url), 'utf-8'),
)

const matches = (value, query) =>
  !query || value.toLowerCase() === query.toLowerCase()

export function findVendors({ search = '', city = '', category = '' }) {
  const term = search.trim().toLowerCase()
  return vendors.filter(
    (v) =>
      (!term || v.name.toLowerCase().includes(term)) &&
      matches(v.city, city.trim()) &&
      matches(v.category, category.trim()),
  )
}
