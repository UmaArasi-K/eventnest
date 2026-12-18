import assert from 'node:assert/strict'
import { afterEach, after, before, describe, it } from 'node:test'
import app from '../app.js'

let server
let url

before(async () => {
  server = app.listen(0) // random free port
  await new Promise((resolve) => server.once('listening', resolve))
  url = `http://localhost:${server.address().port}/api/vendors`
})

after(() => server.close())

const original = { CLIENT_ORIGIN: process.env.CLIENT_ORIGIN, NODE_ENV: process.env.NODE_ENV }

afterEach(() => {
  for (const [key, value] of Object.entries(original)) {
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
})

async function allowOriginHeader(origin) {
  const res = await fetch(url, { headers: { Origin: origin } })
  assert.equal(res.status, 200)
  return res.headers.get('access-control-allow-origin')
}

describe('CORS', () => {
  it('allows an origin listed in CLIENT_ORIGIN (list is trimmed, trailing slashes ignored)', async () => {
    process.env.CLIENT_ORIGIN = ' https://app.example.com/ , https://other.example.com '
    assert.equal(await allowOriginHeader('https://app.example.com'), 'https://app.example.com')
    assert.equal(await allowOriginHeader('https://other.example.com'), 'https://other.example.com')
  })

  it('sends no CORS header for an origin that is not listed', async () => {
    process.env.CLIENT_ORIGIN = 'https://app.example.com'
    assert.equal(await allowOriginHeader('https://evil.example.com'), null)
  })

  it('allows any origin when CLIENT_ORIGIN is unset outside production', async () => {
    delete process.env.CLIENT_ORIGIN
    process.env.NODE_ENV = 'development'
    assert.equal(await allowOriginHeader('https://anything.example.com'), 'https://anything.example.com')
  })

  it('allows no origin when CLIENT_ORIGIN is unset in production', async () => {
    delete process.env.CLIENT_ORIGIN
    process.env.NODE_ENV = 'production'
    assert.equal(await allowOriginHeader('https://anything.example.com'), null)
  })
})
