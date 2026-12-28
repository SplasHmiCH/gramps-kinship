import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const manifest = JSON.parse(readFileSync('manifest.json'))
const bundle = (
  await build({
    entryPoints: ['plugin.js'],
    bundle: true,
    format: 'esm',
    minify: true,
    legalComments: 'eof',
    loader: { '.css': 'text', '.svg': 'dataurl' },
    write: false,
  })
).outputFiles[0].text
const id = 'local/kinship'
const sha256 = createHash('sha256').update(bundle).digest('hex')
const sha = sha256.slice(0, 40)
const dir = 'mirror/' + id + '/' + sha + '/'
mkdirSync(dir, { recursive: true })
writeFileSync(dir + 'plugin.js', bundle)
const json = (path, data) => writeFileSync(path, JSON.stringify(data, null, 2))
json(dir + 'manifest.json', manifest)
const { version, pluginApi, ...info } = manifest
const versions = [
  {
    version,
    pluginApi,
    sha,
    sha256,
    notes:
      'Select a search result to open its family tree by mouse, touch or keyboard.',
  },
  ...JSON.parse(readFileSync('releases.json')),
]
json('mirror/index.json', { plugins: [{ id, ...info, versions }] })
json('mirror/withdrawn.json', { withdrawn: [] })
const licenses = [
  'lit',
  'lit-html',
  'lit-element',
  '@lit/reactive-element',
  'lucide',
]
  .map(
    (pkg) =>
      pkg + '\n' + readFileSync('node_modules/' + pkg + '/LICENSE', 'utf8'),
  )
  .join('\n\n')
writeFileSync(dir + 'THIRD_PARTY_LICENSES.txt', licenses)
const demo = readFileSync('demo.js', 'utf8').replace(
  'await register(',
  'await ' + bundle.match(/export\{(\w+) as register\}/)[1] + '(',
)
writeFileSync(
  'demo.html',
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kinship · Sample tree</title><style>body{margin:0;background:#e8ede8}kinship-tree{--height:100dvh}</style><body><kinship-tree active></kinship-tree><script type="module">${bundle}\n{\n${demo}\n}</script></body></html>`,
)
console.log('Built', dir)
