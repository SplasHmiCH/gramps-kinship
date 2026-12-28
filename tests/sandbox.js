// Use only with a new throwaway Gramps container.
import { webcrypto } from 'node:crypto'
import { makePerson, read, save, unwrap } from '../model.js'
import assert from 'node:assert/strict'
globalThis.crypto ??= webcrypto
const base = process.env.TEST_URL
if (!base || !base.startsWith('http://172.17.'))
  throw Error('Set TEST_URL to the disposable instance')
const { TEST_USERNAME: username, TEST_PASSWORD: password } = process.env
if (!username || !password)
  throw Error('Set TEST_USERNAME and TEST_PASSWORD for the disposable instance')
let token
async function run(method, path, data) {
  const r = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
    body: JSON.stringify(data),
  })
  if (!r.ok) throw Error(r.status + ' ' + (await r.text()).slice(0, 300))
  return { data: await r.json() }
}
token = (await run('POST', '/api/token/', { username, password })).data.access_token
const api = {
  apiGet: run.bind(null, 'GET'),
  apiPut: run.bind(null, 'PUT'),
  apiPost: run.bind(null, 'POST'),
}
const seed = makePerson({ given: 'Ada', surname: 'Park', gender: 0 })
await unwrap(api.apiPost('/api/objects/', [seed]))
let g = await read(api)
async function add(h, role, given, gender, family = '', existing = '') {
  const id = await save(api, g, h, {
    role,
    given,
    gender,
    surname: 'Park',
    family,
    existing,
  })
  g = await read(api)
  assert(Object.values(g.relatives(h)).flat().includes(id))
  console.log('Verified', role, !!existing)
  return id
}
const h = seed.handle
await add(h, 'Father', 'Dale', 1)
const up = g.links.get(h).up[0].handle
await add(h, 'Mother', 'Jill', 0, up)
await add(h, 'Sibling', 'Sam', 2, up)
const partner = await add(h, 'Partner', 'Blair', 1)
const child = await add(h, 'Child', 'Jo', 0, g.links.get(h).down[0].handle)
const other = makePerson({ given: 'Mina', surname: 'Lee', gender: 0 })
await unwrap(api.apiPost('/api/objects/', [other]))
g = await read(api)
await add(h, 'Child', '', 0, g.links.get(h).down[0].handle, other.handle)
assert.equal(g.relatives(partner).Children.length, 2)
assert.equal(g.relatives(child).Parents.length, 2)
