export function hasActiveFilters({ search = '', city = '', category = '' } = {}) {
  return Boolean(search || city || category)
}

// The heading split in three so the search term can be styled on its own:
// `${lead}${term ? ` for "${term}"` : ''}${tail}`
export function getResultsParts(total, search = '', city = '', category = '') {
  if (!hasActiveFilters({ search, city, category })) {
    return { lead: `${total} ${total === 1 ? 'vendor' : 'vendors'}`, term: '', tail: '' }
  }
  let tail = ''
  if (category) tail += ` in ${category}`
  if (city) tail += `${category ? ' based in' : ' in'} ${city}`
  return { lead: `${total} ${total === 1 ? 'result' : 'results'}`, term: search, tail }
}

export function getResultsHeading(total, search = '', city = '', category = '') {
  const { lead, term, tail } = getResultsParts(total, search, city, category)
  return `${lead}${term ? ` for "${term}"` : ''}${tail}`
}
