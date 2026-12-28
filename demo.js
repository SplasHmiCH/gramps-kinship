import { register } from './plugin.js'

await register({ ready: async () => {}, registerView: () => {} })
const people = [
  ['Ira', 'Mehta', 0, '1992-03-18', '', 'Pune, India'],
  ['Dev', 'Mehta', 1, '1960'],
  ['Maya', 'Rao', 0, '1964'],
  ['Nikhil', 'Mehta', 1, '1989'],
  ['Arjun', 'Sen', 1, '1990'],
  ['Leela', 'Sen', 0, '2018'],
  ['Kabir', 'Sen', 1, '2021'],
  ['Vikram', 'Mehta', 1, '1931', '2010'],
  ['Tara', 'Kapoor', 0, '1937', '2017'],
  ['Mohan', 'Rao', 1, '1934', '2016'],
  ['Asha', 'Das', 0, '1940'],
].map(([given, surname, gender, date, end, place], i) => ({
  handle: String(i),
  gramps_id: 'I' + String(i + 1).padStart(4, '0'),
  gender,
  profile: {
    name_given: given,
    name_surname: surname,
    birth: { date, place },
    death: { date: end },
  },
}))
const families = [
  [1, 2, 0, 3],
  [4, 0, 5, 6],
  [7, 8, 1],
  [9, 10, 2],
].map(([a, b, ...kids], i) => ({
  handle: 'f' + i,
  gramps_id: 'F00' + i,
  type: 'Married',
  father_handle: String(a),
  mother_handle: String(b),
  child_ref_list: kids.map((n) => ({ ref: String(n) })),
}))
const tree = document.querySelector('kinship-tree')
tree.appState = {
  settings: { homePerson: 'I0001' },
  permissions: { canAdd: true, canEdit: true },
  apiGet: async (url) => ({
    data: structuredClone(
      url.includes('/people/')
        ? people
        : url.endsWith('/')
          ? families
          : families.find((f) => url.endsWith('/' + f.handle)),
    ),
  }),
  apiPost: async (url, data) => {
    for (const obj of data)
      if (obj._class === 'Person')
        people.push({
          ...obj,
          gramps_id: 'I0' + people.length,
          profile: {
            name_given: obj.primary_name.first_name,
            name_surname: obj.primary_name.surname_list[0]?.surname,
            birth: {},
            death: {},
          },
        })
      else
        families.push({
          ...obj,
          handle: 'f' + families.length,
          gramps_id: 'F00' + families.length,
        })
    return { data: [] }
  },
  apiPut: async (url, f) => {
    families[families.findIndex((v) => v.handle === f.handle)] = f
    return { data: [] }
  },
}
tree.addEventListener('nav', () =>
  alert(
    'Full profiles are available in Gramps Web. This demo only stores changes until you reload.',
  ),
)
