import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// Checks every skill against the Agent Skills spec (agentskills.io/specification)
// plus this repo's own rules. Plain Node, no dependencies.

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
const fail = (msg) => errors.push(msg)

const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/

const markdownFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return entry.name.startsWith('.') ? [] : markdownFiles(path)
    return entry.name.endsWith('.md') ? [path] : []
  })

for (const name of readdirSync(join(ROOT, 'skills'))) {
  const file = join(ROOT, 'skills', name, 'SKILL.md')
  if (!existsSync(file)) { fail(`skills/${name}: no SKILL.md`); continue }
  const text = readFileSync(file, 'utf8')
  const front = text.match(/^---\n([\s\S]*?)\n---\n/)
  if (!front) { fail(`skills/${name}: no frontmatter`); continue }
  const field = (key) => front[1].match(new RegExp(`^${key}: (.*)$`, 'm'))?.[1]?.trim()

  const skillName = field('name')
  if (skillName !== name) fail(`skills/${name}: name "${skillName}" does not match its folder`)
  if (!NAME.test(name) || name.length > 64) fail(`skills/${name}: name breaks the spec (a-z, 0-9, single hyphens, max 64)`)

  const description = field('description')
  if (!description) fail(`skills/${name}: no description`)
  else if (description.length > 1024) fail(`skills/${name}: description over 1024 characters`)

  if (text.split('\n').length > 500) fail(`skills/${name}: SKILL.md over 500 lines`)
  if (!existsSync(join(ROOT, 'skills', name, 'references', 'research.md'))) fail(`skills/${name}: no references/research.md`)
}

for (const file of markdownFiles(ROOT)) {
  const text = readFileSync(file, 'utf8')
  const rel = file.slice(ROOT.length + 1)
  if (text.includes('\u2014')) fail(`${rel}: contains an em-dash`)
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue
    const path = target.split('#')[0]
    if (path && !existsSync(resolve(dirname(file), path))) fail(`${rel}: broken link ${target}`)
  }
}

for (const path of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) {
  try { JSON.parse(readFileSync(join(ROOT, path), 'utf8')) } catch (e) { fail(`${path}: ${e.message}`) }
}

if (errors.length) {
  console.error(errors.map((e) => `x ${e}`).join('\n'))
  process.exit(1)
}
console.log('ok: every skill checks out')
