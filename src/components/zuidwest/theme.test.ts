import { describe, expect, test } from 'bun:test'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { themes } from './theme'

const logoPath = (logo: string) =>
  join(import.meta.dir, '../../../public', logo)

describe('ZuidWest themes', () => {
  test.each(Object.entries(themes))('%s has a header logo', (_, { logo }) => {
    expect(existsSync(logoPath(logo))).toBe(true)
  })

  // The Header places the logo in a 90px high slot. A full 1920x160 header
  // export would be shrunk into that slot instead.
  test.each(Object.entries(themes))(
    '%s logo is cropped to the 90px header slot',
    (_, { logo }) => {
      const viewBox = readFileSync(logoPath(logo), 'utf8').match(
        /viewBox="([^"]+)"/,
      )?.[1]
      expect(viewBox?.trim().split(/\s+/)[3]).toBe('90')
    },
  )
})
