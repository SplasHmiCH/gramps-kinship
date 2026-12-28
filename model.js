export const name = (p) =>
  [p?.profile?.name_given, p?.profile?.name_surname]
    .filter((x) => x && !/^\.{3}$/.test(x))
    .join(' ') ||
  p?.profile?.name_display ||
  p?.gramps_id ||
  'Unknown'
export const years = (p) => {
  const year = (event) => event?.date?.match(/\b\d{4}\b/)?.[0]
  const b = year(p.profile?.birth),
    d = year(p.profile?.death)
  return b && d ? b + ' – ' + d : b ? 'Born ' + b : d ? 'Died ' + d : ''
}
export const parents = (f) => [f.father_handle, f.mother_handle].filter(Boolean)
export const children = (f) => (f.child_ref_list || []).map((c) => c.ref)
const unique = (arr) => [...new Set(arr)]
export function graph(people, families) {
  const byId = new Map(people.map((p) => [p.handle, p]))
  const links = new Map(people.map((p) => [p.handle, { up: [], down: [] }]))
  for (const f of families) {
    for (const h of children(f)) links.get(h)?.up.push(f)
    for (const h of parents(f)) links.get(h)?.down.push(f)
  }
  const relatives = (h) => {
    const { up, down } = links.get(h)
    const list = (fs, fn) =>
      unique(fs.flatMap(fn)).filter((i) => i !== h && byId.has(i))
    return {
      Parents: list(up, parents),
      Siblings: list(up, children),
      Partners: list(down, parents),
      Children: list(down, children),
    }
  }
  return { people, families, byId, links, relatives }
}

// Shortest route across recorded family edges. Names alone never imply a link.
export function pathBetween(g, start, end) {
  const queue = [start],
    prev = new Map([[start, null]])
  for (let i = 0; i < queue.length; i++) {
    const from = queue[i]
    if (from === end) {
      const route = []
      let h = end
      while (h) {
        route.unshift({ h, role: prev.get(h)?.role || 'Start' })
        h = prev.get(h)?.from
      }
      return route
    }
    for (const [role, ids] of Object.entries(g.relatives(from))) {
      for (const h of ids)
        if (!prev.has(h)) {
          prev.set(h, {
            from,
            role: {
              Parents: 'Parent',
              Children: 'Child',
              Siblings: 'Sibling',
              Partners: 'Partner',
            }[role],
          })
          queue.push(h)
        }
    }
  }
  return []
}
export async function unwrap(result) {
  const r = await result
  if (!r || 'error' in r)
    throw new Error(r?.error?.message || r?.error || 'Gramps did not respond')
  return r.data
}
export async function read(api) {
  const [people, families] = await Promise.all([
    unwrap(
      api.apiGet(
        '/api/people/?profile=self&keys=handle,gramps_id,gender,profile',
      ),
    ),
    unwrap(api.apiGet('/api/families/')),
  ])
  return graph(people, families)
}

export function options(g, h, role) {
  const { up, down } = g.links.get(h)
  if (role === 'Father' || role === 'Mother')
    return up.filter((f) => !f[role.toLowerCase() + '_handle'])
  if (role === 'Sibling') return up
  if (role === 'Partner') return down.filter((f) => parents(f).length === 1)
  return down
}
export function link(g, h, role, fh, target) {
  const f = fh && options(g, h, role).find((x) => x.handle === fh)
  if (fh && !f) throw new Error('This family has changed. Refresh the tree.')
  if (
    !fh &&
    ['Father', 'Mother', 'Sibling'].includes(role) &&
    g.links.get(h).up.length
  )
    throw new Error('Choose an available parent family.')
  const family = f
    ? structuredClone(f)
    : { child_ref_list: [], type: 'Unknown' }
  family._class = 'Family'
  const child = (ref) => family.child_ref_list.push({ _class: 'ChildRef', ref })
  if (!f) {
    if (['Father', 'Mother', 'Sibling'].includes(role)) child(h)
    else
      family[g.byId.get(h).gender === 0 ? 'mother_handle' : 'father_handle'] = h
  }
  if (role === 'Partner')
    family[family.father_handle ? 'mother_handle' : 'father_handle'] = target
  else if (role === 'Father' || role === 'Mother')
    family[role.toLowerCase() + '_handle'] = target
  else child(target)
  const ps = parents(family),
    cs = children(family)
  if (h === target || unique([...ps, ...cs]).length !== ps.length + cs.length)
    throw new Error('That person is already in this family.')
  const rel = g.relatives(h)
  if (Object.values(rel).flat().includes(target))
    throw new Error(
      'These people are already directly related. Review their profiles first.',
    )
  // Check all new parent–child edges, including the other parent.
  const visited = new Set(),
    queue = [...cs]
  while (queue.length) {
    const id = queue.pop()
    if (ps.includes(id))
      throw new Error('A person cannot be their own ancestor.')
    if (visited.has(id)) continue
    visited.add(id)
    queue.push(...(g.links.get(id)?.down || []).flatMap(children))
  }
  return family
}
export const newHandle = () =>
  crypto.randomUUID().replaceAll('-', '').slice(0, 28)
export function makePerson({ given, surname, gender }) {
  return {
    _class: 'Person',
    handle: newHandle(),
    gender: Number(gender),
    primary_name: {
      _class: 'Name',
      first_name: given.trim(),
      surname_list: surname.trim()
        ? [{ _class: 'Surname', surname: surname.trim(), primary: true }]
        : [],
    },
  }
}
export async function save(api, g, h, d) {
  const fresh = await read(api)
  const fh = d.family
  if (!fresh.byId.has(h) || (d.existing && !fresh.byId.has(d.existing)))
    throw new Error('This person is no longer available. Refresh the tree.')
  if (
    fh &&
    JSON.stringify(g.families.find((f) => f.handle === fh)) !==
      JSON.stringify(fresh.families.find((f) => f.handle === fh))
  )
    throw new Error(
      'Someone edited this family. Refresh and review it before saving.',
    )
  const person = d.existing ? null : makePerson(d)
  const id = d.existing || person.handle
  const family = link(fresh, h, d.role, fh, id)
  if (d.role === 'Partner' && d.married) family.type = 'Married'
  if (!fh) {
    await unwrap(
      api.apiPost('/api/objects/', person ? [person, family] : [family]),
    )
  } else {
    if (person)
      await unwrap(api.apiPost('/api/objects/', [person], { dbChanged: false }))
    try {
      // Fetch again after person creation so another editor's updates are preserved.
      const latest = await unwrap(api.apiGet('/api/families/' + fh))
      if (
        latest.change !== family.change ||
        JSON.stringify(parents(latest)) !==
          JSON.stringify(parents(family).filter((x) => x !== id)) ||
        JSON.stringify(children(latest)) !==
          JSON.stringify(children(family).filter((x) => x !== id))
      )
        throw new Error('Family changed. Refresh before linking.')
      const update = {
        ...latest,
        _class: 'Family',
        type: family.type,
        father_handle: family.father_handle,
        mother_handle: family.mother_handle,
        child_ref_list: family.child_ref_list,
      }
      await unwrap(api.apiPut('/api/families/' + fh, update))
    } catch (e) {
      if (person) e.created = id
      throw e
    }
  }
  return id
}
