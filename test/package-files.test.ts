/**
 * Every published package ships a README.md and the repository's LICENSE (MKP-17). Asks
 * `npm pack` what it would publish, so a `files` entry or an ignore rule cannot drop either.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const license = readFileSync(join(root, 'LICENSE'), 'utf8')

const published = readdirSync(join(root, 'packages'))
  .map((dir) => join(root, 'packages', dir))
  .filter((dir) => existsSync(join(dir, 'package.json')))
  .filter((dir) => !JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).private)

describe('published package files', () => {
  it('finds the published packages', () => {
    expect(published.length).toBeGreaterThanOrEqual(6)
  })

  it.each(published)(
    '%s publishes README.md and LICENSE',
    (dir) => {
      const json = execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
        cwd: dir,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      })
      // An array up to npm 11, an object keyed by package name from npm 12.
      const [packed] = Object.values(JSON.parse(json)) as { files: { path: string }[] }[]
      const files = packed?.files.map((file) => file.path) ?? []
      expect(files).toContain('README.md')
      expect(files).toContain('LICENSE')
      expect(readFileSync(join(dir, 'LICENSE'), 'utf8')).toBe(license)
    },
    30_000,
  )
})
