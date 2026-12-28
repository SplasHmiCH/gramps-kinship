import { test } from 'node:test'
import assert from 'node:assert/strict'
import { graph, link, options, save, pathBetween } from '../model.js'
import { layout, W } from '../layout.js'
const people = 'abcdefghij'.split('').map((handle) => ({ handle }))
const family = (father_handle, mother_handle, ...kids) => ({
  handle: father_handle + mother_handle,
  father_handle,
  mother_handle,
  child_ref_list: kids.map((ref) => ({ ref })),
  type: 'Unknown',
})
const families = [
  family('a', 'b', 'c', 'd'),
  family('c', 'e', 'f'),
  family('c', 'g', 'h'),
  family('d', 'i', 'j'),
]
const g = graph(people, families)
test('partners and half siblings stay in their own families', () => {
  assert.deepEqual(g.relatives('c').Partners, ['e', 'g'])
  assert.deepEqual(g.relatives('f').Siblings, [])
  assert.equal(options(g, 'c', 'Child').length, 2)
  const data = link(g, 'c', 'Child', 'cg', 'k')
  assert.deepEqual(
    data.child_ref_list.map((x) => x.ref),
    ['h', 'k'],
  )
  assert.equal(families[2].child_ref_list.length, 1)
})
test('cousin path follows records', () => {
  assert.deepEqual(
    pathBetween(g, 'f', 'j').map((s) => s.role),
    ['Start', 'Parent', 'Sibling', 'Child'],
  )
})
test('no replacement, self, duplicate or ancestor cycle', () => {
  for (const args of [
    ['c', 'Father', 'ab', 'x'],
    ['c', 'Sibling', 'ab', 'c'],
    ['c', 'Child', 'cg', 'h'],
    ['a', 'Father', '', 'f'],
  ])
    assert.throws(() => link(g, ...args))
})
test('people on the same row have unique positions', () => {
  for (const { handle } of people)
    for (const mode of ['Family', 'Ancestors', 'Descendants']) {
      const { nodes } = layout(g, handle, mode, 5)
      assert.equal(new Set(nodes.map((n) => n.h)).size, nodes.length)
      for (const a of nodes)
        for (const b of nodes)
          if (a !== b && a.y === b.y) assert(Math.abs(a.x - b.x) >= W)
    }
})
test('do not save to a family that changed since opening', async () => {
  const api = {
    apiGet: async (url) => ({
      data: url.includes('people')
        ? people
        : families.map((f) => ({ ...f, change: 123 })),
    }),
  }
  await assert.rejects(
    save(api, g, 'a', { family: 'ab', role: 'Child', existing: 'g' }),
    /edited this family/,
  )
})
