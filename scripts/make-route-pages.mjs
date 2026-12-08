// Runs after `vite build`. GitHub Pages only serves files that exist, so a direct visit to
// /portfolio/resume would answer 404. Writing a copy of index.html into each route folder
// makes those links answer 200; React Router then shows the right page.
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { projects } from '../src/data/projects.js'

const routes = [
  'projects',
  'experience',
  'research',
  'resume',
  'contact',
  ...projects.map((p) => `projects/${p.slug}`),
]

for (const route of routes) {
  mkdirSync(join('dist', route), { recursive: true })
  copyFileSync(join('dist', 'index.html'), join('dist', route, 'index.html'))
}

console.log(`route pages: wrote ${routes.length} copies of index.html`)
