import { rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const targets = ['.vitepress/dist', '.vitepress/cache']
for (const target of targets) {
  await rm(resolve(target), { recursive: true, force: true })
  console.log(`Removed ${target}`)
}
