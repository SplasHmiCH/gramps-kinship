import { parents, children } from './model.js'
export const W = 208,
  H = 84
const step = 254,
  row = 166
// Keep a generation ordered while centering each family on its children.
export function layout(g, root, mode, depth) {
  const nodes = [],
    edges = [],
    couples = [],
    seen = new Map()
  function add(h, y, role) {
    if (!g.byId.has(h) || seen.has(h)) return null
    const n = { h, x: 0, y: y * row, role }
    seen.set(h, n)
    nodes.push(n)
    return n
  }
  function group(list, y, role) {
    return list.map((h) => add(h, y, role)).filter(Boolean)
  }
  function spread(list, center = 0) {
    list.forEach((n, i) => (n.x = center + (i - (list.length - 1) / 2) * step))
  }
  const focus = add(root, 0, 'Focus')
  const relatives = g.relatives(root)
  const siblings =
    mode === 'Family' ? group(relatives.Siblings, 0, 'Sibling') : []
  const partners =
    mode === 'Ancestors' ? [] : group(relatives.Partners, 0, 'Partner')
  const mid = Math.ceil(siblings.length / 2)
  const leftPartner = partners.length > 1 ? [partners[1]] : []
  spread([
    ...siblings.slice(0, mid),
    ...leftPartner,
    focus,
    ...partners.filter((_, i) => i !== 1),
    ...siblings.slice(mid),
  ])
  const families = []
  function connect(f) {
    const p = parents(f)
      .map((h) => seen.get(h))
      .filter(Boolean)
    const c = children(f)
      .map((h) => seen.get(h))
      .filter(Boolean)
    if (!p.length && c.length > 1) {
      // A sibling family is valid in Gramps even if both parents are unknown.
      const y = c[0].y - H / 2
      for (const n of c) edges.push(`M${n.x} ${y} v-23 H${c[0].x}`)
    }
    if ((p.length && c.length) || p.length === 2) families.push({ p, c, f })
  }
  if (mode !== 'Descendants') {
    let prev = [focus]
    for (let i = 1; i <= depth; i++) {
      const groups = []
      for (const n of prev) {
        for (const f of g.links.get(n.h).up) {
          const ps = group(
            parents(f),
            -i,
            ['', 'Parent', 'Grandparent', 'Great-grandparent'][i] || 'Ancestor',
          )
          if (ps.length) groups.push({ list: ps, x: n.x })
          connect(f)
        }
      }
      prev = groups.flatMap((x) => x.list)
      if (i === 1 && prev.length)
        spread(
          prev,
          focus.x +
            (siblings.reduce((sum, n) => sum + n.x, 0) -
              siblings.length * focus.x) /
              (siblings.length + 1),
        )
      else {
        // Allocate equal space to each generation, then align the generations below.
        spread(prev, groups.reduce((s, v) => s + v.x, 0) / (groups.length || 1))
        for (let j = i - 1; j >= 1; j--) {
          const line = nodes.filter((n) => n.y === -j * row)
          const target = line.map((n) => {
            const ps = g
              .relatives(n.h)
              .Parents.map((h) => seen.get(h))
              .filter((p) => p && p.y === n.y - row)
            return ps.length ? ps.reduce((s, p) => s + p.x, 0) / ps.length : n.x
          })
          for (let k = 1; k < target.length; k++)
            target[k] = Math.max(target[k], target[k - 1] + step)
          line.forEach((n, k) => (n.x = target[k]))
        }
      }
    }
  }
  if (mode !== 'Ancestors') {
    let prev = [focus]
    for (let i = 1; i <= depth; i++) {
      const groups = []
      for (const n of prev) {
        for (const f of g.links.get(n.h).down) {
          const ps = parents(f)
            .map((h) => seen.get(h))
            .filter(Boolean)
          const kids = group(
            children(f),
            i,
            ['', 'Child', 'Grandchild', 'Great-grandchild'][i] || 'Descendant',
          )
          if (kids.length)
            groups.push({
              kids,
              x: ps.reduce((s, p) => s + p.x, 0) / ps.length,
            })
          connect(f)
        }
      }
      prev = groups.flatMap((x) => x.kids)
      spread(prev, groups.reduce((s, v) => s + v.x, 0) / (groups.length || 1))
    }
  }
  for (const { p, c, f } of families) {
    const a = p[0],
      b = p[1]
    const adjacent =
      b &&
      a.y === b.y &&
      !nodes.some(
        (n) =>
          n.y === a.y && n.x > Math.min(a.x, b.x) && n.x < Math.max(a.x, b.x),
      )
    const x = b ? (a.x + b.x) / 2 : a.x
    const y = adjacent ? a.y : a.y + H / 2 + (b ? 14 : 0)
    if (b && b.y === a.y) {
      edges.push('M' + a.x + ' ' + a.y + ' V' + y + ' H' + b.x + ' V' + a.y)
      if (adjacent) couples.push({ x, y, married: f.type === 'Married' })
    }
    for (const child of c) {
      if (child.y !== a.y + row) continue
      const end = child.y - H / 2,
        center = a.y + row / 2,
        dir = Math.sign(child.x - x),
        r = Math.min(11, Math.abs(x - child.x) / 2)
      edges.push(
        `M${x} ${y} V${center - r} q0 ${r} ${dir * r} ${r} H${child.x - dir * r} q${dir * r} 0 ${dir * r} ${r} V${end}`,
      )
    }
  }
  const xs = nodes.map((n) => n.x),
    ys = nodes.map((n) => n.y)
  return {
    nodes,
    edges,
    couples,
    left: Math.min(...xs) - W / 2,
    right: Math.max(...xs) + W / 2,
    top: Math.min(...ys) - H / 2,
    bottom: Math.max(...ys) + H / 2,
  }
}
