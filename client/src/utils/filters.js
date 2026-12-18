export function hasActiveFilters({ search = '', city = '', category = '' } = {}) {
  return Boolean(search || city || category)
}

export function getResultsHeading(total, search = '', city = '', category = '') {
  if (!hasActiveFilters({ search, city, category })) {
    return `${total} ${total === 1 ? 'vendor' : 'vendors'}`
  }
  let heading = `${total} ${total === 1 ? 'result' : 'results'}`
  if (search) heading += ` for "${search}"`
  if (category) heading += ` in ${category}`
  if (city) heading += `${category ? ' based in' : ' in'} ${city}`
  return heading
}
