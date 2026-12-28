import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const manifest = JSON.parse(readFileSync('manifest.json'))
const pkg = JSON.parse(readFileSync('package.json'))
if (manifest.version !== pkg.version)
  throw new Error('Package and manifest versions differ')
const options = {
  bundle: true,
  format: 'esm',
  minify: true,
  legalComments: 'eof',
  loader: { '.css': 'text', '.svg': 'dataurl' },
  write: false,
}
const bundle = (
  await build({
    ...options,
    entryPoints: ['plugin.js'],
    // Each version needs its own mirror directory even for metadata-only releases.
    banner: {
      js: `/*! Kinship ${manifest.version} | MIT | Copyright (c) 2026 varunsudarshan */`,
    },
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
      'Updated the plugin description and preserved separate bundles for each release.',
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
mkdirSync('dist', { recursive: true })
writeFileSync('dist/plugin.js', bundle)
writeFileSync('dist/manifest.json', readFileSync('manifest.json'))
writeFileSync('dist/THIRD_PARTY_LICENSES.txt', licenses)
writeFileSync('dist/LICENSE', readFileSync('LICENSE'))
const demo = (await build({ ...options, entryPoints: ['demo.js'] }))
  .outputFiles[0].text
writeFileSync(
  'demo.html',
  `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Try Kinship for Gramps Web with a fictional family. Explore relationships, find a path and add relatives.">
<title>Kinship · Interactive demo</title>
<style>
body{margin:0;background:#e8ede8}
nav{display:flex;align-items:center;justify-content:space-between;height:36px;padding:0 16px;color:#e7f6ee;background:#163f36;font:13px system-ui,sans-serif}
nav b{color:#ffe2ad;margin-right:8px}nav a{color:inherit;text-underline-offset:3px}
kinship-tree{--height:calc(100dvh - 36px)}
@media(max-width:520px){nav{padding:0 9px;font-size:11px}nav span{display:none}}
</style>
<body>
<nav><div><b>Demo</b>Fictional family<span> · Edits reset on reload</span></div><a href="https://github.com/varunsudarshan/gramps-kinship">View on GitHub ↗</a></nav>
<kinship-tree active></kinship-tree>
<script type="module">${demo}</script>
<!--
${readFileSync('LICENSE', 'utf8')}
${licenses}
-->
</body></html>`,
)
console.log('Built', dir)
