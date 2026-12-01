import { readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '../..')
const dir = resolve(root, 'articles')
const files = (await readdir(dir)).filter((file) => file.endsWith('.md') && file !== 'index.md')

const items = []
for (const file of files) {
  const markdown = await readFile(resolve(dir, file), 'utf8')
  const fm = markdown.match(/^---([\s\S]*?)---/)?.[1] ?? ''
  const get = (key) => {
    const match = fm.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))
    return match ? match[1].replace(/^['"]|['"]$/g, '') : ''
  }
  items.push({
    url: `/articles/${file.replace(/\.md$/, '')}`,
    title: get('title'),
    description: get('description'),
    category: get('category'),
    parentTopic: get('parentTopic'),
    updated: get('updated'),
  })
}

items.sort((a, b) => a.parentTopic.localeCompare(b.parentTopic) || a.title.localeCompare(b.title))
await writeFile(resolve(root, 'data/articles-index.json'), `${JSON.stringify(items, null, 2)}\n`, 'utf8')
console.log(`Extracted ${items.length} article index entries`)
