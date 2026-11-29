import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { themes } from './theme'

describe('ZuidWest themes', () => {
  test.each(Object.entries(themes))('%s has a header logo', (_, { logo }) => {
    expect(existsSync(join(import.meta.dir, '../../../public', logo))).toBe(
      true,
    )
  })
})
