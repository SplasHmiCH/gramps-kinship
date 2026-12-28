import { LitElement, html, svg, css, unsafeCSS, nothing } from 'lit'
import { repeat } from 'lit/directives/repeat.js'
import {
  createElement,
  Search,
  Plus,
  Minus,
  Maximize,
  Minimize,
  Scan,
  House,
  ArrowLeft,
  PanelRight,
  ChevronRight,
  ChevronDown,
  X,
  Heart,
  Users,
  GitFork,
  Network,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  RefreshCw,
  Sun,
  Moon,
  UserRound,
  UserRoundPlus,
  Check,
  Link,
  TreeDeciduous,
} from 'lucide'
import { layout, W, H } from './layout.js'
import {
  read,
  name,
  years,
  options,
  parents,
  children,
  save,
  pathBetween,
} from './model.js'
import style from './style.css'
import hill from './hills.svg'
const icon = (i, size = 18) => {
  const el = createElement(i)
  el.setAttribute('width', size)
  el.setAttribute('height', size)
  el.setAttribute('aria-hidden', 'true')
  return el
}
const tool = (i, label, action, disabled = false) =>
  html`<button
    type="button"
    class="tool"
    title=${label}
    aria-label=${label}
    @click=${action}
    ?disabled=${disabled}
  >
    ${icon(i)}
  </button>`
const roles = ['Child', 'Partner', 'Sibling', 'Mother', 'Father']
const groupRole = {
  Parents: 'Mother',
  Children: 'Child',
  Partners: 'Partner',
  Siblings: 'Sibling',
}
const initial = (p) =>
  name(p)
    .split(/\s+/)
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .map((s) => Array.from(s)[0])
    .join('')
    .toUpperCase()
const avatar = (p, big = '') =>
  html`<span
    class="avatar ${big} c${[...name(p)].reduce(
      (v, c) => v + c.codePointAt(0),
      0,
    ) % 6}"
    >${initial(p)}</span
  >`
const normalize = (s) => s.toLowerCase().trim().replaceAll(/\s+/g, ' ')
const detail = (p) => [years(p), p.gramps_id].filter(Boolean).join(' · ')
const rolesFor = (g, h, r) =>
  !['Mother', 'Father'].includes(r) ||
  !g.links.get(h).up.length ||
  options(g, h, r).length > 0

class Kinship extends LitElement {
  static properties = {
    appState: { attribute: false },
    active: { type: Boolean },
    dark: { state: true },
    panel: { state: true },
    wide: { state: true },
    query: { state: true },
    d: { state: true },
    busy: { state: true },
    error: { state: true },
    toast: { state: true },
    mobile: { state: true },
  }
  static styles = css`
    ${unsafeCSS(style)}
  `
  constructor() {
    super()
    this.mode = 'Family'
    this.depth = 2
    this.history = []
    this.pointers = new Map()
    this.query = ''
    // A tap may blur the input with no relatedTarget before the result's
    // click fires. Dismiss only when the user actually moves outside.
    this.closeOutsideSearch = (event) => {
      if (
        this.query &&
        !event.composedPath().includes(this.renderRoot.querySelector('.search'))
      ) {
        this.query = ''
      }
    }
    this.panel = true
    this.dark = false
    this.z = 1
    this.x = 0
    this.y = 0
    this.ro = new ResizeObserver(() => {
      if (this.clientWidth) {
        this.mobile = this.clientWidth < 760
        this.fit()
      }
    })
    this.key = (e) => {
      if (!this.active || this.d) return
      if (e.key === 'Escape') {
        if (this.query) {
          this.query = ''
          this.renderRoot.querySelector('.search input')?.focus()
          return
        }
        this.query = ''
        this.wide = false
        this.renderRoot.activeElement?.blur()
      }
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(
          this.renderRoot.activeElement?.tagName,
        )
      ) {
        e.preventDefault()
        this.renderRoot.querySelector('input')?.focus()
      }
    }
  }
  connectedCallback() {
    super.connectedCallback()
    window.addEventListener('keydown', this.key)
    window.addEventListener('pointerdown', this.closeOutsideSearch, true)
    window.addEventListener('focusin', this.closeOutsideSearch, true)
  }
  disconnectedCallback() {
    super.disconnectedCallback()
    this.pointers.clear()
    this.ro.disconnect()
    window.removeEventListener('keydown', this.key)
    window.removeEventListener('pointerdown', this.closeOutsideSearch, true)
    window.removeEventListener('focusin', this.closeOutsideSearch, true)
    clearTimeout(this.timer)
    this.ticket = (this.ticket || 0) + 1
  }
  updated(changed) {
    if (!this.active) {
      this.pointers.clear()
      return
    }
    if (
      this.appState &&
      (changed.has('active') ||
        (changed.has('appState') && !changed.get('appState')))
    )
      this.load()
    else if (
      changed.has('appState') &&
      this.g &&
      !this.chosen &&
      this.home &&
      this.home !== this.root
    )
      this.select(this.home, false)
    if (changed.has('mobile')) this.panel = !this.mobile
    const el = this.canvas
    if (el && el !== this.observed) {
      this.ro.disconnect()
      this.ro.observe(el)
      this.observed = el
    }
  }
  get canvas() {
    return this.renderRoot?.querySelector('.canvas')
  }
  get home() {
    const id =
      this.appState.settings?.homePerson ||
      this.appState.linkedPerson?.gramps_id
    return this.g?.people.find((p) => p.gramps_id === id)?.handle
  }
  get canWrite() {
    const p = this.appState.permissions
    return p?.canAdd && p?.canEdit
  }
  async load(id) {
    const ticket = (this.ticket = (this.ticket || 0) + 1)
    this.error = ''
    try {
      const g = await read(this.appState)
      if (ticket !== this.ticket) return
      this.g = g
      // A search selection may have changed the root while read was pending.
      id ??= this.root
      this.root = g.byId.has(id) ? id : this.home || g.people[0]?.handle
      if (!this.root) {
        this.error = 'No people are visible in this tree.'
        return
      }
      this.history = this.history.filter((h) => g.byId.has(h))
      this.redraw()
    } catch (e) {
      this.error = e.message
    }
  }
  select(id, remember = true) {
    if (!id) return
    if (remember) {
      this.chosen = true
      if (id !== this.root) this.history.push(this.root)
    }
    this.root = id
    this.query = ''
    if (this.mobile) this.panel = false
    this.redraw()
  }
  redraw() {
    this.chart = layout(this.g, this.root, this.mode, this.depth)
    this.requestUpdate()
    this.updateComplete.then(() => this.fit())
  }
  fit(overview = false) {
    const c = this.canvas,
      l = this.chart
    if (!c?.clientWidth || !l) return
    this.z = Math.min(
      1.14,
      (c.clientWidth - 42) / (l.right - l.left),
      Math.max(100, c.clientHeight - 155) / (l.bottom - l.top),
    )
    const focus = l.nodes[0],
      crop = !overview && this.z < 0.74
    if (crop) this.z = 0.84
    this.x =
      c.clientWidth / 2 - this.z * (crop ? focus.x : (l.left + l.right) / 2)
    const tall = (l.bottom - l.top) * this.z > c.clientHeight - 155
    this.y =
      c.clientHeight / 2 -
      this.z * (crop && tall ? focus.y : (l.top + l.bottom) / 2)
    this.position()
  }
  position() {
    const el = this.renderRoot.querySelector('.world')
    if (!el) return
    el.style.transform =
      'translate(' + this.x + 'px,' + this.y + 'px) scale(' + this.z + ')'
    this.renderRoot.querySelector('.percent').textContent =
      Math.round(this.z * 100) + '%'
  }
  zoom(r, x = this.canvas.clientWidth / 2, y = this.canvas.clientHeight / 2) {
    const z = Math.min(2.5, Math.max(0.08, this.z * r))
    this.x = x - ((x - this.x) * z) / this.z
    this.y = y - ((y - this.y) * z) / this.z
    this.z = z
    this.position()
  }
  wheel(e) {
    if (e.target.closest('.floating')) return
    e.preventDefault()
    const b = this.canvas.getBoundingClientRect()
    this.zoom(
      Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)),
      e.clientX - b.left,
      e.clientY - b.top,
    )
  }
  start(e) {
    if (e.button !== 0 || e.target.closest('.floating')) return
    const touch = e.pointerType === 'touch'
    if (!touch && e.target.closest('button')) return
    this.query = ''
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    // Leave single taps on cards alone. Capture both fingers on the canvas
    // once a pinch starts so lifting a finger won't activate a card or +.
    if (!touch || this.pointers.size > 1 || !e.target.closest('button')) {
      for (const id of this.pointers.keys()) this.canvas.setPointerCapture(id)
    }
  }
  move(e) {
    const point = this.pointers.get(e.pointerId)
    if (!point) return
    const dx = e.clientX - point.x,
      dy = e.clientY - point.y
    if (!this.canvas.hasPointerCapture(e.pointerId)) {
      if (Math.hypot(dx, dy) < 6) return
      this.canvas.setPointerCapture(e.pointerId)
    }
    const [a, b] = this.pointers.values()
    const oldDistance = b && Math.hypot(a.x - b.x, a.y - b.y)
    point.x = e.clientX
    point.y = e.clientY
    if (!b) {
      this.x += dx
      this.y += dy
      this.position()
      return
    }
    if (point !== a && point !== b) return
    // Move the old midpoint to the new one, then scale around that point.
    this.x += dx / 2
    this.y += dy / 2
    const rect = this.canvas.getBoundingClientRect()
    const distance = Math.hypot(a.x - b.x, a.y - b.y)
    this.zoom(
      Math.max(8, distance) / Math.max(8, oldDistance),
      (a.x + b.x) / 2 - rect.left,
      (a.y + b.y) / 2 - rect.top,
    )
  }
  end(e) {
    // Implicit touch capture on a child can be transferred to the canvas.
    if (e.type === 'lostpointercapture' && e.target !== this.canvas) return
    this.pointers.delete(e.pointerId)
  }
  results(q, exclude) {
    const s = normalize(q)
    return this.g.people
      .filter(
        (p) =>
          p.handle !== exclude &&
          normalize(name(p) + ' ' + p.gramps_id).includes(s),
      )
      .slice(0, 8)
  }
  matches(q, pick, exclude) {
    const list = this.results(q, exclude)
    return html`<div class="matches">
      ${list.length
        ? list.map(
            (p) =>
              html`<button type="button" @click=${() => pick(p.handle)}>
                ${avatar(p)}<span>${name(p)}<small>${detail(p)}</small></span>
              </button>`,
          )
        : html`<small>No matching people</small>`}
    </div>`
  }
  pickSearchResult(id) {
    if (!id) return
    this.mode = 'Family'
    this.select(id)
    this.renderRoot.querySelector('.search input').blur()
  }
  searchKey(e) {
    if (e.isComposing) return
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
      e.preventDefault()
      if (this.query.trim())
        this.pickSearchResult(this.results(this.query)[0]?.handle)
      return
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const items = [
      ...e.currentTarget.querySelectorAll('input, .matches button'),
    ]
    if (items.length < 2) return
    e.preventDefault()
    const offset = e.key === 'ArrowDown' ? 1 : -1
    items[
      (items.indexOf(e.target) + offset + items.length) % items.length
    ].focus()
  }
  header() {
    return html`<header>
      <div class="brand">${icon(TreeDeciduous, 29)}Kinship</div>
      <div class="search" @keydown=${this.searchKey}>
        ${icon(Search, 17)}<input
          type="search"
          placeholder="Find a person"
          aria-label="Find a person"
          .value=${this.query}
          @input=${(e) => (this.query = e.target.value)}
        /><kbd>/</kbd>
        ${this.query.trim()
          ? this.matches(this.query, (h) => this.pickSearchResult(h))
          : nothing}
      </div>
      <div class="right">
        ${tool(Network, 'Find relationship path', () => this.showPath())}
        ${tool(
          this.dark ? Sun : Moon,
          'Switch theme',
          () => (this.dark = !this.dark),
        )}
        ${tool(
          this.wide ? Minimize : Maximize,
          'Expand or restore',
          () => (this.wide = !this.wide),
        )}
        ${tool(PanelRight, 'Toggle profile', () => (this.panel = !this.panel))}
        ${this.canWrite
          ? html`<button
              class="primary add"
              aria-label="Add relative"
              @click=${() => this.open(this.root)}
            >
              ${icon(Plus)}<span>Add relative</span>
            </button>`
          : nothing}
      </div>
    </header>`
  }
  card(n) {
    const p = this.g.byId.get(n.h),
      selected = n.h === this.root
    return html`<div
      class="node ${selected ? 'focus' : ''}"
      style="left:${n.x - W / 2}px;top:${n.y - H / 2}px"
    >
      <button
        class="person"
        title=${[name(p), detail(p), n.role].join(' · ')}
        @click=${() => {
          if (selected) this.panel = true
          else this.select(n.h)
        }}
      >
        ${avatar(p)}<span
          ><b>${name(p)}</b><small>${years(p) || n.role}</small></span
        >
      </button>
      ${this.canWrite
        ? html`<button
            class="quick"
            aria-label="Add relative to ${name(p)}"
            title="Add relative to ${name(p)}"
            @click=${() => this.open(n.h)}
          >
            ${icon(Plus, 16)}
          </button>`
        : nothing}
    </div>`
  }
  tree() {
    const l = this.chart
    return html`<section
      aria-label="Relationship tree"
      class="canvas"
      @wheel=${this.wheel}
      @pointerdown=${this.start}
      @pointermove=${this.move}
      @pointerup=${this.end}
      @pointercancel=${this.end}
      @lostpointercapture=${this.end}
    >
      <div class="world">
        <svg width="1" height="1" class="lines">
          ${l.edges.map((d) => svg`<path d=${d}/>`)}
        </svg>
        ${l.couples.map(
          (u) =>
            html`<div
              class="heart"
              title=${u.married ? 'Married' : 'Family'}
              style="left:${u.x}px;top:${u.y}px"
            >
              ${icon(u.married ? Heart : Link, 14)}
            </div>`,
        )}
        ${repeat(
          l.nodes,
          (n) => n.h,
          (n) => this.card(n),
        )}
      </div>
      <div class="floating modes">
        ${[
          ['Family', Users],
          ['Ancestors', GitFork],
          ['Descendants', Network],
        ].map(
          ([m, i]) =>
            html`<button
              aria-pressed=${this.mode === m}
              @click=${() => {
                this.mode = m
                this.redraw()
              }}
            >
              ${icon(i, 16)}${m}
            </button>`,
        )}
        <label
          ><select
            aria-label="Generation depth"
            .value=${String(this.depth)}
            @change=${(e) => {
              this.depth = Number(e.target.value)
              this.redraw()
            }}
          >
            ${[1, 2, 3, 4, 5].map(
              (n) =>
                html`<option value=${n} ?selected=${this.depth === n}>
                  ${n} gen
                </option>`,
            )}</select
          >${icon(ChevronDown, 14)}</label
        >
      </div>
      <div class="floating nav">
        ${tool(
          ArrowLeft,
          'Previous person',
          () => this.select(this.history.pop(), false),
          !this.history.length,
        )}${tool(
          House,
          'Home person',
          () => this.select(this.home),
          !this.home,
        )}${tool(RefreshCw, 'Refresh tree', () => this.load())}
      </div>
      <div class="floating zoom">
        ${tool(Minus, 'Zoom out', () => this.zoom(0.82))}<button
          class="percent"
          title="Actual size"
          @click=${() => this.zoom(1 / this.z)}
        >
          100%</button
        >${tool(Plus, 'Zoom in', () => this.zoom(1.22))}${tool(
          Scan,
          'Fit tree',
          () => this.fit(true),
        )}
      </div>
      <span class="count"
        >${l.nodes.length} of ${this.g.people.length} people</span
      >
    </section>`
  }
  profile() {
    const p = this.g.byId.get(this.root),
      birth = p.profile.birth || {},
      death = p.profile.death || {}
    return html`<aside>
      <div class="scroll">
        <div class="cover">
          <img src=${hill} alt="" />${tool(
            X,
            'Close profile',
            () => (this.panel = false),
          )}
        </div>
        <div class="bio">
          ${avatar(p, 'big')}
          <h2>${name(p)}</h2>
          <div class="meta">
            ${[p.gramps_id, ['Female', 'Male'][p.gender]]
              .filter(Boolean)
              .join('  ·  ')}
          </div>
          ${birth.date || death.date
            ? html`<p>
                ${icon(CalendarDays, 15)}${[birth.date, death.date]
                  .filter(Boolean)
                  .join(' – ') || ''}${!birth.date ? ' (death)' : ''}
              </p>`
            : nothing}
          ${birth.place
            ? html`<p>${icon(MapPin, 15)}${birth.place}</p>`
            : nothing}
        </div>
        ${Object.entries(this.g.relatives(this.root)).map(
          ([label, ids]) =>
            html` <section class="group">
              <h3>
                ${label} <small>${ids.length}</small>${this.canWrite &&
                (label !== 'Parents' ||
                  ['Mother', 'Father'].some((r) =>
                    rolesFor(this.g, this.root, r),
                  ))
                  ? tool(Plus, 'Add ' + label.toLowerCase(), () =>
                      this.open(this.root, groupRole[label]),
                    )
                  : nothing}
              </h3>
              ${ids.length
                ? ids.map((id) => {
                    const r = this.g.byId.get(id)
                    return html`<button
                      class="row"
                      @click=${() => this.select(id)}
                    >
                      ${avatar(r)}<span>${name(r)}${years(r)
                        ? html`<small>${years(r)}</small>`
                        : nothing}</span>${icon(ChevronRight, 15)}
                    </button>`
                  })
                : html`<small>None recorded</small>`}
            </section>`,
        )}
      </div>
      <footer>
        <button
          @click=${() =>
            this.dispatchEvent(
              new CustomEvent('nav', {
                detail: { path: 'person/' + p.gramps_id },
                bubbles: true,
                composed: true,
              }),
            )}
        >
          Open full profile ${icon(ArrowUpRight, 16)}
        </button>
      </footer>
    </aside>`
  }
  showPath() {
    this.d = { path: true, search: '' }
    this.updateComplete.then(() =>
      this.renderRoot.querySelector('dialog')?.showModal(),
    )
  }
  pathDialog() {
    const target = this.d.existing,
      steps = target && pathBetween(this.g, this.root, target)
    return html`<dialog
      aria-label="Find relationship path"
      @cancel=${() => this.dismiss()}
    >
      <div class="title">
        <h2>Relationship path</h2>
        ${tool(X, 'Close path', () => this.dismiss())}
      </div>
      <label
        >From ${name(this.g.byId.get(this.root))} to
        <input
          autofocus
          type="search"
          placeholder="Name or Gramps ID"
          .value=${this.d.search}
          @input=${(e) => this.patch({ search: e.target.value, existing: '' })}
        />
      </label>
      ${target
        ? steps.length
          ? html`<div class="route">
              ${steps.map(({ h, role }) => {
                const p = this.g.byId.get(h)
                return html`<button
                  class="row"
                  @click=${() => {
                    this.dismiss()
                    this.select(h)
                  }}
                >
                  ${avatar(p)}<span
                    ><small>${role} · ${p.gramps_id}</small>${name(p)}</span
                  >${icon(ChevronRight, 16)}
                </button>`
              })}
            </div>`
          : html`<p>No connection found in the visible records.</p>`
        : this.matches(
            this.d.search,
            (h) =>
              this.patch({ existing: h, search: name(this.g.byId.get(h)) }),
            this.root,
          )}
    </dialog>`
  }
  open(h, role = 'Child') {
    if (!this.canWrite) return
    this.d = {
      h,
      given: '',
      surname: '',
      gender: 2,
      search: '',
      existing: '',
      link: false,
    }
    this.role(rolesFor(this.g, h, role) ? role : 'Father')
    this.updateComplete.then(() =>
      this.renderRoot.querySelector('dialog')?.showModal(),
    )
  }
  role(role) {
    const fs = options(this.g, this.d.h, role)
    this.patch({
      role,
      family: fs.length === 1 ? fs[0].handle : fs.length ? '?' : '',
      gender: role === 'Father' ? 1 : role === 'Mother' ? 0 : 2,
    })
  }
  patch(v) {
    this.d = { ...this.d, warning: '', allow: false, ...v }
  }
  dismiss() {
    if (!this.busy) {
      this.renderRoot.querySelector('dialog')?.close()
      this.d = null
    }
  }
  async submit(e) {
    e.preventDefault()
    if (this.busy || !this.canWrite) return
    const d = this.d
    this.busy = true
    try {
      const id = await save(this.appState, this.g, d.h, d)
      this.busy = false
      this.dismiss()
      this.mode = 'Family'
      this.chosen = true
      if (this.root !== d.h) this.history.push(this.root)
      await this.load(d.h)
      this.toast = {
        id,
        text:
          (this.g.byId.has(id) ? name(this.g.byId.get(id)) : 'Relative') +
          ' ' +
          (d.link ? 'linked' : 'added'),
      }
      clearTimeout(this.timer)
      this.timer = setTimeout(() => (this.toast = null), 6000)
    } catch (e) {
      if (e.created) {
        await this.load()
        this.patch({
          link: true,
          existing: e.created,
          warning:
            'Person created. Check the family and retry linking. ' + e.message,
        })
      } else this.patch({ warning: e.message })
    } finally {
      this.busy = false
    }
  }
  dialog() {
    if (this.d.path) return this.pathDialog()
    const d = this.d,
      g = this.g,
      p = g.byId.get(d.h)
    const fs = options(g, d.h, d.role)
    const dup =
      !d.link &&
      d.given.trim() &&
      g.people.find(
        (r) => normalize(name(r)) === normalize(d.given + ' ' + d.surname),
      )
    const candidate = g.byId.get(d.existing)
    const ok =
      (d.link ? !!candidate : !!d.given.trim()) &&
      d.family !== '?' &&
      (!dup || d.allow)
    return html`<dialog
      aria-labelledby="addTitle"
      @cancel=${(e) => {
        e.preventDefault()
        this.dismiss()
      }}
    >
      <form @submit=${this.submit}>
        <fieldset ?disabled=${this.busy}>
          <div class="title">
            <h2 id="addTitle">Add a relative</h2>
            ${tool(X, 'Close', () => this.dismiss())}
          </div>
          <div class="target">
            ${avatar(p)}${name(p)}<small>${p.gramps_id}</small>
          </div>
          <label>Relationship to ${p.profile.name_given || name(p)}</label>
          <div class="roles">
            ${roles.map(
              (r) =>
                html`<button
                  type="button"
                  aria-pressed=${r === d.role}
                  ?disabled=${!rolesFor(g, d.h, r)}
                  @click=${() => this.role(r)}
                >
                  ${r}
                </button>`,
            )}
          </div>
          ${fs.length
            ? html`<label
                >Family<select
                  @change=${(e) => this.patch({ family: e.target.value })}
                >
                  ${fs.length > 1
                    ? html`<option
                        value="?"
                        ?selected=${d.family === '?'}
                        disabled
                      >
                        Choose a family
                      </option>`
                    : nothing}
                  ${fs.map(
                    (f) =>
                      html`<option
                        value=${f.handle}
                        ?selected=${d.family === f.handle}
                      >
                        ${parents(f)
                          .map((h) => name(g.byId.get(h)))
                          .join(' & ') || 'Parents unknown'}
                        · ${f.gramps_id} · ${children(f).length} children
                      </option>`,
                  )}
                  ${['Child', 'Partner'].includes(d.role)
                    ? html`<option value="" ?selected=${!d.family}>
                        Start a separate family
                      </option>`
                    : nothing}
                </select></label
              >`
            : nothing}
          <div class="tabs">
            ${[false, true].map(
              (v) =>
                html`<button
                  type="button"
                  aria-pressed=${d.link === v}
                  @click=${() => this.patch({ link: v, existing: '' })}
                >
                  ${icon(v ? Link : UserRoundPlus, 16)}${v
                    ? 'Link existing'
                    : 'New person'}
                </button>`,
            )}
          </div>
          ${d.link
            ? candidate
              ? html`<div class="target">
                  ${avatar(candidate)}${name(candidate)}
                  <small>${candidate.gramps_id}</small>${tool(
                    X,
                    'Clear person',
                    () => this.patch({ existing: '' }),
                  )}
                </div>`
              : html`<label
                    >Find a relative<input
                      placeholder="Name or Gramps ID"
                      .value=${d.search}
                      @input=${(e) =>
                        this.patch({ search: e.target.value })} /></label
                  >${this.matches(
                    d.search,
                    (id) => this.patch({ existing: id }),
                    d.h,
                  )}`
            : html`<div class="pair">
                  <label
                    >Given name<input
                      required
                      autocomplete="off"
                      .value=${d.given}
                      @input=${(e) =>
                        this.patch({ given: e.target.value })} /></label
                  ><label
                    >Surname<input
                      autocomplete="off"
                      .value=${d.surname}
                      @input=${(e) => this.patch({ surname: e.target.value })}
                  /></label>
                </div>
                <label
                  >Gender<select
                    @change=${(e) =>
                      this.patch({ gender: Number(e.target.value) })}
                  >
                    ${['Female', 'Male', 'Unknown'].map(
                      (s, i) =>
                        html`<option value=${i} ?selected=${i === d.gender}>
                          ${s}
                        </option>`,
                    )}
                  </select></label
                >
                ${dup
                  ? html`<div class="warning">
                      ${name(dup)} (${dup.gramps_id}) already exists.
                      <button
                        type="button"
                        @click=${() =>
                          this.patch({ link: true, existing: dup.handle })}
                      >
                        Use existing</button
                      ><label
                        ><input
                          type="checkbox"
                          .checked=${!!d.allow}
                          @change=${(e) =>
                            this.patch({ allow: e.target.checked })}
                        />
                        This is a different person</label
                      >
                    </div>`
                  : nothing}`}
          ${d.role === 'Partner'
            ? html`<label
                ><input
                  type="checkbox"
                  .checked=${!!d.married}
                  @change=${(e) => this.patch({ married: e.target.checked })}
                />
                Record this couple as married</label
              >`
            : nothing}
          ${d.warning
            ? html`<p role="alert" class="warning">${d.warning}</p>`
            : nothing}
          <div class="actions">
            <button type="button" @click=${() => this.dismiss()}>Cancel</button
            ><button class="primary" ?disabled=${!ok}>
              ${icon(Check)}${this.busy
                ? 'Saving…'
                : (d.link ? 'Link ' : 'Add ') + d.role.toLowerCase()}
            </button>
          </div>
        </fieldset>
      </form>
    </dialog>`
  }
  render() {
    if (!this.active) return nothing
    if (this.error)
      return html`<div class="status">
        ${this.error}<button @click=${() => this.load()}>Retry</button>
      </div>`
    if (!this.chart) return html`<div class="status">Opening your tree…</div>`
    return html`<main
      class="${this.dark ? 'dark' : ''} ${this.wide ? 'wide' : ''}"
    >
      ${this.header()}
      <div class="workspace">
        ${this.tree()}${this.panel ? this.profile() : nothing}
      </div>
      ${this.d ? this.dialog() : nothing}
      ${this.toast
        ? html`<div class="toast" role="status">
            ${icon(Check)}${this.toast.text}<button
              @click=${() => {
                this.select(this.toast.id)
                this.toast = null
              }}
            >
              View
            </button>
          </div>`
        : nothing}
    </main>`
  }
}
export async function register(host) {
  await host.ready()
  if (!customElements.get('kinship-tree'))
    customElements.define('kinship-tree', Kinship)
  host.registerView({
    name: 'tree',
    tag: 'kinship-tree',
    title: 'Kinship',
    icon: 'M10 3h4v5h-1v3h7v5h2v5h-6v-5h2v-3h-5v3h2v5H9v-5h2v-3H6v3h2v5H2v-5h2v-5h7V8H9V3z',
  })
}
