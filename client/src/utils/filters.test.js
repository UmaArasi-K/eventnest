import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { getResultsHeading, hasActiveFilters } from './filters.js'

describe('hasActiveFilters', () => {
  it('is false when nothing is set', () => {
    assert.equal(hasActiveFilters({}), false)
    assert.equal(hasActiveFilters({ search: '', city: '', category: '' }), false)
    assert.equal(hasActiveFilters(), false)
  })

  it('is true when any filter is set', () => {
    assert.equal(hasActiveFilters({ search: 'a' }), true)
    assert.equal(hasActiveFilters({ city: 'Chennai' }), true)
    assert.equal(hasActiveFilters({ category: 'DJ' }), true)
  })
})

describe('getResultsHeading', () => {
  it('counts vendors when no filter is active', () => {
    assert.equal(getResultsHeading(12), '12 vendors')
    assert.equal(getResultsHeading(1), '1 vendor')
  })

  it('includes search and city', () => {
    assert.equal(getResultsHeading(2, 'Spice', 'Chennai'), '2 results for "Spice" in Chennai')
  })

  it('handles a single result and zero', () => {
    assert.equal(getResultsHeading(1, 'Spice'), '1 result for "Spice"')
    assert.equal(getResultsHeading(0, 'zzz'), '0 results for "zzz"')
  })

  it('includes category with and without city', () => {
    assert.equal(getResultsHeading(2, '', '', 'DJ'), '2 results in DJ')
    assert.equal(getResultsHeading(1, '', 'Kochi', 'Makeup'), '1 result in Makeup based in Kochi')
  })
})
