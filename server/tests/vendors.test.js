import assert from 'node:assert/strict'
import { after, before, describe, it } from 'node:test'
import app from '../app.js'

let server
let baseUrl

before(async () => {
  server = app.listen(0) // random free port
  await new Promise((resolve) => server.once('listening', resolve))
  baseUrl = `http://localhost:${server.address().port}/api/vendors`
})

after(() => server.close())

async function get(query = '') {
  const res = await fetch(`${baseUrl}${query}`)
  return { status: res.status, body: await res.json() }
}

describe('GET /api/vendors', () => {
  it('returns all 12 vendors with no params', async () => {
    const { status, body } = await get()
    assert.equal(status, 200)
    assert.equal(body.vendors.length, 12)
    assert.equal(body.total, body.vendors.length)
  })

  it('searches names case-insensitively by partial match', async () => {
    const { body } = await get('?search=sPiCe')
    assert.equal(body.total, 1)
    assert.equal(body.vendors[0].name, 'Spice Route Caterers')
  })

  it('filters by city', async () => {
    const { body } = await get('?city=chennai')
    assert.equal(body.total, 3)
    assert.ok(body.vendors.every((v) => v.city === 'Chennai'))
  })

  it('filters by category', async () => {
    const { body } = await get('?category=dj')
    assert.equal(body.total, 2)
    assert.ok(body.vendors.every((v) => v.category === 'DJ'))
  })

  it('combines search and city', async () => {
    const { body } = await get('?search=lens&city=Chennai')
    assert.equal(body.total, 1)
    assert.equal(body.vendors[0].name, 'Lens & Light Studios')
  })

  it('returns an empty result with status 200 when nothing matches', async () => {
    const { status, body } = await get('?search=zzzz')
    assert.equal(status, 200)
    assert.deepEqual(body, { total: 0, vendors: [] })
  })
})
