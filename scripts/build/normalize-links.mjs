import { readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve, relative } from 'node:path'

const root = resolve('.')
const indexRoutes = new Set([
  '/',
  '/recommend/',
  '/brands/',
  '/clients/',
  '/guides/',
  '/pricing/',
  '/lab/',
  '/support/',
  '/tools/',
  '/reviews/',
  '/about/',
  '/sitemap/',
  '/articles/',
  '/compare/',
])

function normalize(path) {
  if (!path.endsWith('/')) return path
  return indexRoutes.has(path) ? path : path.slice(0, -1)
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    if (['node_modules', '.vitepress', '.npm-cache', 'dist', '.git'].includes(entry.name)) continue
    const full = resolve(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(full)))
    else if (entry.name.endsWith('.md')) files.push(full)
  }
  return files
}

let changed = 0
for (const file of await walk(root)) {
  const original = await readFile(file, 'utf8')
  let next = original

  // Markdown links: [text](/path/) and [text](/path/#anchor)
  next = next.replace(/\]\((\/[^)\s#]*?)\/(#[^)\s]*)?\)/g, (match, path, hash = '') => {
    return `](${normalize(`${path}/`)}${hash})`
  })

  // Raw HTML anchors in markdown.
  next = next.replace(/href="(\/[^"#]*?)\/(#[^"]*)?"/g, (match, path, hash = '') => {
    return `href="${normalize(`${path}/`)}${hash}"`
  })

  if (next !== original) {
    await writeFile(file, next, 'utf8')
    changed += 1
    console.log(`normalized ${relative(root, file)}`)
  }
}
console.log(`Normalized internal links in ${changed} markdown files`)
